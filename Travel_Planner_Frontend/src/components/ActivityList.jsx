import React, { useEffect, useState } from 'react';
import {
  getActivities,
  addActivity,
  updateActivity,
  deleteActivity,
} from '../services/activityService';
import { FiEdit, FiTrash2, FiXCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';



function ActivityList({ tripId }) {
      const navigate = useNavigate(); // ✅ Add this

  const [activities, setActivities] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    time: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (tripId) {
      loadActivities();
    }
  }, [tripId]);

  const loadActivities = async () => {
    try {
      const data = await getActivities(tripId);
      setActivities(data);
    } catch (error) {
      console.error('Failed to load activities:', error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateActivity(tripId, editingId, form);
        setEditingId(null);
      } else {
        await addActivity(tripId, form);
      }
      resetForm();
      loadActivities();
    } catch (error) {
      console.error('Error saving activity:', error);
    }
  };

  const handleEdit = (activity) => {
    setEditingId(activity.id);
    setForm({
      title: activity.title,
      description: activity.description,
      location: activity.location,
      date: activity.date,
      time: activity.time,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this activity?');
    if (!confirmDelete) return;

    try {
      await deleteActivity(tripId, id);
      loadActivities();
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  const resetForm = () => {
    setForm({
      title: '',
      description: '',
      location: '',
      date: '',
      time: '',
    });
    setEditingId(null);
  };

  return (
    <div className="container my-5" style={{ maxWidth: '900px' }}>
    {/* Stylish Back Button */}
    <div className="mb-4">
      <button
        onClick={() => navigate('/my-trips')}
        className="btn btn-outline-primary d-flex align-items-center gap-2 shadow-sm"
        style={{
          borderRadius: '30px',
          fontWeight: '600',
          fontSize: '1rem',
          padding: '0.5rem 1.5rem',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = '#007bff';
          e.currentTarget.style.color = '#fff';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,123,255,0.4)';
          e.currentTarget.style.transform = 'translateX(-4px)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#007bff';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.transform = 'none';
        }}
        aria-label="Back to My Trips"
        type="button"
      >
        <FiArrowLeft size={20} />
        Back to My Trips
      </button>
    </div>
      <h2 className="mb-4 text-center text-primary">Manage Trip Activities</h2>

      {/* Activity Form */}
      <form
  onSubmit={handleSubmit}
  className="p-4 mb-5 bg-white rounded shadow"
  style={{ boxShadow: '0 6px 18px rgba(0,0,0,0.08)' }}
>
  <h4 className="mb-4 text-center text-dark fw-semibold">📝 Add or Edit Activity</h4>
  <div className="row g-4">
    <div className="col-md-6">
      <input
        type="text"
        className="form-control form-control-lg rounded-3"
        name="title"
        placeholder="Activity Title"
        value={form.title}
        onChange={handleChange}
        required
        maxLength={50}
      />
    </div>

    <div className="col-md-6">
      <input
        type="text"
        className="form-control form-control-lg rounded-3"
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        maxLength={50}
      />
    </div>

    <div className="col-md-6">
      <input
        type="date"
        className="form-control form-control-lg rounded-3"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />
    </div>

    <div className="col-md-6">
      <input
        type="time"
        className="form-control form-control-lg rounded-3"
        name="time"
        value={form.time}
        onChange={handleChange}
        required
      />
    </div>

    <div className="col-12">
      <textarea
        className="form-control form-control-lg rounded-3"
        name="description"
        placeholder="Short Description"
        rows={3}
        value={form.description}
        onChange={handleChange}
        maxLength={200}
      />
    </div>
  </div>

  <div className="mt-4 d-flex justify-content-end gap-3">
    {editingId && (
      <button
        type="button"
        className="btn btn-outline-secondary rounded-pill px-4"
        onClick={resetForm}
      >
        <FiXCircle className="me-2" /> Cancel
      </button>
    )}
    <button type="submit" className="btn btn-success rounded-pill px-4">
      {editingId ? 'Update Activity' : 'Add Activity'}
    </button>
  </div>
</form>


      {/* Activities List */}
      <div>
        {activities.length === 0 ? (
          <p className="text-center text-muted fs-5">No activities found.</p>
        ) : (
          <div className="row gy-4">
           {activities.map((a) => (
  <div key={a.id} className="col-12 col-md-6">
    <div
      className="card h-100 shadow border-0"
      style={{
        borderRadius: '16px',
        backgroundColor: '#f8f9fa',
        padding: '1.5rem',
        transition: 'transform 0.2s ease-in-out',
      }}
    >
      <div className="d-flex flex-column justify-content-between h-100">
        <div>
          <h4 className="fw-bold text-dark mb-1">{a.title}</h4>
          <p className="text-muted mb-2" style={{ fontSize: '0.95rem' }}>
            📅 {a.date} ⏰ {a.time}
          </p>
          {a.location && (
            <p className="text-info fw-semibold mb-2">📍 {a.location}</p>
          )}
          {a.description && (
            <p className="text-secondary" style={{ fontSize: '0.95rem' }}>
              {a.description}
            </p>
          )}
        </div>
        <div className="d-flex justify-content-end gap-2 mt-3">
          <button
            className="btn btn-sm btn-outline-primary rounded-pill px-3"
            onClick={() => handleEdit(a)}
          >
            <FiEdit size={16} className="me-1" /> Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger rounded-pill px-3"
            onClick={() => handleDelete(a.id)}
          >
            <FiTrash2 size={16} className="me-1" /> Delete
          </button>
        </div>
      </div>
    </div>
  </div>
))}

          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityList;
