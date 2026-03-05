import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import VisitUs from './components/VisitUs';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-navy">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Reviews />
        <VisitUs />
        <Reservation />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
