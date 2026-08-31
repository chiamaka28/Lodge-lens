import { ChevronRight, Heart, MapPin, MoveDown, Star } from 'lucide-react';
import { Card } from '../ui/card';
import Container from '../ui/container';
import { Separator } from '../ui/separator';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16">
      <Container>
        <h6 className="text-secondary text-xs md:text-sm font-bold">The Smart Part</h6>
        <h3 className="text-2xl md:text-4xl font-bold">Search the way you actually think.</h3>
        <p className="text-gray-300 text-sm">
          You don't need to use the right words. LodgeLens reads what you mean, not just what you
          type.
        </p>
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 py-9">
          <div className="flex-1/2">
            <h6 className="text-gray-300">A student types…</h6>
            <p className="bg-off-white italic border-l-2 border-secondary p-4 rounded-lg rounded-bl-none">
              "I don't want somewhere too far from school."
            </p>
            <div className="flex items-center gap-3 py-3">
              <Separator className="flex-1 h-px bg-gray shrink" />
              <span className="bg-off-white border-gray border rounded-full text-xs p-1">OR</span>
              <Separator className="flex-1 h-px bg-gray shrink " />
            </div>
            <p className="bg-off-white italic border-l-2 border-secondary p-4 rounded-lg rounded-bl-none">
              "Cheap place I can trek to class from."
            </p>
          </div>
          <div className="md:flex flex-col items-center gap-3 hidden">
            <Separator orientation="vertical" className="flex-1 w-px min-h-40 bg-gray " />
            <span className="bg-[#E8614A11] border-[#E8614A33] border  text-xs text-secondary p-1 w-16 flex flex-col text-center items-center justify-center rounded-lg">
              <ChevronRight className="h-4 " />
              Same Result
            </span>
            <Separator orientation="vertical" className="flex-1 w-px min-h-40 bg-gray  " />
          </div>
          <div className="flex flex-col md:hidden  items-center gap-3">
            <Separator className=" w-px min-h-10 bg-gray " />
            <span className="bg-[#E8614A11] border-[#E8614A33] border  text-xs text-secondary p-2 flex  text-center items-center justify-center rounded-lg">
              <MoveDown className="h-4" />
              Both give the same result
            </span>
            <Separator className=" w-px min-h-10 bg-gray  " />
          </div>
          <div className="flex-1/2 ">
            <h6 className="text-gray-300 text-sm">LodgeLens returns…</h6>
            <Card className="relative rounded-2xl border-primary overflow-hidden p-0 gap-0 bg-white shadow-[0_4px_24px_rgba(30,107,62,0.10)] w-full md:max-w-105 my-2">
              <div className="px-4 pt-4 ">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: 'rgba(30,107,62,0.1)', color: '#1e6b3e' }}
                >
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.5" />
                    <path
                      d="M17 17l4 4"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  Matched by proximity
                </span>
              </div>
              <div className="relative py-2 px-4">
                <img
                  src="/lodge-2.jpg"
                  alt="Hilltop Haven"
                  className="w-full h-40
                 object-cover rounded-md"
                />
                <button className="absolute top-6 right-6 bg-white rounded-full p-2 shadow hover:bg-gray-50">
                  <Heart className="w-4 h-4" />
                </button>
                <span className="absolute bottom-6 left-6 bg-secondary text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  ₦180,000/yr
                </span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-black">Hilltop Haven</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                  </div>
                </div>
                <p className="text-sm text-primary flex items-center gap-1 mt-1">
                  <MapPin className="w-4 h-4 " />5 mins walk to School
                </p>
                <div className="flex gap-2 mt-3">
                  <span className="text-sm border rounded-full px-3 py-1 flex items-center gap-1">
                    ⚡ 24/7 Light
                  </span>
                  <span className="text-sm border rounded-full px-3 py-1 flex items-center gap-1">
                    💧 Borehole
                  </span>
                </div>
              </div>
            </Card>
            <p className="text-xs text-gray-300">
              No keywords needed. No exact phrasing. Just describe it.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
