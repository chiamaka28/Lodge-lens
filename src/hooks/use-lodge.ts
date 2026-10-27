import { useMutation, useQuery } from '@tanstack/react-query';
import { getLodge, getLodges, getTopLodges, searchLodges } from '@/lib/api/lodge';
import { useLodgeStore } from '@/stores/lodgeStore';
import type { LodgeDetailResponse, LodgeListResponse, TopLodgesResponse } from '@/types/lodge';

export function useLodges() {
  const setLodges = useLodgeStore((state) => state.setLodges);

  return useQuery<LodgeListResponse, Error>({
    queryKey: ['lodges'],
    queryFn: async () => {
      const response = await getLodges();
      setLodges(response.data);
      return response;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useTopLodges(limit = 3) {
  const setTopLodges = useLodgeStore((state) => state.setTopLodges);

  return useQuery<TopLodgesResponse, Error>({
    queryKey: ['lodges', 'top', limit],
    queryFn: async () => {
      const response = await getTopLodges(limit);
      setTopLodges(response.data);
      return response;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useLodge(id: number | undefined) {
  const setSelectedLodge = useLodgeStore((state) => state.setSelectedLodge);

  return useQuery<LodgeDetailResponse, Error>({
    queryKey: ['lodge', id],
    queryFn: async () => {
      const response = await getLodge(id as number);
      setSelectedLodge(response.data);
      return response;
    },
    enabled: id !== undefined && Number.isInteger(id) && id > 0,
  });
}

export function useSearchLodges() {
  const setSearchResults = useLodgeStore((state) => state.setSearchResults);
  const setIsSearching = useLodgeStore((state) => state.setIsSearching);

  return useMutation<LodgeListResponse, Error, string>({
    mutationFn: (query) => searchLodges(query),
    onMutate: () => {
      setIsSearching(true);
    },
    onSuccess: (response, query) => {
      setSearchResults(query.trim(), response.data, response.notice);
    },
    onError: (error) => {
      console.error('Search failed:', error.message);
    },
    onSettled: () => {
      setIsSearching(false);
    },
  });
}
