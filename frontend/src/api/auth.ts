import axios from 'axios';
import { API_URL } from '../constants/api';

export const loginUser = (phone: string, password: string) =>
  axios.post(`${API_URL}/auth/local`, {
    identifier: phone,
    password,
  });

export const registerBuyer = async (name: string, phone: string, password: string) => {
  // Step 1 — register with only required fields
  const res = await axios.post(`${API_URL}/auth/local/register`, {
    username: phone,
    email: `${phone}@magsasaka.app`,
    password,
  });

  const { jwt, user } = res.data;

  // Step 2 — update user with custom fields using the jwt
  await axios.put(`${API_URL}/users/${user.id}`, {
    name,
  }, {
    headers: { Authorization: `Bearer ${jwt}` },
  });

  // Return same shape as before
  return {
    data: {
      jwt,
      user: { ...user, name },
    },
  };
};

export const registerFarmer = async (
  name: string,
  phone: string,
  password: string,
  farmName: string,
  farmLoc: string,
  produceFocus: string[],
) => {
  // Step 1 — register with only required fields
  const res = await axios.post(`${API_URL}/auth/local/register`, {
    username: phone,
    email: `${phone}@magsasaka.app`,
    password,
  });

  const { jwt, user } = res.data;

  // Step 2 — update user with custom fields using the jwt
  await axios.put(`${API_URL}/users/${user.id}`, {
    name,
    farmName,
    farmLoc,
    produceFocus,
  }, {
    headers: { Authorization: `Bearer ${jwt}` },
  });

  // Return same shape as before
  return {
    data: {
      jwt,
      user: { ...user, name, farmName, farmLoc, produceFocus },
    },
  };
};