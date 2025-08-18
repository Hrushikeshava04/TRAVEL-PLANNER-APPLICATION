import React, { useState } from 'react';
import axios from 'axios';
import {
  Container, Row, Col, Card, Form, Button, Alert, Spinner,
} from 'react-bootstrap';
import { FaPlane, FaPlaneDeparture, FaPlaneArrival, FaClock, FaMoneyBillWave } from 'react-icons/fa';
import './FlightBookingPage.css';

function formatDuration(duration) {
  return duration.replace('PT', '').replace('H', 'h ').replace('M', 'm');
}

function FlightBookingPage() {
  const backendBaseUrl = 'http://localhost:7890';

  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [booking, setBooking] = useState(null);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [loadingBooking, setLoadingBooking] = useState(false);
  const [error, setError] = useState(null);

  const getToken = () => localStorage.getItem('token');

  const handleSearch = async () => {
    if (!origin || !destination || !departureDate) {
      alert('Please fill all search fields');
      return;
    }

    setError(null);
    setLoadingSearch(true);
    setFlights([]);
    setSelectedFlight(null);
    setBooking(null);

    try {
      const token = getToken();
      const response = await axios.get(`${backendBaseUrl}/api/flights/search`, {
        params: { origin, destination, departureDate },
        headers: { Authorization: `Bearer ${token}` },
      });
      setFlights(response.data);
    } catch (err) {
      console.error(err);
      setError('Flight search failed. Please try again.');
    }

    setLoadingSearch(false);
  };

  const handleBooking = async () => {
    if (!selectedFlight) return;

    setLoadingBooking(true);
    setError(null);

    try {
      const token = getToken();
      const flightToBook = {
        airline: selectedFlight.airline,
        origin: selectedFlight.departureAirport,
        destination: selectedFlight.arrivalAirport,
        departureDate: selectedFlight.departureTime.split('T')[0],
        departureTime: selectedFlight.departureTime.split('T')[1],
        arrivalTime: selectedFlight.arrivalTime,
      };

      const response = await axios.post(`${backendBaseUrl}/api/bookings/flight`, flightToBook, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBooking(response.data);
      setSelectedFlight(null);
      setFlights([]);
    } catch (err) {
      console.error(err);
      setError('Booking failed. Please try again.');
    }

    setLoadingBooking(false);
  };

  return (
    <Container className="py-5 flight-booking-container">
      <h1 className="text-center mb-5 display-5 fw-bold text-gradient">
        <FaPlane className="me-2" /> Flight Search & Booking
      </h1>

      <Card className="mb-5 shadow search-card border-0">
        <Card.Body>
          <h4 className="text-muted mb-4">Search for Flights</h4>
          <Row className="g-3">
            <Col md={4}>
              <Form.Control
                type="text"
                placeholder="Origin (e.g. HYD)"
                value={origin}
                onChange={(e) => setOrigin(e.target.value.toUpperCase())}
              />
            </Col>
            <Col md={4}>
              <Form.Control
                type="text"
                placeholder="Destination (e.g. DEL)"
                value={destination}
                onChange={(e) => setDestination(e.target.value.toUpperCase())}
              />
            </Col>
            <Col md={4}>
              <Form.Control
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
              />
            </Col>
          </Row>
          <div className="d-grid mt-4">
            <Button variant="primary" size="lg" onClick={handleSearch} disabled={loadingSearch}>
              {loadingSearch ? <Spinner animation="border" size="sm" /> : 'Search Flights'}
            </Button>
          </div>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger" className="text-center">{error}</Alert>}

      {flights.length > 0 && !selectedFlight && (
        <>
          <h4 className="text-muted mb-4">Available Flights</h4>
          <Row xs={1} sm={2} md={2} lg={3} className="g-4 mb-5">
            {flights.map((flight, index) => (
              <Col key={index}>
                <Card className="h-100 shadow-sm border-0 flight-card">
                  <Card.Body>
                    <h5 className="text-primary fw-bold mb-2">
                      <FaPlane className="me-2" /> {flight.airline}
                    </h5>
                    <div className="mb-2">
                      <FaPlaneDeparture className="me-2 text-muted" />
                      <strong>{flight.departureAirport}</strong>
                      <br />{new Date(flight.departureTime).toLocaleString()}
                    </div>
                    <div className="mb-2">
                      <FaPlaneArrival className="me-2 text-muted" />
                      <strong>{flight.arrivalAirport}</strong>
                      <br />{new Date(flight.arrivalTime).toLocaleString()}
                    </div>
                    <div className="mb-2">
                      <FaClock className="me-2 text-muted" /> {formatDuration(flight.duration)}
                    </div>
                    <div className="fw-bold text-success mb-3">
                      <FaMoneyBillWave className="me-2" />{flight.price} {flight.currency}
                    </div>
                    <div className="d-grid">
                      <Button variant="outline-primary" onClick={() => setSelectedFlight(flight)}>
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

      {selectedFlight && (
        <Card className="mb-5 shadow-sm border-0">
          <Card.Body>
            <h4 className="mb-3 text-muted">Review & Book</h4>
            <p className="lead">
              <strong>{selectedFlight.airline}</strong> — {selectedFlight.departureAirport} → {selectedFlight.arrivalAirport}<br />
              {new Date(selectedFlight.departureTime).toLocaleString()} → {new Date(selectedFlight.arrivalTime).toLocaleString()}<br />
              {formatDuration(selectedFlight.duration)} |{' '}
              <span className="text-success fw-bold">{selectedFlight.price} {selectedFlight.currency}</span>
            </p>
            <div className="d-flex gap-3">
              <Button variant="primary" onClick={handleBooking} disabled={loadingBooking}>
                {loadingBooking ? <Spinner animation="border" size="sm" /> : 'Confirm Booking'}
              </Button>
              <Button variant="outline-secondary" onClick={() => setSelectedFlight(null)} disabled={loadingBooking}>
                Cancel
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}

      {booking && (
        <Card className="mb-5 shadow-sm border-0">
          <Card.Body>
            <h4 className="text-success mb-3">🎉 Booking Confirmed!</h4>
            <p><strong>ID:</strong> {booking.id}</p>
            <p><strong>Type:</strong> {booking.type}</p>
            <p><strong>Date:</strong> {new Date(booking.bookingDate).toLocaleString()}</p>
            <h5 className="mt-4">Details:</h5>
            <ul>
              {(() => {
                let details = booking.details;
                if (typeof details === 'string') {
                  try {
                    details = JSON.parse(details);
                  } catch {
                    details = { raw: booking.details };
                  }
                }
                return Object.entries(details).map(([key, value]) => (
                  <li key={key}><strong>{key}:</strong> {value}</li>
                ));
              })()}
            </ul>
            <Button className="mt-3" variant="primary" onClick={() => setBooking(null)}>
              Book Another Flight
            </Button>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}

export default FlightBookingPage;
