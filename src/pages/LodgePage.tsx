import Footer from '@/components/home/Footer';
import Navbar from '@/components/home/Navbar';
import { Button } from '@/components/ui/button';
import Container from '@/components/ui/container';
import Lodges from '@/components/lodges';
import { useState } from 'react';

export default function LodgePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSuggestion = () => {
    setSubmitted(true);
  };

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

            <div className="relative w-full max-w-2xl">
              <input
                type="text"
                placeholder="e.g. Self-con in Odim, steady light, under 40k..."
                className="w-full bg-white text-sm text-gray-800 placeholder:text-gray-400 rounded-full py-4 pl-6 pr-32 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <Button className="bg-secondary hover:bg-secondary/90 text-white font-medium rounded-full px-6 py-2.5 absolute top-1/2 right-2 -translate-y-1/2">
                Search
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-3xl">
              {SUGGESTIONS.slice(0, 5).map((s) => (
                <button
                  key={s}
                  onClick={() => handleSuggestion}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all duration-150"
                  style={{
                    backgroundColor: submitted ? 'rgba(245,200,66,0.25)' : 'rgba(255,255,255,0.12)',
                    color: submitted ? '#f5c842' : 'rgba(255,255,255,0.78)',
                    border: `1px solid ${submitted ? 'rgba(245,200,66,0.4)' : 'rgba(255,255,255,0.18)'}`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = submitted
                      ? 'rgba(245,200,66,0.25)'
                      : 'rgba(255,255,255,0.12)';
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </div>
      <Lodges />
      <Footer />
    </div>
  );
}

const SUGGESTIONS = [
  'Self-con close to school, steady light',
  'Cheap room in Hilltop under 350,000',
  'Quiet lodge for postgrad, no noise',
  'Lodge with borehole water in Odim',
  'Behind Flat lodge, walking distance to class',
  'Affordable self-contain with compound',
  'Secure lodge near Engineering faculty',
  'Room with prepaid meter, not too far',
];
