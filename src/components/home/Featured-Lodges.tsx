import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '../ui/button';
import Container from '../ui/container';
import { Card } from '../ui/card';

export default function FeaturedLodges() {
  return (
    <section id="explore" className="bg-white  w-full py-16">
      <Container>
        <h6 className="text-secondary text-xs md:text-sm font-bold">Top Recommendations</h6>
        <div className="flex  items-end md:items-center justify-between">
          <h3 className=" text-2xl md:text-4xl font-bold">Lodges other students love</h3>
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
        <div className="grid grid-cols-1 md:grid-cols-3  place-items-center gap-6 py-9">
          {Lodges.map((lodge, id) => {
            return (
              <Card
                key={id}
                className="relative rounded-2xl border-transparent overflow-hidden p-0 gap-0 bg-white ring-0 shadow-md w-full md:max-w-105 my-2 group"
              >
                <div className="relative">
                  <img
                    src={lodge.image}
                    alt={lodge.name}
                    className="w-full h-56
                 object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                  />
                  {/* <button className="absolute top-6 right-6 bg-white rounded-full p-2 shadow hover:bg-gray-50">
                    <Heart className="w-4 h-4" />
                  </button> */}
                  <span className="absolute bottom-3 left-3 bg-secondary text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    ₦{lodge.rent}/yr
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-black">{lodge.name}</h3>
                    {/* <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">4.8</span>
                    </div> */}
                  </div>
                  <p className="text-xs text-primary flex items-center gap-1 mt-1">
                    <MapPin className="w-4 h-4 " />
                    {lodge.location} . {lodge.geolocation}
                  </p>
                  <div className="flex gap-2 mt-3">
                    {lodge.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs px-2.5 py-1 rounded-full border-[1.5px] border-gray bg-off-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button
                    className=" w-full bg-primary text-white py-5 mt-6 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                    asChild
                  >
                    <Link to="/lodges/$lodgeId" params={{ lodgeId: '123' }}>
                      View Lodge Details
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const Lodges = [
  {
    id: 1,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '300,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
  {
    id: 2,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '320,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
  {
    id: 3,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '250,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
];
