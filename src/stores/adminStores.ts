import { create } from 'zustand';
import type {
  AdminAmenity,
  AdminLodgeListItem,
  AdminOverview,
  AdminOwner,
  AdminProfile,
  AdminReview,
  LodgeStatus,
  OwnerStatus,
  Pagination,
} from '@/types/admin';

interface AdminState {
  overview: AdminOverview | null;
  owners: AdminOwner[];
  ownersPagination: Pagination | null;
  profile: AdminProfile | null;
  reviews: AdminReview[];
  reviewsPage: number;
  reviewsHasMore: boolean;
  amenities: AdminAmenity[];
  lodges: AdminLodgeListItem[];
  lodgesPagination: Pagination | null;

  setOverview: (overview: AdminOverview) => void;
  removePendingLodge: (id: number) => void;

  setOwners: (owners: AdminOwner[], pagination: Pagination) => void;
  setOwnerStatus: (id: number, status: OwnerStatus) => void;

  setProfile: (profile: AdminProfile) => void;

  setReviews: (reviews: AdminReview[], page: number, hasMore: boolean) => void;
  removeReview: (id: number) => void;

  setAmenities: (amenities: AdminAmenity[]) => void;
  addAmenity: (amenity: AdminAmenity) => void;
  replaceAmenity: (amenity: AdminAmenity) => void;
  removeAmenity: (id: number) => void;

  setLodges: (lodges: AdminLodgeListItem[], pagination: Pagination) => void;
  setLodgeListStatus: (id: number, status: LodgeStatus) => void;

  reset: () => void;
}

const initial = {
  overview: null,
  owners: [],
  ownersPagination: null,
  profile: null,
  reviews: [],
  reviewsPage: 1,
  reviewsHasMore: false,
  amenities: [],
  lodges: [],
  lodgesPagination: null,
};

// No persist: admin data should always be fetched fresh.
export const useAdminStore = create<AdminState>()((set) => ({
  ...initial,

  setOverview: (overview) => set({ overview }),

  removePendingLodge: (id) =>
    set((state) =>
      state.overview
        ? {
            overview: {
              ...state.overview,
              pendingLodges: state.overview.pendingLodges.filter((l) => l.id !== id),
              metrics: {
                ...state.overview.metrics,
                pendingLodges: Math.max(0, state.overview.metrics.pendingLodges - 1),
              },
            },
          }
        : state,
    ),

  setOwners: (owners, ownersPagination) => set({ owners, ownersPagination }),

  setOwnerStatus: (id, status) =>
    set((state) => ({
      owners: state.owners.map((o) => (o.id === id ? { ...o, status } : o)),
    })),

  setProfile: (profile) => set({ profile }),

  setReviews: (reviews, reviewsPage, reviewsHasMore) =>
    set({ reviews, reviewsPage, reviewsHasMore }),

  removeReview: (id) => set((state) => ({ reviews: state.reviews.filter((r) => r.id !== id) })),

  setAmenities: (amenities) => set({ amenities }),

  addAmenity: (amenity) =>
    set((state) => ({
      amenities: [...state.amenities, amenity].sort((a, b) => a.name.localeCompare(b.name)),
    })),

  replaceAmenity: (amenity) =>
    set((state) => ({
      amenities: state.amenities
        .map((a) => (a.id === amenity.id ? amenity : a))
        .sort((a, b) => a.name.localeCompare(b.name)),
    })),

  removeAmenity: (id) =>
    set((state) => ({ amenities: state.amenities.filter((a) => a.id !== id) })),

  setLodges: (lodges, lodgesPagination) => set({ lodges, lodgesPagination }),

  setLodgeListStatus: (id, status) =>
    set((state) => ({
      lodges: state.lodges.map((l) => (l.id === id ? { ...l, status } : l)),
    })),

  reset: () => set(initial),
}));
