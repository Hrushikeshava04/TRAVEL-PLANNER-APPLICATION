import axios from 'axios';

const API_BASE_URL = 'http://localhost:7890/api/notifications';

export const getNotifications = (token) => {
  return axios.get(API_BASE_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const markAsRead = (id, token) => {
  return axios.put(`${API_BASE_URL}/${id}/read`, null, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
