import axios from "axios";

const API = axios.create({
  baseURL: "https://messenger-8zhz.onrender.com/api",
  withCredentials: true,
});

export default API;