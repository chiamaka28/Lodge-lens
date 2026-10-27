import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createAmenity,
  deleteAmenity,
  deleteReview,
  getAdminAmenities,
  getAdminLodges,
  getAdminOverview,
  getAdminOwners,
  getAdminProfile,
  getAdminReviews,
  updateAmenity,
  updateLodgeStatus,
  updateOwnerStatus,
} from '@/lib/api/admin';
import { useAdminStore } from '@/stores/adminStores';
import { useAuthStore } from '@/stores/authStore';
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

// ---- Overview ----

export function useAdminOverview() {
  const access = useAuthStore((state) => state.access);
  const setOverview = useAdminStore((state) => state.setOverview);

  return useQuery<AdminOverviewResponse, Error>({
    queryKey: ['admin', 'overview'],
    queryFn: async () => {
      const response = await getAdminOverview(access);
      setOverview(response.data);
      return response;
    },
    enabled: !!access,
    staleTime: 1000 * 60,
  });
}

// ---- Owners ----

export function useAdminOwners(page: number, limit = 10) {
  const access = useAuthStore((state) => state.access);
  const setOwners = useAdminStore((state) => state.setOwners);

  return useQuery<AdminOwnersResponse, Error>({
    queryKey: ['admin', 'owners', page, limit],
    queryFn: async () => {
      const response = await getAdminOwners(page, limit, access);
      setOwners(response.data, response.pagination);
      return response;
    },
    enabled: !!access,
    placeholderData: keepPreviousData,
  });
}

interface UpdateOwnerStatusVariables {
  ownerId: number;
  status: OwnerStatus;
}

