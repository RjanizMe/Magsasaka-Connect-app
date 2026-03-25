import axios from 'axios';
import { API_URL } from '../constants/api';

export const createOrder = (data: object, token: string) =>
  axios.post(`${API_URL}/orders`, { data }, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const fetchMyOrdersAsBuyer = (token: string) =>
  axios.get(`${API_URL}/orders?filters[buyer][id][$eq]=me&populate=*&sort=createdAt:desc`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const fetchMyOrdersAsFarmer = (token: string) =>
  axios.get(`${API_URL}/orders?filters[listing][farmer][id][$eq]=me&populate=*&sort=createdAt:desc`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateOrderStatus = (id: string, status: string, token: string) =>
  axios.put(`${API_URL}/orders/${id}`, { data: { status } }, {
    headers: { Authorization: `Bearer ${token}` },
  });