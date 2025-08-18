import React, { useEffect, useState } from 'react';
import {
  Modal,
  Button,
  Form,
  Alert,
  Table,
  Spinner,
  Toast,
  ToastContainer,
} from 'react-bootstrap';
import './MyTrips.css';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';



function EditTripModal({ show, onHide, trip, onSave, saving }) {
  const [formData, setFormData] = useState(trip || {});

  useEffect(() => {
    setFormData(trip || {});
  }, [trip]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };
  return (
    <Modal show={show} onHide={onHide} backdrop="static" keyboard={false} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>
            <i className="bi bi-pencil-square me-2"></i>Edit Trip
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="tripTitle">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title || ''}
              onChange={handleChange}
              required
              placeholder="Enter title"
              autoFocus
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="tripDestination">
            <Form.Label>Destination</Form.Label>
            <Form.Control
              type="text"
              name="destination"
              value={formData.destination || ''}
              onChange={handleChange}
              required
              placeholder="Enter destination"
            />
          </Form.Group>
          <div className="d-flex gap-3">
            <Form.Group className="flex-grow-1" controlId="tripStartDate">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                type="date"
                name="startDate"
                value={formData.startDate || ''}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="flex-grow-1" controlId="tripEndDate">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                type="date"
                name="endDate"
                value={formData.endDate || ''}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </div>
          <Form.Group className="mt-3" controlId="tripNotes">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="notes"
              value={formData.notes || ''}
              onChange={handleChange}
              placeholder="Additional notes"
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide} disabled={saving}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={saving} className="d-flex align-items-center">
            {saving && <Spinner animation="border" size="sm" className="me-2" />}
            Update
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