export function useUpdateOwnerStatus() {
  const access = useAuthStore((state) => state.access);
  const setOwnerStatus = useAdminStore((state) => state.setOwnerStatus);
  const queryClient = useQueryClient();

  return useMutation<UpdateOwnerStatusResponse, Error, UpdateOwnerStatusVariables>({
    mutationFn: ({ ownerId, status }) => updateOwnerStatus(ownerId, status, access),
    onSuccess: (response, { ownerId }) => {
      setOwnerStatus(ownerId, response.data.status);
      queryClient.invalidateQueries({ queryKey: ['admin', 'owners'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
    },
  });
}

// ---- Profile ----

export function useAdminProfile() {
  const access = useAuthStore((state) => state.access);
  const setProfile = useAdminStore((state) => state.setProfile);

  return useQuery<AdminProfileResponse, Error>({
    queryKey: ['admin', 'profile'],
    queryFn: async () => {
      const response = await getAdminProfile(access);
      setProfile(response.data);
      return response;
    },
    enabled: !!access,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAdminLodges(filters: AdminLodgesFilters) {
  const access = useAuthStore((state) => state.access);
  const setLodges = useAdminStore((state) => state.setLodges);

  return useQuery<AdminLodgesResponse, Error>({
    queryKey: ['admin', 'lodges', filters],
    queryFn: async () => {
      const response = await getAdminLodges(filters, access);
      setLodges(response.data, response.pagination);
      return response;
    },
    enabled: !!access,
    placeholderData: keepPreviousData,
  });
}

// ---- Lodge status ----

interface UpdateLodgeStatusVariables {
  lodgeId: number;
  status: LodgeStatus;
}

export function useUpdateLodgeStatus() {
  const access = useAuthStore((state) => state.access);
  const removePendingLodge = useAdminStore((state) => state.removePendingLodge);
  const setLodgeListStatus = useAdminStore((state) => state.setLodgeListStatus);
  const queryClient = useQueryClient();

  return useMutation<UpdateLodgeStatusResponse, Error, UpdateLodgeStatusVariables>({
    mutationFn: ({ lodgeId, status }) => updateLodgeStatus(lodgeId, status, access),
    onSuccess: (_response, { lodgeId, status }) => {
      removePendingLodge(lodgeId);
      setLodgeListStatus(lodgeId, status);
      queryClient.invalidateQueries({ queryKey: ['admin'] }); // overview and lodge list
      queryClient.invalidateQueries({ queryKey: ['lodges'] }); // student-facing lists
    },
  });
}

// ---- Reviews ----

export function useAdminReviews(page: number) {
  const access = useAuthStore((state) => state.access);
  const setReviews = useAdminStore((state) => state.setReviews);

  return useQuery<AdminReviewsResponse, Error>({
    queryKey: ['admin', 'reviews', page],
    queryFn: async () => {
      const response = await getAdminReviews(page, access);
      setReviews(response.data.reviews, response.data.page, response.data.hasMore);
      return response;
    },
    enabled: !!access,
    placeholderData: keepPreviousData,
  });
}

interface DeleteReviewVariables {
  lodgeId: number;
  reviewId: number;
}

export function useDeleteReview() {
  const access = useAuthStore((state) => state.access);
  const removeReview = useAdminStore((state) => state.removeReview);
  const queryClient = useQueryClient();

  return useMutation<DeleteReviewResponse, Error, DeleteReviewVariables>({
    mutationFn: ({ lodgeId, reviewId }) => deleteReview(lodgeId, reviewId, access),
    onSuccess: (_response, { reviewId }) => {
      removeReview(reviewId);
      queryClient.invalidateQueries({ queryKey: ['admin', 'reviews'] });
      // Removing a review changes the lodge's rating on student-facing pages.
      queryClient.invalidateQueries({ queryKey: ['lodges'] });
      queryClient.invalidateQueries({ queryKey: ['lodge'] });
    },
  });
}

// ---- Amenities ----

export function useAdminAmenities() {
  const setAmenities = useAdminStore((state) => state.setAmenities);

  return useQuery<AdminAmenitiesResponse, Error>({
    queryKey: ['admin', 'amenities'],
    queryFn: async () => {
      const response = await getAdminAmenities();
      setAmenities(response.data);
      return response;
    },
  });
}

export function useCreateAmenity() {
  const access = useAuthStore((state) => state.access);
  const addAmenity = useAdminStore((state) => state.addAmenity);
  const queryClient = useQueryClient();

  return useMutation<AdminAmenityResponse, Error, CreateAmenityRequest>({
    mutationFn: (amenity) => createAmenity(amenity, access),
    onSuccess: (response) => {
      addAmenity(response.data);
      queryClient.invalidateQueries({ queryKey: ['admin', 'amenities'] });
      queryClient.invalidateQueries({ queryKey: ['amenities'] }); // the Add Lodge form
    },
  });
}

interface UpdateAmenityVariables {
  amenityId: number;
  amenity: UpdateAmenityRequest;
}

export function useUpdateAmenity() {
  const access = useAuthStore((state) => state.access);
  const replaceAmenity = useAdminStore((state) => state.replaceAmenity);
  const queryClient = useQueryClient();

  return useMutation<AdminAmenityResponse, Error, UpdateAmenityVariables>({
    mutationFn: ({ amenityId, amenity }) => updateAmenity(amenityId, amenity, access),
    onSuccess: (response) => {
      replaceAmenity(response.data);
      queryClient.invalidateQueries({ queryKey: ['admin', 'amenities'] });
      queryClient.invalidateQueries({ queryKey: ['amenities'] });
      queryClient.invalidateQueries({ queryKey: ['lodges'] });
    },
  });
}

export function useDeleteAmenity() {
  const access = useAuthStore((state) => state.access);
  const removeAmenity = useAdminStore((state) => state.removeAmenity);
  const queryClient = useQueryClient();

  return useMutation<DeleteAmenityResponse, Error, number>({
    mutationFn: (amenityId) => deleteAmenity(amenityId, access),
    onSuccess: (_response, amenityId) => {
      removeAmenity(amenityId);
      queryClient.invalidateQueries({ queryKey: ['admin', 'amenities'] });
      queryClient.invalidateQueries({ queryKey: ['amenities'] });
    },
  });
}
