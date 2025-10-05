import axios from 'axios';

export const rickAndMortyClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
});
