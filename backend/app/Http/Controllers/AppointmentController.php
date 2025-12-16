<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAppointmentRequest;
use App\Services\AppointmentService;
use Carbon\CarbonImmutable;
use Illuminate\Validation\ValidationException;

class AppointmentController extends Controller
{
    public function store(StoreAppointmentRequest $request, AppointmentService $service)
    {
        try {
            $appointment = $service->book(
                (int) $request->validated('doctor_id'),
                $request->validated('patient_name'),
                CarbonImmutable::parse($request->validated('start_time'))
            );
        } catch (ValidationException $e) {
            $status = $this->conflictIfSlotTaken($e);
            throw $e->status($status);
        }

        return response()->json($appointment, 201);
    }

    private function conflictIfSlotTaken(ValidationException $e): int
    {
        $msg = $e->errors()['start_time'][0] ?? '';
        return str_contains($msg, 'just booked') ? 409 : 422;
    }
}

