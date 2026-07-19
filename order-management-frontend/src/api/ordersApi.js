// src/api/ordersApi.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export async function fetchOrders({ status, page = 1, limit = 10, search }) {
  const params = { page, limit };
  if (status && status !== 'ALL') params.status = status;
  if (search) params.search = search;

  const response = await axios.get(`${API_BASE_URL}/api/orders`, { params });
  return response.data; // { data: [...], pagination: {...} }
}