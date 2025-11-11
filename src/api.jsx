import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/v1", // baseURL already includes v1
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;