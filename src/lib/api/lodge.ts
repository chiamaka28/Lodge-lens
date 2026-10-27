import type { LodgeDetailResponse, LodgeListResponse, TopLodgesResponse } from '@/types/lodge';

export async function getLodges(): Promise<LodgeListResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch lodges');
  }

  const data: LodgeListResponse = await response.json();
  return data;
}

export async function getTopLodges(limit = 3): Promise<TopLodgesResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges/top?limit=${limit}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch top lodges');
  }

  const data: TopLodgesResponse = await response.json();
  return data;
}

export async function searchLodges(query: string): Promise<LodgeListResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges?q=${encodeURIComponent(query.trim())}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to search lodges');
  }

  const data: LodgeListResponse = await response.json();
  return data;
}

export async function getLodge(id: number): Promise<LodgeDetailResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges/${id}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch lodge');
  }

  const data: LodgeDetailResponse = await response.json();
  return data;
}
