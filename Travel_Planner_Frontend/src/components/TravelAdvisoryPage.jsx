// src/components/TravelAdvisoryPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Spinner, Alert } from 'react-bootstrap';

function TravelAdvisoryPage() {
  const [countryCode, setCountryCode] = useState('');
  const [tips, setTips] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [nationality, setNationality] = useState('');
  const [destination, setDestination] = useState('');
  const [visaInfo, setVisaInfo] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchAllInfo = async () => {
    setLoading(true);
    setError('');
    setTips(null);
    setAlerts(null);
    setVisaInfo(null);
    try {
      const [tipsRes, alertsRes, visaRes] = await Promise.all([
        axios.get('http://localhost:7890/api/travel/tips', { params: { countryCode } }),
        axios.get('http://localhost:7890/api/travel/safety-alerts', { params: { countryCode } }),
        axios.get('http://localhost:7890/api/travel/visa', {
          params: {
            nationality,
            destination
          }
        })
      ]);
      setTips(tipsRes.data);
      setAlerts(alertsRes.data);
      setVisaInfo(visaRes.data);
    } catch (err) {
      setError('One or more fields returned no data. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3>🌐 Travel Advisory Info</h3>

      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Country Code (e.g., US)"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value.toUpperCase())}
          />
        </div>
        <div className="col-md-3 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Your Nationality (e.g., IN)"
            value={nationality}
            onChange={(e) => setNationality(e.target.value.toUpperCase())}
          />
        </div>
        <div className="col-md-3 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Destination (e.g., US)"
            value={destination}
            onChange={(e) => setDestination(e.target.value.toUpperCase())}
          />
        </div>
        <div className="col-md-2 mb-2">
          <button className="btn btn-primary w-100" onClick={fetchAllInfo} disabled={loading}>
            {loading ? 'Loading...' : 'Get Info'}
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" variant="primary" />
          <p>Fetching travel data...</p>
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {visaInfo && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">🛂 Visa Requirement</h5>
            <p><strong>From:</strong> {visaInfo.passport?.name} ({visaInfo.passport?.code})</p>
            <p><strong>To:</strong> {visaInfo.destination?.name} ({visaInfo.destination?.code})</p>
            <p><strong>Category:</strong> {visaInfo.category?.name}</p>
            <p><strong>Duration:</strong> {visaInfo.dur}</p>
            <p><strong>Last Updated:</strong> {visaInfo.last_updated}</p>
          </div>
        </div>
      )}

      {tips && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">✈️ Travel Tips</h5>
            <p><strong>Cultural Dos:</strong></p>
            <ul>{tips.culturalDos?.map((item, i) => <li key={i}>{item}</li>)}</ul>
            <p><strong>Cultural Don'ts:</strong></p>
            <ul>{tips.culturalDonts?.map((item, i) => <li key={i}>{item}</li>)}</ul>
            <p><strong>Local Laws:</strong></p>
            <ul>{tips.localLaws?.map((item, i) => <li key={i}>{item}</li>)}</ul>
          </div>
        </div>
      )}

      {alerts && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">⚠️ Safety Alerts</h5>
            <ul>{alerts.alerts?.map((alert, i) => <li key={i}>{alert}</li>)}</ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default TravelAdvisoryPage;
