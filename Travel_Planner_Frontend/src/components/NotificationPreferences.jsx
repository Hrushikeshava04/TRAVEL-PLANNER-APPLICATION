import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './NotificationPreferences.css'; // We'll style it separately

function NotificationPreferences({ token }) {
  const [prefs, setPrefs] = useState({
    flightUpdates: false,
    weatherAlerts: false,
    groupActivity: false,
  });

  useEffect(() => {
    if (!token) return;
    axios
      .get('http://localhost:7890/api/notifications/preferences', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setPrefs(res.data))
      .catch(() => toast.error('Failed to load preferences'));
  }, [token]);

  const handleChange = (e) => {
    const { name, checked } = e.target;
    const updated = { ...prefs, [name]: checked };
    setPrefs(updated);

    axios
      .put('http://localhost:7890/api/notifications/preferences', updated, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => toast.success('Preferences updated'))
      .catch(() => toast.error('Failed to update preferences'));
  };

  return (
    <div className="notification-container">
      <div className="notification-card shadow">
        <h3 className="mb-4">🔔 Notification Preferences</h3>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            id="flightUpdates"
            name="flightUpdates"
            checked={prefs.flightUpdates}
            onChange={handleChange}
          />
          <label className="form-check-label" htmlFor="flightUpdates">
            Flight Updates & Delays
          </label>
        </div>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            id="weatherAlerts"
            name="weatherAlerts"
            checked={prefs.weatherAlerts}
            onChange={handleChange}
          />
          <label className="form-check-label" htmlFor="weatherAlerts">
            Weather Forecasts
          </label>
        </div>

        <div className="form-check form-switch mb-4">
          <input
            className="form-check-input"
            type="checkbox"
            id="groupActivity"
            name="groupActivity"
            checked={prefs.groupActivity}
            onChange={handleChange}
          />
          <label className="form-check-label" htmlFor="groupActivity">
            Group Activity Updates
          </label>
        </div>

        <div className="text-muted small">Your preferences are saved automatically.</div>
      </div>
    </div>
  );
}

export default NotificationPreferences;
