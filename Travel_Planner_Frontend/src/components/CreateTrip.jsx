import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateTrip.css';

function CreateTrip({ onTripCreated }) {
  const [form, setForm] = useState({
    title: '',
    destination: '',
    startDate: '',
    endDate: '',
    notes: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Creating trip...');

    const token = localStorage.getItem('token');
    if (!token) {
      setMessage('You must be logged in.');
      return;
    }

    try {
      const res = await fetch('http://localhost:7890/api/trips', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setMessage('✅ Trip created successfully!');
        setForm({ title: '', destination: '', startDate: '', endDate: '', notes: '' });

        if (onTripCreated) onTripCreated();

        setTimeout(() => navigate('/my-trips'), 1000);
      } else {
        const data = await res.json();
        setMessage('❌ Failed: ' + (data.message || res.statusText));
      }
    } catch {
      setMessage('❌ Network error.');
    }
  };

  return (
    <div className="trip-full-bg">
      <div className="trip-form-wrapper">
        <h2 className="text-white mb-4 text-center">🧭 Plan Your Adventure</h2>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="Trip Title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                name="destination"
                className="form-control"
                placeholder="Destination"
                value={form.destination}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                type="date"
                name="startDate"
                className="form-control"
                value={form.startDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <input
                type="date"
                name="endDate"
                className="form-control"
                value={form.endDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <textarea
                name="notes"
                className="form-control"
                placeholder="Notes about this trip"
                value={form.notes}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <div className="col-12">
              <button type="submit" className="btn btn-warning w-100 fw-bold">
                ✈️ Create Trip
              </button>
            </div>

            {message && <div className="alert alert-info mt-3 text-center">{message}</div>}
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTrip;
