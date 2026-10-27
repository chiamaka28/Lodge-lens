import type {
  AdminAmenitiesResponse,
  AdminAmenityResponse,
  AdminLodgesFilters,
  AdminLodgesResponse,
  AdminOverviewResponse,
  AdminOwnersResponse,
  AdminProfileResponse,
  AdminReviewsResponse,
  CreateAmenityRequest,
  DeleteAmenityResponse,
  DeleteReviewResponse,
  LodgeStatus,
  OwnerStatus,
  UpdateAmenityRequest,
  UpdateLodgeStatusResponse,
  UpdateOwnerStatusResponse,
} from '@/types/admin';

const backendUrl = import.meta.env.VITE_BACKEND_URL;

// ---- Overview ----

export async function getAdminOverview(access: string | null): Promise<AdminOverviewResponse> {
  const response = await fetch(`${backendUrl}/api/admin/overview`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to fetch the overview');
  }

  const data: AdminOverviewResponse = await response.json();
  return data;
}

// ---- Owners ----

export async function getAdminOwners(
  page: number,
  limit: number,
  access: string | null,
): Promise<AdminOwnersResponse> {
  const response = await fetch(`${backendUrl}/api/admin/owners?page=${page}&limit=${limit}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to fetch owners');
  }

  const data: AdminOwnersResponse = await response.json();
  return data;
}

export async function updateOwnerStatus(
  ownerId: number,
  status: OwnerStatus,
  access: string | null,
): Promise<UpdateOwnerStatusResponse> {
  const response = await fetch(`${backendUrl}/api/admin/owners/${ownerId}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to update owner status');
  }

  const data: UpdateOwnerStatusResponse = await response.json();
  return data;
}

// ---- Profile ----

export async function getAdminProfile(access: string | null): Promise<AdminProfileResponse> {
  const response = await fetch(`${backendUrl}/api/admin/profile`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to fetch your profile');
  }

  const data: AdminProfileResponse = await response.json();
  return data;
}

// ---- Lodge status ----

export async function updateLodgeStatus(
  lodgeId: number,
  status: LodgeStatus,
  access: string | null,
): Promise<UpdateLodgeStatusResponse> {
  const response = await fetch(`${backendUrl}/api/lodges/${lodgeId}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to update lodge status');
  }

  const data: UpdateLodgeStatusResponse = await response.json();
  return data;
}

// ---- Reviews ----

export async function getAdminReviews(
  page: number,
  access: string | null,
): Promise<AdminReviewsResponse> {
  const response = await fetch(`${backendUrl}/api/reviews?page=${page}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to fetch reviews');
  }

  const data: AdminReviewsResponse = await response.json();
  return data;
}

export async function deleteReview(
  lodgeId: number,
  reviewId: number,
  access: string | null,
): Promise<DeleteReviewResponse> {
  const response = await fetch(`${backendUrl}/api/lodges/${lodgeId}/${reviewId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to remove the review');
  }

  const data: DeleteReviewResponse = await response.json();
  return data;
}

// ---- Amenities ----

export async function getAdminAmenities(): Promise<AdminAmenitiesResponse> {
  const response = await fetch(`${backendUrl}/api/amenities`, { method: 'GET' });

  if (!response.ok) {
    throw new Error('Failed to fetch amenities');
  }

  const data: AdminAmenitiesResponse = await response.json();
  return data;
}

export async function createAmenity(
  amenity: CreateAmenityRequest,
  access: string | null,
): Promise<AdminAmenityResponse> {
  const response = await fetch(`${backendUrl}/api/amenities`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(amenity),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to create the amenity');
  }

  const data: AdminAmenityResponse = await response.json();
  return data;
}

export async function updateAmenity(
  amenityId: number,
  amenity: UpdateAmenityRequest,
  access: string | null,
): Promise<AdminAmenityResponse> {
  const response = await fetch(`${backendUrl}/api/amenities/${amenityId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(amenity),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to update the amenity');
  }

  const data: AdminAmenityResponse = await response.json();
  return data;
}

export async function deleteAmenity(
  amenityId: number,
  access: string | null,
): Promise<DeleteAmenityResponse> {
  const response = await fetch(`${backendUrl}/api/amenities/${amenityId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!response.ok) {
    // Keeps the server's message, e.g. "This amenity is assigned to one or more lodges..."
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to delete the amenity');
  }

  const data: DeleteAmenityResponse = await response.json();
  return data;
}

export async function getAdminLodges(
  filters: AdminLodgesFilters,
  access: string | null,
): Promise<AdminLodgesResponse> {
  // Only send filters that have a value.
  const params = new URLSearchParams({
    page: String(filters.page),
    limit: String(filters.limit),
  });
  if (filters.status) params.set('status', filters.status);
  if (filters.roomType) params.set('roomType', filters.roomType);
  if (filters.search.trim()) params.set('search', filters.search.trim());

  const response = await fetch(`${backendUrl}/api/admin/lodges?${params.toString()}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to fetch lodges');
  }

  const data: AdminLodgesResponse = await response.json();
  return data;
}
