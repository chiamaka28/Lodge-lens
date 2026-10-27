import { Building2, MapPin, SearchX } from 'lucide-react';
import { Card } from './ui/card';
import Container from './ui/container';
import { Link } from '@tanstack/react-router';
import { useLodges } from '@/hooks/use-lodge';
import { useLodgeStore } from '@/stores/lodgeStore';
import type { LodgeListItem, LodgeMatch, SearchNotice } from '@/types/lodge';

const FALLBACK_IMAGE = '/lodge-2.jpg';
const MAX_TAGS = 3;

function getWalkText(lodge: LodgeListItem): string | null {
  if (lodge.walkingDurationToCampusS === null) {
    return null;
  }

  const minutes = Math.max(1, Math.round(lodge.walkingDurationToCampusS / 60));

  return `${minutes} min walk to school`;
}

/** The results arrive already ranked, so the position is the rank. */
function getRankBadge(
  rank: number,
  match?: LodgeMatch,
): { text: string; className: string } | null {
  if (!match) return null;

  if (match.type === 'PARTIAL') {
    return { text: `#${rank} · Near match`, className: 'bg-amber-500 text-white' };
  }

  if (rank === 1) {
    return { text: '★ Best match', className: 'bg-yellow text-black' };
  }

  return { text: `#${rank}`, className: 'bg-black/70 text-white' };
}

function getEmptyState(hasSearch: boolean, notice: SearchNotice) {
  if (hasSearch && notice === 'NOT_UNDERSTOOD') {
    return {
      title: 'We couldn’t understand that search',
      message:
        'Try describing the room type, your budget or what you need, for example “self contain with wifi under 300k”.',
    };
  }

  if (hasSearch) {
    return {
      title: 'No lodges found',
      message: 'Nothing matches that search right now. Try a different budget, area or room type.',
    };
  }

  return {
    title: 'No lodges available yet',
    message: 'New lodges are added regularly. Check back soon.',
  };
}

function LodgeCardSkeleton() {
  return (
    <div className="my-2 w-full animate-pulse overflow-hidden rounded-2xl bg-white shadow-md md:max-w-105">
      <div className="h-56 bg-black/10" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-2/3 rounded bg-black/10" />
        <div className="h-3 w-1/2 rounded bg-black/10" />
        <div className="flex gap-2 pb-2 pt-1">
          <div className="h-5 w-20 rounded-full bg-black/10" />
          <div className="h-5 w-16 rounded-full bg-black/10" />
          <div className="h-5 w-24 rounded-full bg-black/10" />
        </div>
        <div className="flex justify-between border-t border-black/10 pt-4">
          <div className="h-3 w-12 rounded bg-black/10" />
          <div className="h-3 w-14 rounded bg-black/10" />
        </div>
      </div>
    </div>
  );
}

