// src/components/RecommendationsPage.jsx
import React, { useState } from 'react';
import axios from 'axios';

function RecommendationsPage() {
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [query, setQuery] = useState('restaurant');
  const [results, setResults] = useState([]);

  const fetchRecommendations = async () => {
    try {
      const res = await axios.get('http://localhost:7890/api/recommendations', {
        params: { lat, lon, query }
      });
      setResults(res.data.results || []);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Find Recommendations</h3>
      <div className="row mb-3">
        <div className="col">
          <input type="text" placeholder="Latitude" className="form-control" value={lat} onChange={(e) => setLat(e.target.value)} />
        </div>
        <div className="col">
          <input type="text" placeholder="Longitude" className="form-control" value={lon} onChange={(e) => setLon(e.target.value)} />
        </div>
        <div className="col">
          <select className="form-control" value={query} onChange={(e) => setQuery(e.target.value)}>
            <option value="restaurant">Restaurant</option>
            <option value="museum">Museum</option>
            <option value="park">Park</option>
            <option value="sightseeing">Sightseeing</option>
          </select>
        </div>
        <div className="col">
          <button className="btn btn-primary w-100" onClick={fetchRecommendations}>Search</button>
        </div>
      </div>

      <ul className="list-group">
        {results.map((place, idx) => (
          <li key={idx} className="list-group-item">
            <strong>{place.name}</strong><br />
            {place.location?.formatted_address}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecommendationsPage;
