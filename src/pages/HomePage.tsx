import AreasWeCover from '@/components/home/Areas';
import FeaturedLodges from '@/components/home/Featured-Lodges';
import Footer from '@/components/home/Footer';
import Hero from '@/components/home/Hero';
import HowItWorks from '@/components/home/How-it-work';
import Navbar from '@/components/home/Navbar';

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks />
      <AreasWeCover />
      <FeaturedLodges />
      <Footer />
    </div>
  );
}
