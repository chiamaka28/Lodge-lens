import type {
  AmenitiesResponse,
  CreateLodgeRequest,
  CreateLodgeResponse,
  MyLodgesResponse,
  UpdateLodgeRequest,
  UpdateLodgeResponse,
  UpdateRoomsResponse,
} from '@/types/owner';

export async function getMyLodges(access: string | null): Promise<MyLodgesResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges/mine`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${access}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch your lodges');
  }

  const data: MyLodgesResponse = await response.json();
  return data;
}

export async function updateAvailableRooms(
  id: number,
  availableRooms: number,
  access: string | null,
): Promise<UpdateRoomsResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify({ availableRooms }),
  });

  if (!response.ok) {
    // Keep the server's message, e.g. "Available rooms cannot exceed total rooms".
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to update available rooms');
  }

  const data: UpdateRoomsResponse = await response.json();
  return data;
}

export async function getAmenities(): Promise<AmenitiesResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/amenities`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch amenities');
  }

  const data: AmenitiesResponse = await response.json();
  return data;
}

export async function createLodge(
  lodge: CreateLodgeRequest,
  access: string | null,
): Promise<CreateLodgeResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(lodge),
  });

  if (!response.ok) {
    // Keep the server's message, e.g. "contactPhone must be a valid phone number".
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to create lodge');
  }

  const data: CreateLodgeResponse = await response.json();
  return data;
}

export async function updateLodge(
  id: number,
  changes: UpdateLodgeRequest,
  access: string | null,
): Promise<UpdateLodgeResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(changes),
  });

  if (!response.ok) {
    // Keep the server's message, e.g. "You cannot update another owner's lodge".
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to update lodge');
  }

  const data: UpdateLodgeResponse = await response.json();
  return data;
}
