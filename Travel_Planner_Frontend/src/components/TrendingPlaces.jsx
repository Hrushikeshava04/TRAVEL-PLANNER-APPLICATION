import React, { useEffect, useState } from 'react';
import './TrendingPlaces.css';
import axios from 'axios';
import ModalPortal from './ModalPortal'; // import at top


function TrendingPlaces() {
  const [places, setPlaces] = useState([]);
  const [city, setCity] = useState('Goa');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [details, setDetails] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    fetchTrendingPlaces(city);
  }, []);

  const fetchTrendingPlaces = async (selectedCity) => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:7890/api/places/trending?city=${selectedCity}`);
      setPlaces(res.data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch trending places');
      setPlaces([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (city.trim()) fetchTrendingPlaces(city);
  };

  const handleCardClick = async (place) => {
    try {
      const id = place.fsqId || place.fsq_id;
      const res = await axios.get(`http://localhost:7890/api/places/details/${id}`);
      setSelectedPlace(place);
      setDetails(res.data);
    } catch (err) {
      console.error("Error loading place details", err);
    }
  };

  const closeModal = () => {
    setSelectedPlace(null);
    setDetails(null);
    setPreviewImage(null);
  };

  return (
    <div className="trending-wrapper">
      <div className="trending-hero-section">
        <div className="trending-overlay text-white text-center">
          <h1 className="display-4 fw-bold mb-4">Trending Places</h1>

          <div className="input-group justify-content-center mb-4">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="form-control w-25 search-input"
              placeholder="Search a city..."
            />
            <button className="btn btn-light ms-2 px-4" onClick={handleSearch}>
              Search
            </button>
          </div>

          {loading && <p>Loading...</p>}
          {error && <p className="text-danger">{error}</p>}

          <div className="trending-scroll-container mt-4">
            {places.map((place, index) => (
              <div className="scroll-card" key={index} onClick={() => handleCardClick(place)}>
                <div className="card">
                  <img
                    src={place.imageUrl}
                    alt={place.name}
                    className="card-img-top"
                    onError={(e) => (e.target.src = 'https://via.placeholder.com/400x300?text=No+Image')}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{place.name}</h5>
                    <p className="card-text">{place.address}</p>
                  </div>
                </div>
              </div>
            ))}
            {!loading && places.length === 0 && (
              <p className="mt-3">No trending places found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Modal for place details */}
      {selectedPlace && details && (
  <ModalPortal>
    <div className="modern-modal-overlay" onClick={closeModal}>
      <div className="modern-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={closeModal}>×</button>

        <div className="modal-details">
          <h2>{details.name}</h2>
          <p><strong>Address:</strong> {details.address || "N/A"}</p>
          {details.categories?.length > 0 && (
            <p><strong>Categories:</strong> {details.categories.join(', ')}</p>
          )}
        </div>

        {details.photos?.length > 0 && (
          <div className="thumbnail-gallery">
            {details.photos.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumbnail-${idx}`}
                onClick={() => setPreviewImage(img)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  </ModalPortal>
)}

{previewImage && (
  <ModalPortal>
    <div className="fullscreen-overlay" onClick={() => setPreviewImage(null)}>
      <button className="fullscreen-close" onClick={() => setPreviewImage(null)}>×</button>

      <div className="fullscreen-scroll" onClick={(e) => e.stopPropagation()}>
        {details?.photos?.map((img, idx) => (
          <img key={idx} src={img} alt={`slide-${idx}`} className="fullscreen-slide" />
        ))}
      </div>
    </div>
  </ModalPortal>
)}

    </div>
  );
}

export default TrendingPlaces;
