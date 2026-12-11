
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getTransactions = async () => {
  const response = await API.get("/transactions");
  return response.data;
};

export const addTransaction = async (transaction) => {
  const response = await API.post("/transactions", transaction);
  return response.data;
};

export const deleteTransaction = async (id) => {
  const response = await API.delete(`/transactions/${id}`);
  return response.data;
};
