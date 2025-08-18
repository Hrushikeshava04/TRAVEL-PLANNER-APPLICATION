import { useState, useEffect } from 'react';

function Profile() {
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [email, setEmail] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const storedUsername = localStorage.getItem('username') || 'Traveler';
    const storedBio = localStorage.getItem('bio') || 'World traveler. Dreaming big, traveling far. ✈️';
    const storedEmail = localStorage.getItem('email') || 'you@example.com';

    setUsername(storedUsername);
    setBio(storedBio);
    setEmail(storedEmail);
  }, []);

  const handleSave = () => {
    localStorage.setItem('username', username);
    localStorage.setItem('bio', bio);
    localStorage.setItem('email', email);
    setIsEditing(false);
  };

  return (
    <div className="container py-5">
      <div className="card shadow border-0 mx-auto" style={{ maxWidth: '600px' }}>
        <div className="card-body text-center">
          <div className="mb-4">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random&size=128`}
              alt="Avatar"
              className="rounded-circle shadow"
              style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
          </div>

          {isEditing ? (
            <>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Full Name"
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                />
              </div>
              <div className="mb-4">
                <textarea
                  className="form-control"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows="3"
                  placeholder="A short bio..."
                />
              </div>
              <div>
                <button className="btn btn-success me-2" onClick={handleSave}>
                  Save
                </button>
                <button className="btn btn-outline-secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h4 className="fw-bold mb-0">{username}</h4>
              <small className="text-muted d-block mb-2">{email}</small>
              <p className="text-secondary">{bio}</p>
              <button className="btn btn-outline-primary btn-sm" onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
