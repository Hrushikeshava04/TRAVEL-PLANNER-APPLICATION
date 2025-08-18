 import React, { useEffect, useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { getNotifications, markAsRead } from '../services/notificationService';

function Notifications({ token, isHomePage }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    getNotifications(token)
      .then((res) => setNotifications(res.data))
      .catch((e) => console.error('Failed to fetch notifications:', e))
      .finally(() => setLoading(false));
  }, [token]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = async () => {
    const updated = await Promise.all(
      notifications.map(async (n) => {
        if (!n.read) {
          try {
            await markAsRead(n.id, token);
            return { ...n, read: true };
          } catch {
            return n;
          }
        }
        return n;
      })
    );
    setNotifications(updated);
  };

  return (
    <Dropdown align="end">
      <Dropdown.Toggle
  variant="dark"
  id="notificationsDropdown"
  className="position-relative"
  style={{
    backgroundColor: isHomePage ? 'transparent' : '#ffffff',
    border: 'none',
    color: isHomePage ? 'white' : '#343a40',
    boxShadow: isHomePage ? 'none' : '0 2px 5px rgba(0,0,0,0.2)',
  }}
>
  <i className="bi bi-bell-fill fs-5"></i>
  {unreadCount > 0 && (
    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
      {unreadCount}
    </span>
  )}
</Dropdown.Toggle>


      <Dropdown.Menu className="shadow" style={{ minWidth: 300 }}>
        <Dropdown.Header className="d-flex justify-content-between align-items-center">
          <span>Notifications</span>
          <button className="btn btn-sm btn-link" onClick={markAllRead}>
            Mark all as read
          </button>
        </Dropdown.Header>
        <Dropdown.Divider />
        {loading ? (
          <Dropdown.ItemText>Loading...</Dropdown.ItemText>
        ) : notifications.length === 0 ? (
          <Dropdown.ItemText className="text-muted">No new notifications</Dropdown.ItemText>
        ) : (
          notifications.map((n) => (
            <Dropdown.Item key={n.id} className={n.read ? 'text-muted' : 'fw-bold'}>
              {n.text}
            </Dropdown.Item>
          ))
        )}
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default Notifications;