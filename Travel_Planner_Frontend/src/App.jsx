// App.js
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Register from './components/RegisterPage';
import Login from './components/Login';
import Home from './components/Home';
import Profile from './components/Profile';
import CreateTrip from './components/CreateTrip';
import MyTrips from './components/MyTrips';
import SharedTrips from './components/SharedTrips';
import NotificationPreferences from './components/NotificationPreferences';
import TripBudgetPage from './components/TripBudgetPage';
import ActivityListWrapper from './components/ActivityListWrapper';
import TravelAdvisoryPage from './components/TravelAdvisoryPage';
import FlightBookingPage from './components/FlightBookingPage';
import HotelBookingPage from './components/HotelBookingPage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AppRoutes() {
  const location = useLocation();
  const [showLogin, setShowLogin] = useState(false);

  const isLoggedIn = !!localStorage.getItem('token');
  const openLogin = () => setShowLogin(true);
  const closeLogin = () => setShowLogin(false);

  const isAuthPage = location.pathname === '/register' || location.pathname === '/login';

  return (
    <>
      {!isAuthPage && <Navbar onProtectedRoute={openLogin} />}

      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 56px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={isLoggedIn ? <Profile /> : <Navigate to="/" />} />
          <Route path="/create-trip" element={isLoggedIn ? <CreateTrip /> : <Navigate to="/" />} />
          <Route path="/my-trips" element={isLoggedIn ? <MyTrips /> : <Navigate to="/" />} />
          <Route path="/shared-trips" element={isLoggedIn ? <SharedTrips /> : <Navigate to="/" />} />
          <Route path="/trip/:tripId/budget" element={isLoggedIn ? <TripBudgetPage /> : <Navigate to="/" />} />
          <Route path="/trip/:tripId/activities" element={isLoggedIn ? <ActivityListWrapper /> : <Navigate to="/" />} />
          <Route path="/travel-advisory" element={isLoggedIn ? <TravelAdvisoryPage /> : <Navigate to="/" />} />
          <Route path="/flight-booking" element={isLoggedIn ? <FlightBookingPage /> : <Navigate to="/" />} />
          <Route path="/hotels" element={isLoggedIn ? <HotelBookingPage /> : <Navigate to="/" />} />
          <Route path="/preferences" element={isLoggedIn ? <NotificationPreferences token={localStorage.getItem('token')} /> : <Navigate to="/" />} />
        </Routes>
      </div>

      <Login show={showLogin} onClose={closeLogin} />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <ToastContainer position="top-right" autoClose={4000} />
    </BrowserRouter>
  );
}

export default App;
