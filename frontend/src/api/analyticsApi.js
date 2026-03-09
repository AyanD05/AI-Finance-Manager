import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getSummary = () => API.get("/analytics/summary");

export const getMonthly = () => API.get("/analytics/monthly");

export const getCategories = () => API.get("/analytics/categories");