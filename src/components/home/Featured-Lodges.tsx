import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '../ui/button';
import Container from '../ui/container';
import { Card } from '../ui/card';
import { useTopLodges } from '@/hooks/use-lodge';
import type { TopLodge } from '@/types/lodge';

function formatWalk(lodge: TopLodge) {
  if (lodge.walkingDurationToCampusS != null) {
    return `${Math.max(1, Math.round(lodge.walkingDurationToCampusS / 60))} min walk to school`;
  }
  if (lodge.distanceToCampusM != null) {
    return `${Math.round(lodge.distanceToCampusM)} m to school`;
  }
  return null;
}

export default function FeaturedLodges() {
  const { data, isLoading, isError, error, refetch } = useTopLodges(3);
  const lodges = data?.data ?? [];

  return (
    <section id="explore" className="bg-white w-full py-16">
      <Container>
        <h6 className="text-secondary text-xs md:text-sm font-bold">Top Recommendations</h6>
        <div className="flex items-end md:items-center justify-between">
          <h3 className="text-2xl md:text-4xl font-bold">Lodges other students love</h3>
          <Button
            variant="outline"
            className="border-primary text-xs md:text-sm text-primary"
            asChild
          >
            <Link to="/lodges">
              Browse all lodges
              <ArrowRight className="text-primary" />
            </Link>
          </Button>
        </div>

        {isLoading && <LodgeSkeletons />}

        {isError && (
          <div className="py-9 text-center">
            <p className="text-sm text-red-500 mb-3">{error.message || 'Could not load lodges.'}</p>
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        )}

        {!isLoading && !isError && lodges.length === 0 && (
          <p className="py-9 text-center text-sm text-gray-500">No lodges to show yet.</p>
        )}

        {lodges.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 place-items-center gap-6 py-9">
            {lodges.map((lodge: TopLodge) => {
              const walk = formatWalk(lodge);
              return (
                <Card
                  key={lodge.id}
                  className="relative rounded-2xl border-transparent overflow-hidden p-0 gap-0 bg-white ring-0 shadow-md w-full md:max-w-105 my-2 group"
                >
                  <div className="relative">
                    <img
                      src={lodge.images[0] ?? '/lodge-2.jpg'}
                      alt={lodge.name}
                      className="w-full h-56 object-cover bg-gray-200 transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                    <span className="absolute bottom-3 left-3 bg-secondary text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      ₦{lodge.rentPerYear.toLocaleString('en-NG')}/yr
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg font-bold text-black">{lodge.name}</h3>
                    <p className="text-xs text-primary flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {lodge.area}
                      {walk && ` · ${walk}`}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {lodge.amenities.slice(0, 3).map((amenity) => (
                        <span
                          key={amenity.id}
                          className="text-xs px-2.5 py-1 rounded-full border-[1.5px] border-gray bg-off-white"
                        >
                          {amenity.name}
                        </span>
                      ))}
                    </div>

                    <Button
                      className="w-full bg-primary text-white py-5 mt-6 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                      asChild
                    >
                      <Link to="/lodges/$lodgeId" params={{ lodgeId: String(lodge.id) }}>
                        View Lodge Details
                      </Link>
                    </Button>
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

function LodgeSkeletons() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-9">
      {[0, 1, 2].map((i) => (
        <div key={i} className="rounded-2xl shadow-md overflow-hidden animate-pulse">
          <div className="h-56 bg-gray-200" />
          <div className="p-4 space-y-3">
            <div className="h-5 w-2/3 bg-gray-200 rounded" />
            <div className="h-4 w-1/2 bg-gray-200 rounded" />
            <div className="h-10 bg-gray-200 rounded-xl mt-6" />
          </div>
        </div>
      ))}
    </div>
  );
}
