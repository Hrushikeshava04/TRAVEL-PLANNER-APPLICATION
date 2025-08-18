import React, { useState } from 'react';
import './RegistrationPage.css';
import { useNavigate } from 'react-router-dom';

export default function RegistrationPage({ show, onClose }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const res = await fetch('http://localhost:7890/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: fullName, email, password }),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || 'Registration failed');
      }

      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.user.username);
      localStorage.setItem('email', data.user.email);
      onClose();
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="register-modal-backdrop">
      <div className="register-modal row g-0">
        {/* Left image panel */}
        <div className="col-md-6 bg-image d-none d-md-block position-relative">
          <div className="overlay-text position-absolute bottom-0 start-0 p-4 text-white">
            <h2>Adventure Awaits</h2>
            <p>Register now and start planning your journey!</p>
          </div>
        </div>

        {/* Right form panel */}
<div className="col-md-6 register-form-section d-flex align-items-center justify-content-center position-relative">
          <div className="w-100 px-4">
            <button className="btn-close position-absolute top-0 end-0 m-3" onClick={onClose}></button>
            <h2 className="mb-4 text-center">Create an Account</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">Register</button>

             <p className="text-center mt-3">
  Already have an account?{" "}
  <span
    style={{ color: '#007bff', cursor: 'pointer' }}
    onClick={() => {
      onClose(); // close register modal
      window.dispatchEvent(new CustomEvent('open-login-modal'));
    }}
  >
    Login here
  </span>
</p>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
