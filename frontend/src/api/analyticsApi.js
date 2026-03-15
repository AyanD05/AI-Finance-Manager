import client from "./client";

export const getSummary = () => client.get("/analytics/summary");

export const getMonthly = () => client.get("/analytics/monthly");

export const getCategories = () => client.get("/analytics/categories");