import { Button } from '../ui/button';
import Container from '../ui/container';
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Heart, Star, MapPin } from 'lucide-react';

const placeholders = [
  'i need an affordable self-contained lodge very close to school with light and water...',
  'looking for a 2-bedroom apartment near campus under ₦300k...',
  'find me a lodge with 24/7 electricity and fenced compound...',
];

function useTypewriterPlaceholder(texts: string[], typingSpeed = 40, pauseTime = 1500) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayText.length === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length - 1));
      }, typingSpeed / 2);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, pauseTime]);

  return displayText;
}

export default function Hero() {
  const animatedPlaceholder = useTypewriterPlaceholder(placeholders);

  return (
    <div className="bg-off-white">
      <Container>
        <div className="grid grid-cols-2 gap-10 items-center py-16 ">
          {/* left side */}
          <div className="pt-6">
            <h1 className="text-primary text-6xl font-bold leading-tight">
              Describe your ideal lodge, <span className="text-black">we'll find it.</span>
              {/* Find your next lodge, without the wahala. */}
            </h1>
            <p className="mt-4 text-gray-600">
              {/* Find lodges around UNN that match what you're looking for no agent wahala, no endless
              searching. */}
              No filters. No agents. Just tell LodgeLens what you want in plain English we read it,
              understand your priorities, and return the best-matching lodges around UNN.
            </p>
            <div className="relative mt-6">
              <textarea
                className="border-gray-200 border-2 bg-white w-full h-28 p-3 rounded-lg resize-none overflow-hidden focus:outline-none focus:border-primary"
                placeholder={animatedPlaceholder}
              ></textarea>
              <Button className="bg-secondary text-white h-10 absolute bottom-3 right-2 hover:bg-secondary/80">
                Find my Lodge
              </Button>
            </div>
          </div>
          {/* right side */}
          <div className="relative w-105 h-120 justify-self-center">
            <Card
              className="absolute top-0 left-0 w-full rounded-2xl shadow-md border border-gray-100 bg-white opacity-100"
              style={{
                height: '73%',
                transform: 'rotate(8deg)',
                transformOrigin: 'bottom left',
                zIndex: 0,
              }}
            />
            <Card
              className="absolute top-0 left-0 w-full rounded-2xl shadow-md border border-gray-100 bg-white opacity-100"
              style={{
                height: '80%',
                transform: 'rotate(4deg)',
                transformOrigin: 'bottom left',
                zIndex: 1,
              }}
            />
            <Card className="relative rounded-2xl shadow-xl overflow-hidden p-0 gap-0 bg-white border-r-4 border-b-4 border-primary z-10 h-full">
              <div className="relative">
                <img
                  src="/lodge.jpg"
                  alt="Hilltop Haven"
                  className="w-full h-72
                 object-cover"
                />
                <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:bg-gray-50">
                  <Heart className="w-4 h-4" />
                </button>
                <span className="absolute bottom-3 left-3 bg-secondary text-white text-sm font-semibold px-3 py-1.5 rounded-full">
                  ₦380,000/yr
                </span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-primary">New Bethel</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-4 h-4" />
                  15 mins walk to School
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
          </div>
        </div>
      </Container>
    </div>
  );
}
