import { MapPin } from 'lucide-react';
import { Card } from './ui/card';
import Container from './ui/container';
import { Link } from '@tanstack/react-router';

export default function Lodges() {
  return (
    <section className="bg-off-white">
      <Container className="py-16">
        <h4 className="text-xl md:text-2xl font-bold text-black mb-2">All lodges</h4>
        <p className="text-sm  text-gray-300">
          8 lodges across 4 areas · search above to rank by your needs
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5  place-items-center  py-9">
          {data.map((lodge, id) => {
            return (
              <Card
                key={id}
                className="relative rounded-2xl border-transparent overflow-hidden p-0 gap-0 bg-white ring-0 shadow-md w-full md:max-w-105 my-2 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={lodge.image}
                    alt={lodge.name}
                    className="w-full h-56 object-cover transition-transform duration-300 ease-out group-hover:scale-110"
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
                  <div className="flex flex-wrap gap-2 mt-3 pb-5">
                    {lodge.tags.map((tag, index) => (
                      <span
                        key={index}

                        className="text-xs px-2 py-0.5 rounded-full border-[1.5px] border-gray bg-off-white whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className="flex items-center justify-between pt-4 border-t-2 border-[#1e6b3e]"
                    style={{ borderTop: '1px solid #e8e2d9' }}
                  >
                    <span className="text-xs font-semibold text-primary">{lodge.rooms} left</span>
                    <Link to="/lodges/$lodgeId" params={{ lodgeId: '123' }}>
                      <span className="text-xs font-semibold text-primary">View →</span>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const data = [
  {
    id: 1,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '300,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    rooms: 1,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', '24/7 light'],
  },
  {
    id: 2,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '320,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    rooms: 3,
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
    rooms: 2,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
  {
    id: 4,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '300,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    rooms: 5,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
  {
    id: 5,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '320,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    rooms: 6,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
  {
    id: 6,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '250,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    rooms: 7,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
  {
    id: 7,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '320,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    rooms: 7,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
  {
    id: 8,
    name: 'Glorious Lodge',
    image: '/lodge-2.jpg',
    rent: '250,000',
    location: 'Hilltop',
    type: 'self-contain',
    verified: true,
    rooms: 7,
    geolocation: '8 min walk to school',
    landlord: 'Mr. Chukwu',
    tags: ['Running Water', 'Prepaid Meter', 'Private Transformer'],
  },
];
