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

export default function LodgeDetails() {
  return (
    <div className="bg-off-white min-h-screen">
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
            <BreadcrumbItem>Restoration Lodge</BreadcrumbItem>
          </BreadcrumbList>
        </Container>
      </Breadcrumb>

      <Container className="py-10">
        <div>
          <LodgeCarousel />
        </div>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex flex-col gap-5 py-6">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h1
                  className="text-3xl font-bold mb-1"
                  style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
                >
                  Restoration Lodge
                </h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1">
                    <span style={{ color: '#f5c842', fontSize: '16px' }}>★</span>
                    <span className="text-sm font-bold" style={{ color: '#1c1c1c' }}>
                      4.5
                    </span>
                    <span className="text-sm" style={{ color: '#6b6560' }}>
                      (18 reviews)
                    </span>
                  </div>
                  <span style={{ color: '#e8e2d9' }}>·</span>
                  <div className="flex items-center gap-1.5">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                        fill="#6b6560"
                      />
                    </svg>
                    <span className="text-sm" style={{ color: '#6b6560' }}>
                      Hilltop · 0.9km from school
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-display)', color: '#1e6b3e' }}
                >
                  ₦320,000/yr
                </p>
              </div>
            </div>
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{
                backgroundColor: 'rgba(30,107,62,0.07)',
                border: '1px solid rgba(30,107,62,0.15)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: '#1e6b3e', flexShrink: 0 }}
              />
              <p className="text-sm font-semibold" style={{ color: '#1e6b3e' }}>
                8 of 20 rooms still available
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h2
                className="text-lg font-bold"
                style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
              >
                About this lodge
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: '#6b6560', lineHeight: 1.8 }}>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Unde incidunt enim
                dignissimos eligendi vero numquam deleniti expedita at aspernatur aperiam autem,
                facere adipisci, veritatis dolore dolorem. Ab enim aliquam quod?
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2
                className="text-lg font-bold"
                style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
              >
                What's included
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {lodge.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'rgba(30,107,62,0.1)' }}
                    >
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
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
                      {a}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <h2
                className="text-lg font-bold"
                style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
              >
                Nearest faculties
              </h2>
              <div className="flex flex-wrap gap-2">
                {lodge.nearbyFaculties.map((f) => (
                  <span
                    key={f}
                    className="text-sm px-3 py-1.5 rounded-full"
                    style={{
                      backgroundColor: '#faf6ef',
                      border: '1px solid #e8e2d9',
                      color: '#6b6560',
                    }}
                  >
                    🎓 {f}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #e8e2d9' }}>
              <div
                className="px-5 py-3"
                style={{ backgroundColor: '#fff', borderBottom: '1px solid #e8e2d9' }}
              >
                <p className="text-sm font-bold" style={{ color: '#1c1c1c' }}>
                  Lodge details
                </p>
              </div>
              <div
                className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y"
                style={{ backgroundColor: '#fff', borderColor: '#e8e2d9' }}
              >
                {[
                  { label: 'Type', value: lodge.type },
                  { label: 'Total rooms', value: `${lodge.totalRooms} rooms` },
                  { label: 'Year built', value: String(lodge.yearBuilt) },
                  { label: 'Distance', value: `${lodge.distanceKm}km` },
                ].map(({ label, value }) => (
                  <div key={label} className="px-4 py-4">
                    <p className="text-xs" style={{ color: '#6b6560' }}>
                      {label}
                    </p>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: '#1c1c1c' }}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className=" flex flex-col gap-4 shrink-0 ">
            <div
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{
                backgroundColor: '#fff',
                border: '1.5px solid #e8e2d9',
                boxShadow: '0 4px 24px rgba(30,107,62,0.08)',
              }}
            >
              {/* Price header */}
              <div className="px-6 py-5" style={{ backgroundColor: '#1e6b3e' }}>
                <p
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  ₦380,000/yr
                </p>
                <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  per year · {lodge.type}
                </p>
              </div>
              <div className="p-5 flex flex-col gap-4">
                {/* Landlord */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ backgroundColor: 'rgba(30,107,62,0.1)', color: '#1e6b3e' }}
                  >
                    MU
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: '#1c1c1c' }}>
                      Mr. Uche
                    </p>
                    <p className="text-xs" style={{ color: '#6b6560' }}>
                      Landlord
                    </p>
                  </div>
                </div>
                {/* Availability */}
                <div
                  className="flex items-center justify-between text-xs py-2.5 px-3 rounded-lg"
                  style={{ backgroundColor: '#faf6ef' }}
                >
                  <span style={{ color: '#6b6560' }}>Available rooms</span>
                  <span
                    className="font-bold"
                    style={{ color: lodge.available === 0 ? '#e8614a' : '#1e6b3e' }}
                  >
                    {lodge.available} / {lodge.totalRooms}
                  </span>
                </div>
                {/* CTA */}
                {/* {contacted ? (
                  <div
                    className="text-center py-4 rounded-xl"
                    style={{
                      backgroundColor: 'rgba(30,107,62,0.08)',
                      border: '1.5px solid rgba(30,107,62,0.2)',
                    }}
                  >
                    <p className="text-sm font-semibold" style={{ color: '#1e6b3e' }}>
                      ✓ Request sent!
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#6b6560' }}>
                      The landlord will contact you soon.
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => setContacted(true)}
                    disabled={lodge.available === 0}
                    className="w-full py-3.5 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: '#1e6b3e', color: '#fff' }}
                    onMouseEnter={(e) => {
                      if (lodge.available > 0) e.currentTarget.style.backgroundColor = '#165530';
                    }}
                    onMouseLeave={(e) => {
                      if (lodge.available > 0) e.currentTarget.style.backgroundColor = '#1e6b3e';
                    }}
                  >
                    {lodge.available === 0 ? 'Fully Booked' : 'Request a Room'}
                  </button>
                )} */}
                <a
                  href={`tel:${lodge.landlordPhone}`}
                  className="w-full py-3 rounded-xl text-sm font-semibold text-center no-underline transition-all duration-200"
                  style={{
                    backgroundColor: '#faf6ef',
                    color: '#1e6b3e',
                    border: '1.5px solid #e8e2d9',
                  }}
                >
                  📞 Call Landlord
                </a>
                <p className="text-xs text-center" style={{ color: '#6b6560' }}>
                  No booking fees. No agents. Direct contact only.
                </p>
              </div>
            </div>

            <div
              className="rounded-2xl p-4 flex items-center gap-4"
              style={{ backgroundColor: '#fff', border: '1px solid #e8e2d9' }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'rgba(30,107,62,0.08)',
                  border: '2px solid rgba(30,107,62,0.2)',
                }}
              >
                <span className="text-lg font-bold" style={{ color: '#1e6b3e' }}>
                  97
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#1c1c1c' }}>
                  LodgeLens Match Score
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#6b6560' }}>
                  Based on quality, location, and student feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <Footer />
    </div>
  );
}

const lodge = {
  type: 'Self-contain',
  totalRooms: 12,
  yearBuilt: 2019,
  distanceKm: 1.2,
  available: 4,
  landlordPhone: '+234 803 123 4567',
  amenities: [
    'Free Wi-Fi',
    '24/7 Electricity',
    'Air Conditioning',
    'Running Water',
    'Security',
    'Parking Space',
    'Kitchen Access',
    'Furnished',
  ],
  nearbyFaculties: [
    'Faculty of Engineering',
    'Faculty of Physical Science',
    'Faculty of Arts',
    'Faculty of Law',
  ],
};
