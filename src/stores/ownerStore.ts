import { create } from 'zustand';
import type { OwnerLodge } from '@/types/owner';

interface OwnerState {
  myLodges: OwnerLodge[];
  setMyLodges: (lodges: OwnerLodge[]) => void;
  setAvailableRooms: (id: number, availableRooms: number) => void;
}

export const useOwnerStore = create<OwnerState>()((set) => ({
  myLodges: [],

  setMyLodges: (myLodges) => set({ myLodges }),

  setAvailableRooms: (id, availableRooms) =>
    set((state) => ({
      myLodges: state.myLodges.map((lodge) =>
        lodge.id === id ? { ...lodge, available_rooms: availableRooms } : lodge,
      ),
    })),
}));
