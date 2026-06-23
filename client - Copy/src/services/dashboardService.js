import axios from "axios";

const API_URL =
"http://localhost:5000/api/dashboard";

export const getDashboardStats = () => {
  return axios.get(`${API_URL}/stats`);
};