function ShareTripModal({ show, onHide, onShare, sharing, error }) {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  useEffect(() => {
    if (!show) setUsernameOrEmail('');
  }, [show]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (usernameOrEmail.trim()) {
      onShare(usernameOrEmail.trim());
    }
  };
  return (
    <Modal show={show} onHide={onHide} backdrop="static" keyboard={false} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton className="bg-info text-white">
          <Modal.Title>
            <i className="bi bi-share-fill me-2"></i>Share Trip
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form.Group controlId="shareEmail">
            <Form.Label>Username or Email</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username or email"
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              required
              autoFocus
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide} disabled={sharing}>
            Cancel
          </Button>
          <Button variant="info" type="submit" disabled={sharing} className="d-flex align-items-center">
            {sharing && <Spinner animation="border" size="sm" className="me-2" />}
            Share
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

function DeleteTripModal({ show, onHide, onDelete, deleting }) {
  return (
    <Modal show={show} onHide={onHide} backdrop="static" keyboard={false} centered>
      <Modal.Header closeButton className="bg-danger text-white">
        <Modal.Title>
          <i className="bi bi-trash-fill me-2"></i>Confirm Delete
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Are you sure you want to delete this trip?</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onHide} disabled={deleting}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onDelete} disabled={deleting} className="d-flex align-items-center">
          {deleting && <Spinner animation="border" size="sm" className="me-2" />}
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default function MyTrips() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [message, setMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [sharingTripId, setSharingTripId] = useState(null);
  const [deletingTripId, setDeletingTripId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [shareError, setShareError] = useState('');

  // Booking states
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [bookingError, setBookingError] = useState('');
const [cancellingBookingId, setCancellingBookingId] = useState(null);

  useEffect(() => {
    fetchTrips();
    fetchBookings();
  }, []);

  const fetchTrips = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setMessage('Not logged in. Please login to view trips.');
      setShowToast(true);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:7890/api/trips', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch trips.');
      const data = await res.json();
      setTrips(data);
    } catch {
      setMessage('Failed to fetch trips.');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    setLoadingBookings(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:7890/api/bookings/my', {
  headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch bookings.');
      const data = await res.json();
      setBookings(data);
    } catch {
      setBookingError('Failed to load bookings.');
    } finally {
      setLoadingBookings(false);
    }
  };

  const parseDetails = (jsonString) => {
    try {
      return JSON.parse(jsonString);
    } catch {
      return {};
    }
  };

  const handleSaveEdit = async (tripData) => {
    setSaving(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:7890/api/trips/${tripData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(tripData),
      });
      if (!res.ok) throw new Error('Failed to update trip.');
      setMessage('Trip updated successfully!');
      setShowToast(true);
      setEditingTrip(null);
      fetchTrips();
    } catch {
      setMessage('Error updating trip.');
      setShowToast(true);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTrip = async () => {
    setDeleting(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:7890/api/trips/${deletingTripId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        let errorMessage = "This trip is connected to other actions so can't delete the trip.";
        try {
          const errorData = await res.json();
          errorMessage = errorData.message || errorMessage;
        } catch {}
        throw new Error(errorMessage);
      }
      setDeletingTripId(null);
      setMessage('Trip deleted.');
      setShowToast(true);
      fetchTrips();
    } catch (error) {
      setDeletingTripId(null);
      setMessage(error.message);
      setShowToast(true);
    } finally {
      setDeleting(false);
    }
  };
const handleShareTrip = async (email) => {
  setSharing(true);
  setShareError('');
  const token = localStorage.getItem('token');

  try {
    const res = await fetch('http://localhost:7890/api/shared-trips/share', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        tripId: sharingTripId,
        usernameOrEmailToShareWith: email, // Use the actual backend field
      }),
    });

    let responseData;
    const contentType = res.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      responseData = await res.json();
    } else {
      const text = await res.text();
      responseData = { message: text };
    }

    if (!res.ok) {
      throw new Error(responseData.message || 'Failed to share trip.');
    }

    setMessage('Trip shared successfully!');
    setShowToast(true);
    setSharingTripId(null);
    fetchTrips(); // refresh trip list if needed
  } catch (error) {
    setShareError(error.message);
    setMessage(error.message);
    setShowToast(true);
  } finally {
    setSharing(false);
  }
};
const handleDownloadTripPDF = async (tripId) => {
  const token = localStorage.getItem('token');
  const doc = new jsPDF();

  try {
    // Fetch all trip-related data in parallel
    const [tripRes, activityRes, expenseRes, shareRes] = await Promise.all([
      fetch(`http://localhost:7890/api/trips/${tripId}`, { headers: { Authorization: `Bearer ${token}` } }),
      fetch(`http://localhost:7890/api/activities/trip/${tripId}`, { headers: { Authorization: `Bearer ${token}` } }),
      fetch(`http://localhost:7890/api/expenses/${tripId}`, { headers: { Authorization: `Bearer ${token}` } }),
      fetch(`http://localhost:7890/api/shared-trips/${tripId}`, { headers: { Authorization: `Bearer ${token}` } }),
    ]);

    const trip = await tripRes.json();
    const activities = await activityRes.json();
    const expenses = await expenseRes.json();
    const sharedUsers = await shareRes.json();

    // Trip Basic Info
    doc.setFontSize(16);
    doc.text(trip.title || 'Trip Itinerary', 10, 10);

    doc.setFontSize(12);
    doc.text(`Destination: ${trip.destination}`, 10, 20);
    doc.text(`Start: ${trip.startDate}    End: ${trip.endDate}`, 10, 28);
    doc.text(`Notes: ${trip.notes || 'None'}`, 10, 36);

    let currentY = 42;

    // Activities Table
    if (activities.length > 0) {
      doc.text('Activities', 10, currentY + 8);
      autoTable(doc, {
        startY: currentY + 13,
        head: [['Date', 'Time', 'Title', 'Location', 'Description']],
        body: activities.map(a => [
          a.date || 'N/A',
          a.time || 'N/A',
          a.title || 'N/A',
          a.location || 'N/A',
          a.description || '-',
        ])
      });
      currentY = doc.lastAutoTable.finalY + 10;
    }

    // Expenses Table
    if (expenses.length > 0) {
      doc.text('Expenses / Budget', 10, currentY);
      autoTable(doc, {
        startY: currentY + 5,
        head: [['Category', 'Description', 'Date', 'Estimated', 'Actual']],
        body: expenses.map(e => [
          e.category || 'Other',
          e.description || '-',
          e.date || '-',
          `₹${e.estimatedAmount ?? 0}`,
          `₹${e.actualAmount ?? 0}`,
        ])
      });
      currentY = doc.lastAutoTable.finalY + 8;

      // Budget Summary
      const totalEstimated = expenses.reduce((sum, e) => sum + (e.estimatedAmount || 0), 0);
      const totalActual = expenses.reduce((sum, e) => sum + (e.actualAmount || 0), 0);
      const remaining = totalEstimated - totalActual;

      doc.text('Budget Summary', 10, currentY);
      doc.text(`Total Estimated: ₹${totalEstimated.toFixed(2)}`, 10, currentY + 8);
      doc.text(`Total Actual: ₹${totalActual.toFixed(2)}`, 10, currentY + 16);
      doc.text(`Remaining Budget: ₹${remaining.toFixed(2)}`, 10, currentY + 24);

      currentY += 34; // Space after summary
    }

    // Shared With Table
    if (sharedUsers.length > 0) {
      doc.text('Shared With', 10, currentY);
      autoTable(doc, {
        startY: currentY + 5,
        head: [['User']],
        body: sharedUsers.map(u =>
          [typeof u === 'string' ? u : (u.username || u.email || '-')]
        )
      });
    }

    doc.save(`${trip.title || 'trip'}-itinerary.pdf`);
  } catch (err) {
    console.error('PDF generation error:', err);
    alert('Failed to generate PDF.');
  }
};




