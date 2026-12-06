import { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import CategoriesSection from './components/CategoriesSection';
import BrandsSection from './components/BrandsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import CollaborationsSection from './components/CollaborationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  // Fade-and-rise any element with .reveal as it enters the viewport
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <CategoriesSection />
        <WhyChooseUsSection />
        <BrandsSection />
        <CollaborationsSection />
        <ContactSection />
      </main>
      <Footer />
      <a
        className="wa-float"
        href="https://wa.me/919848414764?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20Vigneswara%20Oils%20And%20Enterprises%20and%20your%20products."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </>
  );
}

export default App;
