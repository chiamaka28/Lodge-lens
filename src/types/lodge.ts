export type RoomType = 'SELF_CONTAIN' | 'SINGLE_ROOM' | 'FLAT';

/** Used by the owner dashboard. Students only ever see APPROVED lodges. */
export type LodgeStatus = 'PENDING' | 'APPROVED' | 'SUSPENDED' | 'REJECTED';

export interface LodgeAmenity {
  id: number;
  name: string;
  icon: string;
}

export interface LodgeFacultyDistance {
  id: number;
  name: string;
  distanceM: number;
}

export interface LodgeReview {
  id: number;
  rating: number;
  body: string | null;
  authorName: string;
  createdAt: string;
}

/** A lodge as returned by the list and search endpoints. */
export interface LodgeSummary {
  id: number;
  name: string;
  description: string;
  roomType: RoomType;
  available_rooms: number; // the list endpoint returns the raw column name
  roomCount: number;
  images: string[];
  rentPerYear: number;
  area: string;
  latitude: number | null;
  longitude: number | null;
  distanceToCampusM: number | null;
  walkingDurationToCampusS: number | null;
  ratingAvg: number;
  ratingCount: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string | null;
  amenities: LodgeAmenity[];
  createdAt: string;
  updatedAt: string;
}

// ---- Search ----

export type MatchType = 'EXACT' | 'PARTIAL';

export type SearchNotice = 'NOT_UNDERSTOOD' | 'NO_EXACT_MATCHES' | 'APPROXIMATE_RESULTS' | null;

export interface LodgeMatch {
  type: MatchType;
  unmetRequirements: string[];
  score: number;
}

/** `match` is only present on search results. */
export interface LodgeListItem extends LodgeSummary {
  match?: LodgeMatch;
}

export interface LodgeListResponse {
  success: boolean;
  count: number;
  notice: SearchNotice;
  data: LodgeListItem[];
}

// ---- Single lodge ----

export interface LodgeDetail {
  id: number;
  name: string;
  description: string;
  roomType: RoomType;
  availableRooms: number; // the detail endpoint uses the camelCase name
  roomCount: number;
  images: string[];
  rentPerYear: number;
  area: string;
  latitude: number | null;
  longitude: number | null;
  distanceToCampusM: number | null;
  walkingDurationToCampusS: number | null;
  contactName: string;
  contactPhone: string;
  contactEmail: string | null;
  ratingAvg: number;
  ratingCount: number;
  amenities: LodgeAmenity[];
  faculties: LodgeFacultyDistance[]; // the 3 nearest
  recentReviews: LodgeReview[];
  createdAt: string;
  updatedAt: string;
}

export interface LodgeDetailResponse {
  success: boolean;
  data: LodgeDetail;
}

// ---- Top recommendations ----

export type RecommendationReason = 'TOP_RATED' | 'NEW';

export interface TopLodge extends LodgeSummary {
  recommendation: { reason: RecommendationReason };
}

export interface TopLodgesResponse {
  success: boolean;
  count: number;
  data: TopLodge[];
}
