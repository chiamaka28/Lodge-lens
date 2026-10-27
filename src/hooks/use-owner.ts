import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createLodge,
  getAmenities,
  getMyLodges,
  updateAvailableRooms,
  updateLodge,
} from '@/lib/api/owner';
import { uploadImages } from '@/lib/uploadImages';
import { useAuthStore } from '@/stores/authStore';
import { useOwnerStore } from '@/stores/ownerStore';
import type {
  AmenitiesResponse,
  CreateLodgeRequest,
  CreateLodgeResponse,
  MyLodgesResponse,
  UpdateLodgeRequest,
  UpdateLodgeResponse,
  UpdateRoomsResponse,
} from '@/types/owner';

export function useMyLodges() {
  const access = useAuthStore((state) => state.access);
  const setMyLodges = useOwnerStore((state) => state.setMyLodges);

  return useQuery<MyLodgesResponse, Error>({
    queryKey: ['owner', 'lodges'],
    queryFn: async () => {
      const response = await getMyLodges(access);
      setMyLodges(response.data);
      return response;
    },
    enabled: !!access,
  });
}

interface UpdateRoomsVariables {
  id: number;
  availableRooms: number;
}

/** Saves the new room count straight away, and puts the old one back if it fails. */
export function useUpdateAvailableRooms() {
  const access = useAuthStore((state) => state.access);
  const setAvailableRooms = useOwnerStore((state) => state.setAvailableRooms);
  const queryClient = useQueryClient();

  return useMutation<
    UpdateRoomsResponse,
    Error,
    UpdateRoomsVariables,
    { previous: number | undefined }
  >({
    mutationFn: ({ id, availableRooms }) => updateAvailableRooms(id, availableRooms, access),
    onMutate: ({ id, availableRooms }) => {
      const previous = useOwnerStore
        .getState()
        .myLodges.find((lodge) => lodge.id === id)?.available_rooms;

      setAvailableRooms(id, availableRooms);

      return { previous };
    },
    onError: (_error, { id }, context) => {
      if (context?.previous !== undefined) {
        setAvailableRooms(id, context.previous);
      }
    },
    onSuccess: () => {
      // Students see availability on the public lists too.
      queryClient.invalidateQueries({ queryKey: ['lodges'] });
    },
  });
}

/** The amenity list changes rarely, so keep it for an hour. */
export function useAmenities() {
  return useQuery<AmenitiesResponse, Error>({
    queryKey: ['amenities'],
    queryFn: getAmenities,
    staleTime: 1000 * 60 * 60,
  });
}

interface CreateLodgeVariables {
  lodge: Omit<CreateLodgeRequest, 'images'>;
  files: File[];
}

/** Uploads the photos to Cloudinary, then creates the lodge with their URLs. */
export function useCreateLodge() {
  const access = useAuthStore((state) => state.access);
  const queryClient = useQueryClient();

  return useMutation<CreateLodgeResponse, Error, CreateLodgeVariables>({
    mutationFn: async ({ lodge, files }) => {
      const images = await uploadImages(files, access);
      return createLodge({ ...lodge, images }, access);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['owner', 'lodges'] });
    },
  });
}

interface UpdateLodgeVariables {
  id: number;
  /** Only the fields that changed. */
  changes: Omit<UpdateLodgeRequest, 'images'>;
  /** Pass only when the photos changed: the ones to keep and any new files to add. */
  photos?: { keep: string[]; add: File[] };
}

/** Uploads any new photos, then sends only the changed fields. */
export function useUpdateLodge() {
  const access = useAuthStore((state) => state.access);
  const queryClient = useQueryClient();

  return useMutation<UpdateLodgeResponse, Error, UpdateLodgeVariables>({
    mutationFn: async ({ id, changes, photos }) => {
      const body: UpdateLodgeRequest = { ...changes };

      if (photos) {
        const uploaded = photos.add.length > 0 ? await uploadImages(photos.add, access) : [];

        body.images = [...photos.keep, ...uploaded];
      }

      return updateLodge(id, body, access);
    },
    onSuccess: (_response, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['owner', 'lodges'] });
      queryClient.invalidateQueries({ queryKey: ['lodge', id] });
      // The public lists show the lodge too.
      queryClient.invalidateQueries({ queryKey: ['lodges'] });
    },
  });
}
