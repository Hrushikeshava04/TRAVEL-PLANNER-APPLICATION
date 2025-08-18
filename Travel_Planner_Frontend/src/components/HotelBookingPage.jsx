import React, { useState } from 'react';
import axios from 'axios';
import {
  Container, Row, Col, Card, Form, Button, Alert, Spinner,
} from 'react-bootstrap';
import { FaHotel, FaMapMarkerAlt, FaCalendarAlt, FaUserFriends } from 'react-icons/fa';

function HotelBookingPage() {
  const backendBaseUrl = 'http://localhost:7890';

  const [cityCode, setCityCode] = useState('');
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [booking, setBooking] = useState(null);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [loadingBooking, setLoadingBooking] = useState(false);
  const [error, setError] = useState(null);

  const getToken = () => localStorage.getItem('token');

  const handleSearch = async () => {
    if (!cityCode || !checkInDate || !checkOutDate || guests < 1) {
      alert('Please fill all search fields correctly');
      return;
    }

    setError(null);
    setLoadingSearch(true);
    setHotels([]);
    setSelectedHotel(null);
    setBooking(null);

    try {
      const token = getToken();
      const response = await axios.get(`${backendBaseUrl}/api/hotels/search`, {
        params: { cityCode },
        headers: { Authorization: `Bearer ${token}` },
      });
      setHotels(response.data);
    } catch (err) {
      console.error(err);
      setError('Hotel search failed. Please try again.');
    }

    setLoadingSearch(false);
  };

  const handleBooking = async () => {
    if (!selectedHotel) return;

    setLoadingBooking(true);
    setError(null);

    try {
      const token = getToken();
      const requestBody = {
        hotelName: selectedHotel.name,
        city: cityCode,
        checkInDate,
        checkOutDate,
        guests,
      };

      const response = await axios.post(`${backendBaseUrl}/api/bookings/hotel`, requestBody, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBooking(response.data);
      setSelectedHotel(null);
      setHotels([]);
    } catch (err) {
      console.error(err);
      setError('Booking failed. Please try again.');
    }

    setLoadingBooking(false);
  };

  return (
    <Container className="py-5 hotel-booking-container">
      <h1 className="text-center mb-5 display-5 fw-bold text-gradient">
        <FaHotel className="me-2" /> Hotel Search & Booking
      </h1>

      <Card className="mb-5 shadow search-card border-0">
        <Card.Body>
          <h4 className="text-muted mb-4">Search for Hotels</h4>
          <Row className="g-3">
            <Col md={3}>
              <Form.Control
                type="text"
                placeholder="City Code (e.g., NYC)"
                value={cityCode}
                onChange={(e) => setCityCode(e.target.value.toUpperCase())}
                maxLength={3}
              />
            </Col>
            <Col md={3}>
              <Form.Control
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                placeholder="Check-in"
              />
            </Col>
            <Col md={3}>
              <Form.Control
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                placeholder="Check-out"
              />
            </Col>
            <Col md={3}>
              <Form.Control
                type="number"
                min={1}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                placeholder="Guests"
              />
            </Col>
          </Row>
          <div className="d-grid mt-4">
            <Button variant="primary" size="lg" onClick={handleSearch} disabled={loadingSearch}>
              {loadingSearch ? <Spinner animation="border" size="sm" /> : 'Search Hotels'}
            </Button>
          </div>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger" className="text-center">{error}</Alert>}

      {/* Hotel list */}
      {hotels.length > 0 && !selectedHotel && (
        <>
          <h4 className="text-muted mb-4">Available Hotels</h4>
          <Row xs={1} sm={2} md={3} className="g-4 mb-5">
            {hotels.map((hotel) => (
              <Col key={hotel.hotelId}>
                <Card className="h-100 shadow-sm border-0">
                  <Card.Body>
                    <h5 className="text-primary fw-bold mb-2">
                      <FaHotel className="me-2" /> {hotel.name}
                    </h5>
                    <div className="mb-2">
                      <FaMapMarkerAlt className="me-2 text-muted" />
                      {hotel.city}, {hotel.countryCode}
                    </div>
                    <div>
                      <strong>Latitude:</strong> {hotel.latitude}<br />
                      <strong>Longitude:</strong> {hotel.longitude}<br />
                      <strong>Sponsored:</strong> {hotel.sponsored ? 'Yes' : 'No'}
                    </div>
                    <div className="d-grid mt-3">
                      <Button variant="outline-primary" onClick={() => setSelectedHotel(hotel)}>
                        Book Now
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {/* Review & Book */}
      {selectedHotel && (
        <Card className="mb-5 shadow-sm border-0">
          <Card.Body>
            <h4 className="mb-3 text-muted">Review & Book</h4>
            <p className="lead">
              <strong>{selectedHotel.name}</strong> — {selectedHotel.city}, {selectedHotel.countryCode}<br />
              Check-in: {checkInDate}<br />
              Check-out: {checkOutDate}<br />
              Guests: {guests}
            </p>
            <div className="d-flex gap-3">
              <Button variant="primary" onClick={handleBooking} disabled={loadingBooking}>
                {loadingBooking ? <Spinner animation="border" size="sm" /> : 'Confirm Booking'}
              </Button>
              <Button variant="outline-secondary" onClick={() => setSelectedHotel(null)} disabled={loadingBooking}>
                Cancel
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Booking confirmation */}
      {booking && (
        <Card className="mb-5 shadow-sm border-0">
          <Card.Body>
            <h4 className="text-success mb-3">🎉 Booking Confirmed!</h4>
            <p><strong>ID:</strong> {booking.id}</p>
            <p><strong>Hotel:</strong> {booking.hotelName}</p>
            <p><strong>City:</strong> {booking.city}</p>
            <p><strong>Check-in:</strong> {booking.checkInDate}</p>
            <p><strong>Check-out:</strong> {booking.checkOutDate}</p>
            <p><strong>Guests:</strong> {booking.guests}</p>
            <Button className="mt-3" variant="primary" onClick={() => setBooking(null)}>
              Book Another Hotel
            </Button>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}

export default HotelBookingPage;
