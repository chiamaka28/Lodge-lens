import type { LodgeAmenity, LodgeStatus, RoomType } from '@/types/lodge';

/** A lodge as returned by GET /api/lodges/mine. */
export interface OwnerLodge {
  id: number;
  name: string;
  area: string;
  roomType: RoomType;
  rentPerYear: number;
  available_rooms: number;
  roomCount: number;
  status: LodgeStatus;
  ratingAvg: number;
  ratingCount: number;
  images: string[];
  amenities?: LodgeAmenity[];
  createdAt: string;
  updatedAt: string;
}

export interface MyLodgesResponse {
  success: boolean;
  count?: number;
  data: OwnerLodge[];
}

export interface UpdateRoomsResponse {
  success: boolean;
  message: string;
}

// ---- Amenities ----

export interface AmenitiesResponse {
  success: boolean;
  count: number;
  data: LodgeAmenity[];
}

// ---- Creating and editing a lodge ----

export interface CreateLodgeRequest {
  name: string;
  description: string;
  roomType: RoomType;
  roomCount: number;
  availableRooms: number;
  rentPerYear: number;
  area: string;
  amenityIds: number[];
  images: string[]; // Cloudinary URLs
  latitude: number;
  longitude: number;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
}

export interface CreateLodgeResponse {
  success: boolean;
  message: string;
  data: { id: number; name: string; status: LodgeStatus };
}

/** Only the fields that changed are sent. */
export type UpdateLodgeRequest = Partial<CreateLodgeRequest>;

export interface UpdateLodgeResponse {
  success: boolean;
  message: string;
  data: { id: number; name: string; status: LodgeStatus };
}

// ---- Photo uploads ----

export interface UploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  signature: string;
}

export interface UploadSignatureResponse {
  success: boolean;
  data: UploadSignature;
}
