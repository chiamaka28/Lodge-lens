import { useEffect, useState, useCallback } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function LodgeCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const scrollTo = useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api],
  );

  return (
    <div className="w-full  mx-auto  sm:px-0">
      <Carousel
        setApi={setApi}
        opts={{
          align: 'start',
          loop: false,
        }}
        className="relative"
      >
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.id}>
              <div
                style={{ backgroundImage: `url(${slide.image})` }}
                className="relative aspect-[16/10] sm:aspect-[4/3] max-h-[500px] w-full rounded-2xl sm:rounded-3xl bg-cover bg-center bg-no-repeat overflow-hidden"
              >
                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {slide.badges?.map((badge) => (
                    <Badge
                      key={badge.label}
                      className={cn(
                        'rounded-full border-0 px-3 py-1 text-xs font-medium text-white shadow-sm',
                        badge.color,
                      )}
                    >
                      {badge.label}
                    </Badge>
                  ))}
                </div>

                {/* Page counter */}
                <div className="absolute bottom-3 right-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {current + 1}/{slides.length}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Thumbnail navigation strip */}
      <div className="mt-3 flex gap-2 overflow-x-auto">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => scrollTo(index)}
            className={cn(
              'relative h-14 w-20 sm:h-16 sm:w-24 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all',
              current === index
                ? 'border-neutral-800 opacity-100'
                : 'border-transparent opacity-70 hover:opacity-100',
            )}
          >
            <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

type Badge = {
  label: string;
  /** Tailwind background color class, e.g. "bg-amber-400" */
  color: string;
};

type Slides = {
  id: number;
  title: string;
  badges?: Badge[];
  image: string;
};

const slides: Slides[] = [
  {
    id: 1,
    title: 'Front view',
    badges: [
      { label: 'Great Value', color: 'bg-amber-400' },
      { label: 'Self-contain', color: 'bg-orange-500' },
    ],
    image: '/lodge-2.jpg',
  },
  {
    id: 2,
    title: 'Compound',
    badges: [
      { label: 'Great Value', color: 'bg-amber-400' },
      { label: 'Self-contain', color: 'bg-orange-500' },
    ],
    image: '/lodge-2.jpg',
  },
  {
    id: 3,
    title: 'Side view',
    badges: [
      { label: 'Great Value', color: 'bg-amber-400' },
      { label: 'Self-contain', color: 'bg-orange-500' },
    ],
    image: '/lodge-2.jpg',
  },
];
