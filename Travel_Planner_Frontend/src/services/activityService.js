const API_BASE = 'http://localhost:7890/api/activities';

const getAuthHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`, // assuming token saved in localStorage
});

export async function getActivities(tripId) {
  const res = await fetch(`${API_BASE}/${tripId}`, {
    headers: getAuthHeader(),
  });
  return res.json();
}

export async function addActivity(tripId, activity) {
  const res = await fetch(`${API_BASE}/${tripId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify(activity),
  });
  return res.json();
}

export async function updateActivity(tripId, activityId, activity) {
  const res = await fetch(`${API_BASE}/${tripId}/${activityId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify(activity),
  });
  return res.json();
}

export async function deleteActivity(tripId, activityId) {
  await fetch(`${API_BASE}/${tripId}/${activityId}`, {
    method: 'DELETE',
    headers: getAuthHeader(),
  });
}