const handleCancelBooking = async (bookingId) => {
  const token = localStorage.getItem('token'); // ✅ Fetch token here
  setCancellingBookingId(bookingId);
  try {
    const res = await fetch(`http://localhost:7890/api/bookings/${bookingId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok || res.status === 204) {
      const updated = bookings.filter(b => b.id !== bookingId);
      setBookings(updated);
      setMessage('Booking cancelled successfully.');
      setShowToast(true);
    } else {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Failed to cancel booking.');
    }
  } catch (error) {
    console.error('Cancel error:', error);
    setMessage(error.message || 'An error occurred while cancelling the booking.');
    setShowToast(true);
  } finally {
    setCancellingBookingId(null);
  }
};




const handleDownloadBooking = (booking) => {
  const doc = new jsPDF();
  const details = JSON.parse(booking.details || '{}');
  let text = `Booking ID: ${booking.id}\nType: ${booking.type.toUpperCase()}\n`;

  if (booking.type === 'flight') {
    text += `Airline: ${details.airline}\nFrom: ${details.origin}\nTo: ${details.destination}\nDeparture: ${details.departureDate} ${details.departureTime}\nArrival: ${details.arrivalTime}`;
  } else if (booking.type === 'hotel') {
    text += `Hotel: ${details.hotelName}\nCity: ${details.city}\nCheck-in: ${details.checkInDate}\nCheck-out: ${details.checkOutDate}\nGuests: ${details.guests}`;
  }

  text += `\nBooked At: ${new Date(booking.bookingDate).toLocaleString()}`;
  doc.text(text, 10, 10);
  doc.save(`booking-${booking.id}.pdf`);
};



  return (
    <div className="container mt-5">
      <h2 className="mb-4 d-flex align-items-center text-primary">
        <i className="bi bi-geo-alt-fill me-2"></i>My Trips
      </h2>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : trips.length === 0 ? (
        <Alert variant="secondary" className="text-center">
          No trips found.
        </Alert>
      ) : (
        <Table hover responsive bordered className="align-middle">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Destination</th>
              <th>Start</th>
              <th>End</th>
              <th>Notes</th>
              <th style={{ minWidth: '180px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trips.filter((trip) => !trip.isShared).map((trip) => (
              <tr key={trip.id}>
                <td>{trip.title}</td>
                <td>{trip.destination}</td>
                <td>{trip.startDate}</td>
                <td>{trip.endDate}</td>
                <td>{trip.notes}</td>
                <td>
                  <Button variant="outline-warning" size="sm" className="me-2" title="Edit" onClick={() => setEditingTrip(trip)}>
                    <i className="bi bi-pencil"></i>
                  </Button>
                  <Button variant="outline-danger" size="sm" className="me-2" title="Delete" onClick={() => setDeletingTripId(trip.id)}>
                    <i className="bi bi-trash"></i>
                  </Button>
                  <Button variant="outline-info" size="sm" title="Share" onClick={() => setSharingTripId(trip.id)}>
                    <i className="bi bi-share"></i>
                  </Button>
                  <Button variant="outline-success" size="sm" className="ms-2" title="Manage Budget" onClick={() => navigate(`/trip/${trip.id}/budget`)}>
                    <i className="bi bi-cash-stack"></i>
                  </Button>
                  <Button variant="outline-primary" size="sm" className="ms-2" title="Manage Activities" onClick={() => navigate(`/trip/${trip.id}/activities`)}>
                    <i className="bi bi-calendar-event"></i>
                  </Button>
                  <Button
  variant="outline-secondary"
  size="sm"
  className="ms-2"
  title="Download Itinerary"
  onClick={() => handleDownloadTripPDF(trip.id)}
>
  <i className="bi bi-file-earmark-arrow-down-fill"></i>
</Button>

                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Bookings Section */}
      <h4 className="mt-5 mb-3 text-success">
        <i className="bi bi-bookmark-check-fill me-2"></i>My Bookings
      </h4>

      {loadingBookings ? (
        <Spinner animation="border" variant="success" />
      ) : bookingError ? (
        <Alert variant="danger">{bookingError}</Alert>
      ) : bookings.length === 0 ? (
        <Alert variant="secondary">No bookings found.</Alert>
      ) : (
        <div className="row">
          {bookings.map((booking) => (
  <div className="col-md-6 mb-4" key={booking.id}>
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h5 className="card-title text-capitalize text-primary">
          {booking.type} Booking
        </h5>

        <div className="card-text">
          {booking.type === 'flight' ? (
            <>
              <strong>Airline:</strong> {booking.airline || '-'}<br />
              <strong>From:</strong> {booking.origin || '-'}<br />
              <strong>To:</strong> {booking.destination || '-'}<br />
              <strong>Departure:</strong> {booking.departureDate || ''} {booking.departureTime || ''}<br />
              <strong>Arrival:</strong> {booking.arrivalTime || '-'}
            </>
          ) : (
            <>
              <strong>Hotel:</strong> {booking.hotelName || '-'}<br />
              <strong>City:</strong> {booking.city || '-'}<br />
              <strong>Check-in:</strong> {booking.checkInDate || '-'}<br />
              <strong>Check-out:</strong> {booking.checkOutDate || '-'}<br />
              <strong>Guests:</strong> {booking.guests || '-'}
            </>
          )}
        </div>

        <small className="text-muted d-block mt-2">
  Booking Date: {booking.bookingDate ? new Date(booking.bookingDate).toLocaleString() : 'N/A'}
</small>


        <div className="mt-3 d-flex gap-2">
          <Button
  variant="danger"
  size="sm"
  onClick={() => handleCancelBooking(booking.id)}
  disabled={cancellingBookingId === booking.id}
>
  {cancellingBookingId === booking.id ? 'Cancelling...' : 'Cancel Booking'}
</Button>
          <Button
  variant="secondary"
  size="sm"
  className="ms-2"
  onClick={() => handleDownloadBooking(booking)}
>
  Download PDF
</Button>
        </div>
      </div>
    </div>
  </div>
))}

        </div>
      )}

      {/* Toast */}
      <ToastContainer position="bottom-end" className="p-3">
        <Toast show={showToast} onClose={() => setShowToast(false)} delay={3000} autohide bg="info">
          <Toast.Header>
            <strong className="me-auto">Travel Planner</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{message}</Toast.Body>
        </Toast>
      </ToastContainer>

      {/* Modals */}
      {editingTrip && (
        <EditTripModal
          show={!!editingTrip}
          onHide={() => setEditingTrip(null)}
          trip={editingTrip}
          onSave={handleSaveEdit}
          saving={saving}
        />
      )}

      {sharingTripId && (
        <ShareTripModal
          show={!!sharingTripId}
          onHide={() => setSharingTripId(null)}
          onShare={handleShareTrip}
          sharing={sharing}
          error={shareError}
        />
      )}

      {deletingTripId && (
        <DeleteTripModal
          show={!!deletingTripId}
          onHide={() => setDeletingTripId(null)}
          onDelete={handleDeleteTrip}
          deleting={deleting}
        />
      )}
    </div>
  );
}
