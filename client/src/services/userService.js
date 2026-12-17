import axios from "axios";

const API = "http://localhost:5000/api/user";

export const getUserProfile = async () => {
  const token = localStorage.getItem("token");

  return axios.get(`${API}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const updateUserProfile = async (data) => {
  const token = localStorage.getItem("token");

  return axios.put(`${API}/profile`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getLeaderboard = async () => {
  const token = localStorage.getItem("token");

  return axios.get(`${API}/leaderboard`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

