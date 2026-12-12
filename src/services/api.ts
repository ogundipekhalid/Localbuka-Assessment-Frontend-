import axios from 'axios';
import { Restaurant } from '../types/restaurant';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:49325',
  timeout: 10000,
  paramsSerializer: { indexes: null },
});

export async function getRestaurants(params: object, signal: AbortSignal) {
  const { data } = await api.get<{ items: Restaurant[]; hasMore: boolean }>(
    '/api/restaurants', { params, signal });
  return data;
}
