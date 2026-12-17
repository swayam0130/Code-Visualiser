import axios from "axios";

const API = "http://localhost:5000/api/activity";

export const logActivity = async (activityData) => {
  const token = localStorage.getItem("token");

  return axios.post(`${API}/log`, activityData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getUserActivities = async () => {
  const token = localStorage.getItem("token");

  return axios.get(`${API}/user`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getActivityStats = async () => {
  const token = localStorage.getItem("token");

  return axios.get(`${API}/stats`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
