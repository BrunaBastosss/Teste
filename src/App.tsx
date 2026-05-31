/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import CtaFinal from './components/CtaFinal';
import WhatsAppFloat from './components/WhatsAppFloat';
import Footer from './components/Footer';

export default function App() {
  // Setup smooth scroll fallback for browsers or global scroll behavior
  useEffect(() => {
    // Elegant reveal slide on load for vanilla non-motion items if any
    const revealItems = document.querySelectorAll('.reveal-item');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      revealItems.forEach((item) => observer.unobserve(item));
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-cream text-brand-chocolate selection:bg-brand-pink/50 selection:text-brand-chocolate overflow-x-hidden antialiased">
      {/* 1. Header (Navigation) */}
      <Header />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. About / Quem Somos */}
      <About />

      {/* 4. Menu / Cardápio & Coleções */}
      <Menu />

      {/* 5. Portfolio / Galeria de Doces */}
      <Gallery />

      {/* 6. Testimonials / Depoimentos Slider */}
      <Testimonials />

      {/* 7. Final Call-to-action */}
      <CtaFinal />

      {/* 8. Footer (Brand and Details) */}
      <Footer />

      {/* 9. Permanent Floating WhatsApp */}
      <WhatsAppFloat />
    </div>
  );
}
