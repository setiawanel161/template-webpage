import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Destinations from '@/components/Destinations';
import Categories from '@/components/Categories';
import Recommendations from '@/components/Recommendations';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Destinations />
      <Categories />
      <Recommendations />
      <Testimonials />
      <Footer />
    </main>
  );
}
