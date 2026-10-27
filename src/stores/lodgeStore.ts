import { create } from 'zustand';
import type { LodgeDetail, LodgeListItem, SearchNotice, TopLodge } from '@/types/lodge';

interface LodgeState {
  lodges: LodgeListItem[];
  topLodges: TopLodge[];
  selectedLodge: LodgeDetail | null;
  searchQuery: string;
  searchResults: LodgeListItem[];
  searchNotice: SearchNotice;
  isSearching: boolean;
  setLodges: (lodges: LodgeListItem[]) => void;
  setTopLodges: (lodges: TopLodge[]) => void;
  setSelectedLodge: (lodge: LodgeDetail | null) => void;
  setSearchResults: (query: string, results: LodgeListItem[], notice: SearchNotice) => void;
  setIsSearching: (isSearching: boolean) => void;
  clearSearch: () => void;
}

export const useLodgeStore = create<LodgeState>()((set) => ({
  lodges: [],
  topLodges: [],
  selectedLodge: null,
  searchQuery: '',
  searchResults: [],
  searchNotice: null,
  isSearching: false,

  setLodges: (lodges) => set({ lodges }),

  setTopLodges: (topLodges) => set({ topLodges }),

  setSelectedLodge: (selectedLodge) => set({ selectedLodge }),

  setSearchResults: (searchQuery, searchResults, searchNotice) =>
    set({ searchQuery, searchResults, searchNotice }),

  setIsSearching: (isSearching) => set({ isSearching }),

  clearSearch: () =>
    set({
      searchQuery: '',
      searchResults: [],
      searchNotice: null,
    }),
}));
