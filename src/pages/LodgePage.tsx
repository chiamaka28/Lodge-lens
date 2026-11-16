import Footer from '@/components/home/Footer';
import Navbar from '@/components/home/Navbar';
import { Button } from '@/components/ui/button';
import Container from '@/components/ui/container';
import Lodges from '@/components/lodges';
import { useRef, useState } from 'react';
import type { SubmitEvent } from 'react';
import { toast } from 'sonner';
import { useSearchLodges } from '@/hooks/use-lodge';
import { useLodgeStore } from '@/stores/lodgeStore';
import type { SearchNotice } from '@/types/lodge';

const SUGGESTIONS = [
  'Self-con under 350k, must have water, meter, security',
  'Flat with generator, CCTV, parking under 600k',
  'Self-con must have Wi-Fi, generator, CCTV',
  'Flat with solar and parking',
  'Self-con must have solar and Wi-Fi',
  'Single room under 160k, must have water, close to campus',
  'Single room under 160k, cheapest',
  'Must have private transformer, under 300k',
  'Self-con must have Wi-Fi, generator, under 250k',
];

const NOTICE_MESSAGES: Record<Exclude<SearchNotice, null>, string> = {
  NO_EXACT_MATCHES: 'No lodge matches everything you asked for. Showing the closest options.',
  APPROXIMATE_RESULTS: 'Showing approximate results for your search.',
  NOT_UNDERSTOOD:
    'We couldn’t understand that search. Try something like “self contain with wifi under 300k”.',
};

function getBannerMessage(query: string, notice: SearchNotice, count: number): string | null {
  if (!query) return null;
  if (notice) return NOTICE_MESSAGES[notice];
  if (count === 0) return 'No lodges match your search.';

  return `Showing results for “${query}”`;
}

export default function LodgePage() {
  const inputRef = useRef<HTMLInputElement>(null);

  const searchQuery = useLodgeStore((state) => state.searchQuery);
  const searchResults = useLodgeStore((state) => state.searchResults);
  const searchNotice = useLodgeStore((state) => state.searchNotice);
  const clearSearch = useLodgeStore((state) => state.clearSearch);

  const { mutate: search, isPending } = useSearchLodges();

  // Start from the active search, so the box isn't blank when the user
  // comes back from a lodge details page.
  const [query, setQuery] = useState(searchQuery);

  const handleSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    inputRef.current?.focus();
  };

  // Runs on Enter and on the Search button.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const term = query.trim();

    if (!term) {
      clearSearch();
      return;
    }

    search(term, {
      onError: (error) => toast.error(error.message),
    });
  };

  const handleClear = () => {
    setQuery('');
    clearSearch();
  };

  const bannerMessage = getBannerMessage(searchQuery, searchNotice, searchResults.length);

  return (
    <div>
      <Navbar />
      <div className="bg-primary">
        <Container>
          <div className="py-16 px-4 flex flex-col items-center">
            <h5 className="text-yellow uppercase text-center text-xs md:text-sm font-bold tracking-wide mb-3">
              Browse Lodges
            </h5>
            <h3 className="text-3xl md:text-4xl font-bold text-white text-center max-w-2xl leading-tight">
              What kind of lodge are you looking for?
            </h3>
            <p className="text-sm text-center text-white/70 mt-3 mb-6">
              Describe it in your own words. We'll find the best matches.
            </p>

            <form onSubmit={handleSubmit} className="relative w-full max-w-2xl">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                maxLength={200}
                placeholder="e.g. Self-con in Odim, steady light, under 40k..."
                className="w-full bg-white text-sm text-gray-800 placeholder:text-gray-400 rounded-full py-4 pl-6 pr-32 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <Button
                type="submit"
                disabled={isPending}
                className="bg-secondary hover:bg-secondary/90 text-white font-medium rounded-full px-6 py-2.5 absolute top-1/2 right-2 -translate-y-1/2"
              >
                {isPending ? 'Searching...' : 'Search'}
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-3xl">
              {SUGGESTIONS.slice(0, 5).map((s) => {
                const isSelected = query === s;

                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSuggestion(s)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all duration-150"
                    style={{
                      backgroundColor: isSelected
                        ? 'rgba(245,200,66,0.25)'
                        : 'rgba(255,255,255,0.12)',
                      color: isSelected ? '#f5c842' : 'rgba(255,255,255,0.78)',
                      border: `1px solid ${isSelected ? 'rgba(245,200,66,0.4)' : 'rgba(255,255,255,0.18)'}`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = isSelected
                        ? 'rgba(245,200,66,0.25)'
                        : 'rgba(255,255,255,0.12)';
                    }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      {bannerMessage && (
        <Container>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-yellow/40 bg-yellow/10 px-4 py-3 text-sm text-gray-800">
            <p>{bannerMessage}</p>
            <button
              type="button"
              onClick={handleClear}
              className="font-medium text-primary underline underline-offset-4 hover:no-underline"
            >
              Clear search
            </button>
          </div>
        </Container>
      )}

      <Lodges />
      <Footer />
    </div>
  );
}
