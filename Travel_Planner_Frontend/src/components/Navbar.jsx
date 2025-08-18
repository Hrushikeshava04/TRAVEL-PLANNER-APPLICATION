import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Notifications from './Notifications';
import SearchBar from './SearchBar';
import { FaPlaneDeparture } from 'react-icons/fa';
import RegisterPage from './RegisterPage';
import Login from './Login';

function Navbar({ onProtectedRoute }) {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('username');
    if (user) {
      setUsername(user);
      const storedAvatar = localStorage.getItem('avatarUrl');
      setAvatarUrl(
        storedAvatar ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(user)}&background=random&size=128&bold=true`
      );
    }
  }, []);

  // Handle open-register-modal and open-login-modal events
  useEffect(() => {
    const handleOpenLogin = () => setShowLogin(true);
    const handleOpenRegister = () => setShowRegister(true);

    window.addEventListener('open-login-modal', handleOpenLogin);
    window.addEventListener('open-register-modal', handleOpenRegister);

    return () => {
      window.removeEventListener('open-login-modal', handleOpenLogin);
      window.removeEventListener('open-register-modal', handleOpenRegister);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const isAuthPage = location.pathname === '/register' || location.pathname === '/login';
  if (isAuthPage) return null;

  const isHomePage = location.pathname === '/';

  const handleProtectedClick = (path) => {
    if (token) {
      navigate(path);
    } else {
      onProtectedRoute(); // trigger login modal
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg px-4"
      style={{
        position: isHomePage ? 'absolute' : 'sticky',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: isHomePage ? 'transparent' : '#343a40',
        color: 'white',
        zIndex: 1000,
        transition: 'background-color 0.3s ease',
      }}
    >
      <div className="container-fluid d-flex align-items-center">
        <div
          className="navbar-brand d-flex align-items-center gap-2"
          style={{
            fontWeight: 'bold',
            fontSize: '1.5rem',
            color: 'white',
            userSelect: 'none',
          }}
        >
          <FaPlaneDeparture size={26} />
          <span>Travel Planner</span>
        </div>

        <div className="d-none d-md-block mx-3" style={{ flexGrow: 1, maxWidth: '700px' }}>
          <SearchBar />
        </div>

        <div className="d-flex align-items-center ms-auto gap-4">
          {[
            { label: 'Home', path: '/' },
            { label: 'Itinerary Management', path: '/my-trips' },
            { label: 'Shared Trips', path: '/shared-trips' },
            { label: 'Preferences', path: '/preferences' },
            { label: 'Advisory', path: '/travel-advisory' },
            { label: 'Flights', path: '/flight-booking' },
            { label: 'Hotels', path: '/hotels' },
          ].map(({ label, path }) => (
            <span
              key={label}
              onClick={() => handleProtectedClick(path)}
              style={{
                cursor: 'pointer',
                color: 'white',
                fontWeight: '500',
                fontSize: '1rem',
                userSelect: 'none',
              }}
              title={label}
            >
              {label}
            </span>
          ))}

          <Notifications token={token} isHomePage={isHomePage} />

          <div className="dropdown">
            <button
              className="btn border-0 dropdown-toggle d-flex align-items-center"
              type="button"
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{
                padding: 0,
                color: 'white',
                backgroundColor: 'transparent',
              }}
              title={`Logged in as ${username || 'Guest'}`}
            >
              <img
                src={
                  token
                    ? avatarUrl
                    : 'https://ui-avatars.com/api/?name=Guest&background=lightgray&color=555&size=128'
                }
                alt="User avatar"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  marginRight: '0.5rem',
                }}
              />
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow-sm" aria-labelledby="userDropdown">
              {!token ? (
                <>
                  <li className="dropdown-item-text">
                    <strong>Guest</strong>
                    <div className="text-muted small">Not logged in</div>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item" onClick={() => setShowLogin(true)}>
                      <i className="bi bi-box-arrow-in-right me-2"></i> Login
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => setShowRegister(true)}>
                      <i className="bi bi-person-plus me-2"></i> Register
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="dropdown-item-text">
                    <strong>{username}</strong>
                    <div className="text-muted small">Traveler</div>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item" onClick={() => navigate('/profile')}>
                      <i className="bi bi-person me-2"></i> Profile
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i> Logout
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>

      {showLogin && <Login show={showLogin} onClose={() => setShowLogin(false)} />}
      {showRegister && <RegisterPage show={showRegister} onClose={() => setShowRegister(false)} />}
    </nav>
  );
}

export default Navbar;
