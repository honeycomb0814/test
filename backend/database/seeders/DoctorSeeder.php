<?php

namespace Database\Seeders;

use App\Models\Doctor;
use Illuminate\Database\Seeder;

class DoctorSeeder extends Seeder
{
    public function run(): void
    {
        Doctor::insert([
            [
                'name' => 'Dr. Alice Kim',
                'specialization' => 'Cardiology',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Dr. Ben Ortiz',
                'specialization' => 'Dermatology',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Dr. Chloe Singh',
                'specialization' => 'Pediatrics',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

