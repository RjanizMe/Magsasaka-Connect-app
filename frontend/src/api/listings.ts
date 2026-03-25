import axios from 'axios';
import { API_URL } from '../constants/api';

export const fetchAllListings = (token?: string) =>
  axios.get(`${API_URL}/listings?populate=*&sort=createdAt:desc`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

export const fetchMyListings = (token: string) =>
  axios.get(
    `${API_URL}/listings?populate=*&sort=createdAt:desc&filters[farmer][id][$eq]=me`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

// ✅ wrapped in { data: ... }
export const createListing = (payload: object, token: string) =>
  axios.post(`${API_URL}/listings`, { data: payload }, {
    headers: { Authorization: `Bearer ${token}` },
  });

// ✅ wrapped in { data: ... }
export const updateListing = (id: string, payload: object, token: string) =>
  axios.put(`${API_URL}/listings/${id}`, { data: payload }, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteListing = (id: string, token: string) =>
  axios.delete(`${API_URL}/listings/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });