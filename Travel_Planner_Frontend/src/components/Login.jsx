import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login({ show, onClose }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Logging in...');

    try {
      const res = await fetch('http://localhost:7890/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: form.username,
          password: form.password,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        localStorage.setItem('email', data.email);
        setMessage('Login successful! Redirecting...');
        setForm({ username: '', password: '' });
        setLoggedIn(true);
        onClose(); // close modal
        navigate('/');
      } else {
        const errData = await res.json();
        setMessage('Login failed: ' + (errData.message || res.statusText));
      }
    } catch (err) {
      setMessage('Error connecting to backend.');
    }
  };

  if (!show) return null; // Don't show modal if not triggered

  return (
    <div className="modal-backdrop-custom">
      <div className="login-modal-content d-flex">
        {/* Left visual panel */}
        <div className="login-modal-image d-none d-md-block">
          <div className="overlay-text position-absolute bottom-0 start-0 p-4 text-white">
            <h2>Welcome Back, Explorer!</h2>
            <p>Continue planning your next adventure 🌍</p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="login-form-section bg-white p-4 w-100">
          <button className="btn-close float-end" onClick={onClose}></button>
          <h2 className="mb-4 text-center">Login to Your Account</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username or Email</label>
              <input
                type="text"
                name="username"
                className="form-control"
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">Login</button>
          </form>

          {message && <div className="alert alert-info mt-3">{message}</div>}

        <p className="text-center mt-3">
  Don’t have an account?{" "}
  <span
    style={{ color: '#007bff', cursor: 'pointer' }}
    onClick={() => {
      onClose(); // close login modal
      window.dispatchEvent(new CustomEvent('open-register-modal'));
    }}
  >
    Register here
  </span>
</p>

        </div>
      </div>
    </div>
  );
}

export default Login;