export default function Lodges() {
  const { isPending, isError, refetch } = useLodges();

  const lodges = useLodgeStore((state) => state.lodges);
  const searchQuery = useLodgeStore((state) => state.searchQuery);
  const searchResults = useLodgeStore((state) => state.searchResults);
  const searchNotice = useLodgeStore((state) => state.searchNotice);
  const isSearching = useLodgeStore((state) => state.isSearching);

  const hasSearch = searchQuery !== '';
  const items = hasSearch ? searchResults : lodges;
  const areaCount = new Set(items.map((lodge) => lodge.area)).size;

  const isFirstLoad = isPending && lodges.length === 0 && !hasSearch;
  const showSkeleton = isSearching || isFirstLoad;
  const showError = isError && lodges.length === 0 && !hasSearch && !isSearching;
  const showEmpty = !showSkeleton && !showError && items.length === 0;
  const showCards = !showSkeleton && items.length > 0;

  const emptyState = getEmptyState(hasSearch, searchNotice);
  const EmptyIcon = hasSearch ? SearchX : Building2;

  return (
    <section className="bg-off-white" aria-busy={showSkeleton}>
      <Container className="py-16">
        <h4 className="text-xl md:text-2xl font-bold text-black mb-2">
          {isSearching ? 'Searching…' : hasSearch ? 'Search results' : 'All lodges'}
        </h4>
        <p className="text-sm  text-gray-300">
          {isSearching
            ? 'Understanding your request and ranking the best matches. This can take a few seconds.'
            : hasSearch
              ? `${items.length} ${items.length === 1 ? 'lodge' : 'lodges'} · ranked for “${searchQuery}”`
              : `${items.length} ${items.length === 1 ? 'lodge' : 'lodges'} across ${areaCount} ${areaCount === 1 ? 'area' : 'areas'} · search above to rank by your needs`}
        </p>

        {showSkeleton && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 place-items-center py-9">
            {Array.from({ length: 6 }).map((_, index) => (
              <LodgeCardSkeleton key={index} />
            ))}
          </div>
        )}

        {showError && (
          <div className="py-12 text-center">
            <p className="text-sm text-gray-300 mb-3">
              We couldn’t load the lodges. Please try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="text-sm font-medium text-primary underline underline-offset-4 hover:no-underline"
            >
              Retry
            </button>
          </div>
        )}

        {showEmpty && (
          <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-4">
              <EmptyIcon className="h-8 w-8 text-primary" />
            </div>
            <h5 className="text-lg font-bold text-black">{emptyState.title}</h5>
            <p className="mt-2 text-sm text-gray-300">{emptyState.message}</p>
          </div>
        )}

        {showCards && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5  place-items-center  py-9">
            {items.map((lodge, index) => {
              const walkText = getWalkText(lodge);
              const tags = lodge.amenities.map((amenity) => amenity.name);
              const hiddenTags = tags.length - MAX_TAGS;
              const unmet = lodge.match?.type === 'PARTIAL' ? lodge.match.unmetRequirements : [];
              const rankBadge = hasSearch ? getRankBadge(index + 1, lodge.match) : null;

              return (
                <Card
                  key={lodge.id}
                  className="relative rounded-2xl border-transparent overflow-hidden p-0 gap-0 bg-white ring-0 shadow-md w-full md:max-w-105 my-2 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={lodge.images[0] ?? FALLBACK_IMAGE}
                      alt={lodge.name}
                      className="w-full h-56 object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                    {rankBadge && (
                      <span
                        className={`absolute top-3 left-3 rounded-full px-3 py-1.5 text-xs font-semibold shadow ${rankBadge.className}`}
                      >
                        {rankBadge.text}
                      </span>
                    )}
                    <span className="absolute bottom-3 left-3 bg-secondary text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      ₦{lodge.rentPerYear.toLocaleString('en-NG')}/yr
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold text-black">{lodge.name}</h3>
                    </div>
                    <p className="text-xs text-primary flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4 " />
                      {lodge.area}
                      {walkText && ` · ${walkText}`}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3 pb-5">
                      {tags.slice(0, MAX_TAGS).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-full border-[1.5px] border-gray bg-off-white whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                      {hiddenTags > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full border-[1.5px] border-gray bg-off-white whitespace-nowrap">
                          +{hiddenTags} more
                        </span>
                      )}
                    </div>

                    {unmet.length > 0 && (
                      <p className="mb-4 rounded-md bg-amber-50 px-2.5 py-1.5 text-xs text-amber-800">
                        Doesn’t meet: {unmet.join(' · ')}
                      </p>
                    )}

                    <div
                      className="flex items-center justify-between pt-4 border-t-2 border-[#1e6b3e]"
                      style={{ borderTop: '1px solid #e8e2d9' }}
                    >
                      <span className="text-xs font-semibold text-primary">
                        {lodge.available_rooms} left
                      </span>
                      <Link to="/lodges/$lodgeId" params={{ lodgeId: String(lodge.id) }}>
                        <span className="text-xs font-semibold text-primary">View →</span>
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
