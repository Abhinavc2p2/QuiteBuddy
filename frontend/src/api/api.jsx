import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/smoke", // backend URL
});

// Add token to headers for protected routes
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token"); // token stored after login
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Log a smoke
export const logSmoke = async (count = 1) => {
  const { data } = await API.post("/", { count });
  return data;
};

// Get all smoke logs
export const getAllSmokeLogs = async () => {
  const { data } = await API.get("/");
  return data;
};

// Get health analysis
export const getHealthAnalysis = async () => {
  const { data } = await API.get("/analysis");
  console.log("API response:", data); // debug
  return data; // must return the actual data object
};
