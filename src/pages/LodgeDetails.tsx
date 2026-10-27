import { useState } from 'react';
import Footer from '@/components/home/Footer';
import Navbar from '@/components/home/Navbar';
import Container from '@/components/ui/container';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { LodgeCarousel } from '@/components/lodge-carousel';
import LodgeReviews from '@/components/lodge-review';
import { Link, useLocation, useNavigate, useParams } from '@tanstack/react-router';
import { useLodge } from '@/hooks/use-lodge';
import { useLodgeStore } from '@/stores/lodgeStore';
import { useAuthStore } from '@/stores/authStore';
import type { LodgeDetail, RoomType } from '@/types/lodge';

const ROOM_TYPE_LABEL: Record<RoomType, string> = {
  SELF_CONTAIN: 'Self-contain',
  SINGLE_ROOM: 'Single room',
  FLAT: 'Flat',
};

function formatDistance(meters: number | null): string | null {
  if (meters === null) return null;

  return meters < 1000 ? `${meters} m` : `${(meters / 1000).toFixed(1)} km`;
}

function formatWalk(seconds: number | null): string | null {
  if (seconds === null) return null;

  return `${Math.max(1, Math.round(seconds / 60))} min walk`;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function MatchScoreCard({ lodgeId }: { lodgeId: number }) {
  const searchQuery = useLodgeStore((state) => state.searchQuery);
  const searchResults = useLodgeStore((state) => state.searchResults);

  const index = searchQuery ? searchResults.findIndex((item) => item.id === lodgeId) : -1;

  const match = index >= 0 ? searchResults[index]?.match : undefined;

  if (!match) {
    return (
      <div
        className="flex items-center gap-4 rounded-2xl p-4"
        style={{
          backgroundColor: '#fff',
          border: '1px solid #e8e2d9',
        }}
      >
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: 'rgba(30,107,62,0.08)',
            border: '2px solid rgba(30,107,62,0.2)',
          }}
        >
          <span className="text-lg font-bold" style={{ color: '#1e6b3e' }}>
            ?
          </span>
        </div>

        <div>
          <p className="text-sm font-semibold" style={{ color: '#1c1c1c' }}>
            LodgeLens Match Score
          </p>

          <p className="mt-0.5 text-xs" style={{ color: '#6b6560' }}>
            <Link to="/lodges" className="underline underline-offset-2">
              Search for what you need
            </Link>{' '}
            and we’ll show how well this lodge fits.
          </p>
        </div>
      </div>
    );
  }

  const isExact = match.type === 'EXACT';
  const total = searchResults.length;

  return (
    <div
      className="flex items-center gap-4 rounded-2xl p-4"
      style={{
        backgroundColor: '#fff',
        border: '1px solid #e8e2d9',
      }}
    >
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: isExact ? 'rgba(30,107,62,0.08)' : 'rgba(217,119,6,0.1)',
          border: `2px solid ${isExact ? 'rgba(30,107,62,0.2)' : 'rgba(217,119,6,0.35)'}`,
        }}
      >
        <span className="text-lg font-bold" style={{ color: isExact ? '#1e6b3e' : '#b45309' }}>
          {isExact ? Math.round(match.score * 100) : 'Near'}
        </span>
      </div>

      <div>
        <p className="text-sm font-semibold" style={{ color: '#1c1c1c' }}>
          LodgeLens Match Score
        </p>

        <p className="mt-0.5 text-xs" style={{ color: '#6b6560' }}>
          {isExact
            ? `Meets everything you asked for. Ranked #${index + 1} of ${total} for “${searchQuery}”.`
            : `Near match, ranked #${index + 1} of ${total} for “${searchQuery}”.`}
        </p>

        {!isExact && match.unmetRequirements.length > 0 && (
          <p className="mt-1 text-xs" style={{ color: '#b45309' }}>
            Doesn’t meet: {match.unmetRequirements.join(' · ')}
          </p>
        )}

        {isExact && (
          <p className="mt-1 text-[11px]" style={{ color: '#9a948d' }}>
            Compared with the other results for your search.
          </p>
        )}
      </div>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <Container className="py-10">
      <div className="animate-pulse">
        <div className="h-72 rounded-3xl bg-black/10" />

        <div className="mt-8 flex flex-col gap-8 md:flex-row">
          <div className="flex flex-1 flex-col gap-4">
            <div className="h-8 w-2/3 rounded bg-black/10" />
            <div className="h-4 w-1/3 rounded bg-black/10" />
            <div className="h-12 rounded-xl bg-black/10" />
            <div className="h-24 rounded bg-black/10" />
          </div>

          <div className="h-72 rounded-2xl bg-black/10 md:w-[360px]" />
        </div>
      </div>
    </Container>
  );
}

