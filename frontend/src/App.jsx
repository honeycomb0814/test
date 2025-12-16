import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export default function App() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [slots, setSlots] = useState([]);
  const [patientName, setPatientName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`${API}/doctors`).then(r => r.json()).then(setDoctors).catch(() => setMessage('Failed to load doctors'));
  }, []);

  const loadSlots = async () => {
    if (!doctorId) return;
    setMessage('');
    const res = await fetch(`${API}/doctors/${doctorId}/availability?date=${date}`);
    if (!res.ok) {
      setMessage('Failed to load availability');
      return;
    }
    setSlots(await res.json());
  };

  const book = async (start_time) => {
    setMessage('');
    const res = await fetch(`${API}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        doctor_id: Number(doctorId),
        patient_name: patientName || 'Test Patient',
        start_time,
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (res.status === 201) {
      setMessage(`Booked ${start_time}`);
      loadSlots();
    } else {
      setMessage(body.message || body.errors?.start_time?.[0] || 'Booking failed');
    }
  };

  return (
    <div className="container">
      <h2>Clinic Booking Demo</h2>

      <div className="field">
        <label>Doctor</label>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
          <option value="">Select</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} — {d.specialization}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button onClick={loadSlots} disabled={!doctorId}>Load availability</button>
      </div>

      <div className="field">
        <label>Patient name</label>
        <input value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="Your name" />
      </div>

      <div className="slots">
        {slots.map((slot) => (
          <button
            key={slot.start_time}
            onClick={() => book(slot.start_time)}
            disabled={!slot.available}
            className={slot.available ? 'available' : 'unavailable'}
          >
            {new Date(slot.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </button>
        ))}
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

