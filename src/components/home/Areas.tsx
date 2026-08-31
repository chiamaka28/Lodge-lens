import { Card } from '../ui/card';
import Container from '../ui/container';

export default function AreasWeCover() {
  return (
    <section id="areas" className="bg-off-white py-16">
      <Container>
        <h6 className="text-secondary text-xs md:text-sm font-bold">Areas We Cover</h6>
        <div>
          <h3 className="text-2xl md:text-4xl font-bold">Where UNN students actually live.</h3>
          <p className="text-gray-300 text-sm">
            Four neighbourhoods, each with its own vibe and price range.
          </p>
        </div>

        <div className="py-9 grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.map((item, id) => (
            <Card
              key={id}
              style={{ borderColor: item.accent }}
              className={`ring-0 bg-white border-t-4 p-6 `}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-semibold shrink-0"
                  style={{ backgroundColor: item.accentBg, color: item.accent }}
                >
                  {item.badge}
                </span>
              </div>
              <p className="text-sm leading-relaxed flex-1 text-gray-300">{item.description}</p>
              <div
                className="flex items-center justify-between pt-3 mt-1"
                style={{ borderTop: '1px solid #e8e2d9' }}
              >
                <span className="text-xs" style={{ color: '#6b6560' }}>
                  Avg. rent / yr
                </span>
                <span className="text-sm font-bold" style={{ color: item.accent }}>
                  {item.avg}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

const data = [
  {
    name: 'Hilltop',
    description:
      'Popular with Pharmacy and Engineering students. Known for secure, modern compounds and a lively student community. Water is generally reliable and landlords are used to student needs.',
    accent: '#1e6b3e',
    accentBg: 'rgba(30,107,62,0.07)',
    avg: '₦350,000 - ₦600,000',
    badge: 'Most Central',
  },
  {
    name: 'Odim',
    description:
      "The first area freshers hear about. Runs right outside the university's main entrance busy, walkable, and packed with student life. Food stalls, shops, and plenty of self-contains",
    accent: '#e8614a',
    accentBg: 'rgba(232,97,74,0.07)',
    avg: '₦250,000 - ₦400,000',
    badge: 'Best Value',
  },
  {
    name: 'Odenigwe',
    description:
      'Known for student-friendly pricing and a vibrant atmosphere. Busy, with an infinite mix of room types. Great for students who want affordable rent without sacrificing convenience.',
    accent: '#c97d1a',
    accentBg: 'rgba(245,200,66,0.12)',
    avg: '₦250,000 - ₦450,000',
    badge: 'Most Central',
  },
  {
    name: 'Behind Flat',
    description:
      'Great for final-year students and postgrads looking for peace. Spanned by green trees and spaced-out lodges. Very safe, with good natural light and water tables.',
    accent: '#5a7a6a',
    accentBg: 'rgba(90,122,106,0.07)',
    avg: '₦350,000 - ₦600,000',
    badge: 'Ultra Quiet',
  },
];
