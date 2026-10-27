import type { LodgeSummary } from '@/types/lodge';

export type OwnerStatus = 'PENDING' | 'APPROVED' | 'SUSPENDED';
export type LodgeStatus = 'PENDING' | 'APPROVED' | 'SUSPENDED' | 'REJECTED';
export type RoomType = 'SELF_CONTAIN' | 'SINGLE_ROOM' | 'FLAT';

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ---- Owners ----

export interface AdminOwner {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  status: OwnerStatus;
  listings: number;
  activeListings: number;
}

export interface AdminOwnersResponse {
  success: boolean;
  data: AdminOwner[];
  pagination: Pagination;
}

export interface UpdateOwnerStatusResponse {
  success: boolean;
  data: {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    role: 'STUDENT' | 'LODGE_OWNER' | 'ADMIN';
    status: OwnerStatus;
  };
}

// ---- Overview ----

export interface AdminLodge extends LodgeSummary {
  ownerId: number;
  status: LodgeStatus;
}

export interface AdminOverview {
  metrics: {
    totalOwners: number;
    totalActiveOwners: number;
    totalLodges: number;
    totalApprovedLodges: number;
    pendingLodges: number;
  };
  pendingLodges: AdminLodge[];
}

export interface AdminOverviewResponse {
  success: boolean;
  data: AdminOverview;
}

// ---- Profile ----

export interface AdminProfile {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
}

export interface AdminProfileResponse {
  success: boolean;
  data: AdminProfile;
}

// ---- Lodge status ----

export interface UpdateLodgeStatusResponse {
  success: boolean;
  data: unknown;
}

// ---- Reviews ----

export interface AdminReview {
  id: number;
  rating: number;
  body: string | null;
  createdAt: string;
  lodge: { id: number; name: string; status: LodgeStatus } | null;
  student: { id: number; firstname: string; lastname: string } | null;
}

export interface AdminReviewPage {
  reviews: AdminReview[];
  page: number;
  hasMore: boolean;
}

export interface AdminReviewsResponse {
  success: boolean;
  data: AdminReviewPage;
}

export interface DeleteReviewResponse {
  success: boolean;
  message: string;
}

// ---- Amenities ----

export interface AdminAmenity {
  id: number;
  name: string;
  icon: string;
}

export interface AdminAmenitiesResponse {
  success: boolean;
  data: AdminAmenity[];
}

export interface AdminAmenityResponse {
  success: boolean;
  message?: string;
  data: AdminAmenity;
}

export interface CreateAmenityRequest {
  name: string;
  icon: string;
}

export interface UpdateAmenityRequest {
  name?: string;
  icon?: string;
}

export interface DeleteAmenityResponse {
  success: boolean;
  message: string;
}

export interface AdminLodgeListItem {
  id: number;
  name: string;
  description: string;
  roomType: RoomType;
  available_rooms: number; // raw column name, as on the other lodge lists
  roomCount: number;
  images: string[];
  rentPerYear: number;
  area: string;
  status: LodgeStatus;
  ratingAvg: number;
  ratingCount: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string | null;
  ownerId: number;
  createdAt: string;
  updatedAt: string;
  owner: {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
  } | null;
}

export interface AdminLodgesFilters {
  page: number;
  limit: number;
  status: LodgeStatus | '';
  roomType: RoomType | '';
  search: string;
}

export interface AdminLodgesResponse {
  success: boolean;
  data: AdminLodgeListItem[];
  pagination: Pagination;
}