function LodgeNotFound() {
  return (
    <Container className="py-24">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <h1
          className="text-2xl font-bold"
          style={{
            fontFamily: 'var(--font-display)',
            color: '#1c1c1c',
          }}
        >
          We couldn’t find that lodge
        </h1>

        <p className="mt-2 text-sm" style={{ color: '#6b6560' }}>
          It may have been removed, or the link is wrong.
        </p>

        <Link
          to="/lodges"
          className="mt-4 text-sm font-medium underline underline-offset-4"
          style={{ color: '#1e6b3e' }}
        >
          Back to all lodges
        </Link>
      </div>
    </Container>
  );
}

interface LodgeContentProps {
  lodge: LodgeDetail;
  onWriteReview: () => void;
  autoOpenReview: boolean;
}

function LodgeContent({ lodge, onWriteReview, autoOpenReview }: LodgeContentProps) {
  const distance = formatDistance(lodge.distanceToCampusM);
  const walk = formatWalk(lodge.walkingDurationToCampusS);
  const isFull = lodge.availableRooms === 0;
  const accent = isFull ? '#e8614a' : '#1e6b3e';

  return (
    <Container className="py-10">
      <LodgeCarousel
        images={lodge.images}
        alt={lodge.name}
        badges={[
          {
            label: ROOM_TYPE_LABEL[lodge.roomType],
            color: 'bg-orange-500',
          },
        ]}
      />

      <div className="flex flex-col gap-8 md:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-5 py-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1
                className="mb-1 text-3xl font-bold"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#1c1c1c',
                }}
              >
                {lodge.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1">
                  {lodge.ratingCount > 0 ? (
                    <>
                      <span style={{ color: '#f5c842', fontSize: 16 }}>★</span>

                      <span className="text-sm font-bold" style={{ color: '#1c1c1c' }}>
                        {lodge.ratingAvg.toFixed(1)}
                      </span>

                      <span className="text-sm" style={{ color: '#6b6560' }}>
                        ({lodge.ratingCount} {lodge.ratingCount === 1 ? 'review' : 'reviews'})
                      </span>
                    </>
                  ) : (
                    <span className="text-sm" style={{ color: '#6b6560' }}>
                      No reviews yet
                    </span>
                  )}
                </div>

                <span style={{ color: '#e8e2d9' }}>·</span>

                <div className="flex items-center gap-1.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                      fill="#6b6560"
                    />
                  </svg>

                  <span className="text-sm" style={{ color: '#6b6560' }}>
                    {lodge.area}
                    {distance && ` · ${distance} from school`}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <p
                className="text-2xl font-bold"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#1e6b3e',
                }}
              >
                ₦{lodge.rentPerYear.toLocaleString('en-NG')}/yr
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-3 rounded-xl px-4 py-3"
            style={{
              backgroundColor: isFull ? 'rgba(232,97,74,0.07)' : 'rgba(30,107,62,0.07)',
              border: `1px solid ${isFull ? 'rgba(232,97,74,0.2)' : 'rgba(30,107,62,0.15)'}`,
            }}
          >
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} />

            <p className="text-sm font-semibold" style={{ color: accent }}>
              {isFull
                ? 'Fully booked'
                : `${lodge.availableRooms} of ${lodge.roomCount} rooms still available`}
            </p>
          </div>

          <section className="flex flex-col gap-3">
            <h2
              className="text-lg font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                color: '#1c1c1c',
              }}
            >
              About this lodge
            </h2>

            <p
              className="whitespace-pre-line text-sm leading-relaxed"
              style={{ color: '#6b6560', lineHeight: 1.8 }}
            >
              {lodge.description}
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2
              className="text-lg font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                color: '#1c1c1c',
              }}
            >
              What&apos;s included
            </h2>

            {lodge.amenities.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {lodge.amenities.map((amenity) => (
                  <div key={amenity.id} className="flex items-center gap-2.5">
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: 'rgba(30,107,62,0.1)' }}
                    >
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 6l3 3 5-5"
                          stroke="#1e6b3e"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>

                    <span className="text-sm" style={{ color: '#1c1c1c' }}>
                      {amenity.name}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm" style={{ color: '#6b6560' }}>
                The owner hasn’t listed any amenities yet.
              </p>
            )}
          </section>

          {lodge.faculties.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2
                className="text-lg font-bold"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#1c1c1c',
                }}
              >
                Nearest faculties
              </h2>

              <div className="flex flex-wrap gap-2">
                {lodge.faculties.map((faculty) => (
                  <span
                    key={faculty.id}
                    className="rounded-full px-3 py-1.5 text-sm"
                    style={{
                      backgroundColor: '#faf6ef',
                      border: '1px solid #e8e2d9',
                      color: '#6b6560',
                    }}
                  >
                    🎓 {faculty.name} · {formatDistance(faculty.distanceM)}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="overflow-hidden rounded-2xl" style={{ border: '1px solid #e8e2d9' }}>
            <div
              className="border-b px-5 py-3"
              style={{
                backgroundColor: '#fff',
                borderColor: '#e8e2d9',
              }}
            >
              <p className="text-sm font-bold" style={{ color: '#1c1c1c' }}>
                Lodge details
              </p>
            </div>

            <div
              className="grid grid-cols-2 divide-x divide-y sm:grid-cols-4"
              style={{ backgroundColor: '#fff', borderColor: '#e8e2d9' }}
            >
              {[
                { label: 'Type', value: ROOM_TYPE_LABEL[lodge.roomType] },
                { label: 'Total rooms', value: `${lodge.roomCount} rooms` },
                { label: 'Walk to school', value: walk ?? '–' },
                { label: 'Distance', value: distance ?? '–' },
              ].map(({ label, value }) => (
                <div key={label} className="px-4 py-4">
                  <p className="text-xs" style={{ color: '#6b6560' }}>
                    {label}
                  </p>

                  <p className="mt-0.5 text-sm font-semibold" style={{ color: '#1c1c1c' }}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <LodgeReviews
            lodgeId={lodge.id}
            ratingAvg={lodge.ratingAvg}
            ratingCount={lodge.ratingCount}
            reviews={lodge.recentReviews}
            onWriteReview={onWriteReview}
            autoOpenReview={autoOpenReview}
          />
        </div>

        <aside className="flex shrink-0 flex-col gap-4 py-6 md:sticky md:top-6 md:w-[360px] md:self-start">
          <div
            className="flex flex-col overflow-hidden rounded-2xl"
            style={{
              backgroundColor: '#fff',
              border: '1.5px solid #e8e2d9',
              boxShadow: '0 4px 24px rgba(30,107,62,0.08)',
            }}
          >
            <div className="px-6 py-5" style={{ backgroundColor: '#1e6b3e' }}>
              <p
                className="text-3xl font-bold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                ₦{lodge.rentPerYear.toLocaleString('en-NG')}/yr
              </p>

              <p className="mt-1 text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>
                per year · {ROOM_TYPE_LABEL[lodge.roomType]}
              </p>
            </div>

            <div className="flex flex-col gap-4 p-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold"
                  style={{
                    backgroundColor: 'rgba(30,107,62,0.1)',
                    color: '#1e6b3e',
                  }}
                >
                  {getInitials(lodge.contactName)}
                </div>

                <div>
                  <p className="text-sm font-semibold" style={{ color: '#1c1c1c' }}>
                    {lodge.contactName}
                  </p>

                  <p className="text-xs" style={{ color: '#6b6560' }}>
                    Landlord
                  </p>
                </div>
              </div>

              <div
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs"
                style={{ backgroundColor: '#faf6ef' }}
              >
                <span style={{ color: '#6b6560' }}>Available rooms</span>

                <span className="font-bold" style={{ color: accent }}>
                  {lodge.availableRooms} / {lodge.roomCount}
                </span>
              </div>

              <a
                href={`tel:${lodge.contactPhone}`}
                className="w-full rounded-xl py-3 text-center text-sm font-semibold no-underline transition-all duration-200"
                style={{
                  backgroundColor: '#faf6ef',
                  color: '#1e6b3e',
                  border: '1.5px solid #e8e2d9',
                }}
              >
                📞 Call Landlord
              </a>

              <p className="text-center text-xs" style={{ color: '#6b6560' }}>
                No booking fees. No agents. Direct contact only.
              </p>
            </div>
          </div>

          <MatchScoreCard lodgeId={lodge.id} />
        </aside>
      </div>
    </Container>
  );
}

export default function LodgeDetails() {
  const { lodgeId } = useParams({ strict: false }) as {
    lodgeId?: string;
  };

  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [forceOpenReview, setForceOpenReview] = useState(false);

  const id = lodgeId ? Number(lodgeId) : undefined;
  const { data, isPending, isError } = useLodge(id);
  const lodge = data?.data;

  const searchParams = new URLSearchParams(location.searchStr);
  const autoOpenReview = searchParams.get('action') === 'review';

  const handleWriteReview = () => {
    if (!isAuthenticated) {
      navigate({
        to: '/login',
        search: {
          redirect: `${location.pathname}?action=review`,
        },
      });
      return;
    }

    setForceOpenReview(true);
  };

  return (
    <div className="min-h-screen bg-off-white">
      <Navbar />

      <Breadcrumb className="w-full bg-white py-2">
        <Container>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbLink href="/lodges">Lodges</BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>{lodge ? lodge.name : 'Lodge'}</BreadcrumbItem>
          </BreadcrumbList>
        </Container>
      </Breadcrumb>

      {isPending ? (
        <DetailsSkeleton />
      ) : isError || !lodge ? (
        <LodgeNotFound />
      ) : (
        <LodgeContent
          lodge={lodge}
          onWriteReview={handleWriteReview}
          autoOpenReview={autoOpenReview || forceOpenReview}
        />
      )}

      <Footer />
    </div>
  );
}
