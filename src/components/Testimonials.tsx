/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    if (!isHovered) {
      resetTimeout();
      timeoutRef.current = setTimeout(
        () =>
          setActiveIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
          ),
        4500
      );
    }
    return () => {
      resetTimeout();
    };
  }, [activeIndex, isHovered]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="depoimentos"
      className="py-24 bg-brand-cream/65 relative overflow-hidden border-t border-b border-brand-pink/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-brand-pink-light rounded-full filter blur-3xl opacity-50 translate-x-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Quote Symbol Decorative */}
        <div className="inline-flex items-center justify-center p-3 bg-brand-pink-light rounded-full mb-6">
          <Quote className="w-8 h-8 text-brand-pink-deep fill-current" />
        </div>

        {/* Section Heading */}
        <div className="flex flex-col items-center max-w-xl mx-auto mb-10">
          <span className="font-serif text-sm font-semibold uppercase tracking-widest text-brand-pink-deep">
            Opinião de Quem Ama
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-chocolate mt-2 leading-tight">
            Depoimentos com Carinho
          </h2>
          <div className="w-12 h-0.5 bg-brand-gold-soft mt-5" />
        </div>

        {/* Sliding Carousel Card Container */}
        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full glass-card max-auto p-10 md:p-14 rounded-3xl glow-pink border border-brand-pink/30 shadow-md relative"
            >
              {/* Stars Row */}
              <div className="flex justify-center items-center gap-1 mb-6 text-brand-gold">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current animate-pulse" />
                ))}
              </div>

              {/* Text body of comment */}
              <p className="font-serif italic text-lg md:text-xl text-brand-chocolate leading-relaxed font-light">
                "{testimonials[activeIndex].text}"
              </p>

              {/* Divider lines */}
              <div className="w-12 h-px bg-brand-pink/45 mx-auto my-6" />

              {/* Author name & title */}
              <div className="flex flex-col items-center">
                <span className="font-serif text-base font-semibold text-brand-chocolate">
                  {testimonials[activeIndex].name}
                </span>
                <span className="font-serif text-xs font-semibold text-brand-pink-vibrant uppercase tracking-wider mt-1.5 px-3 py-0.5 rounded-full bg-brand-pink-light">
                  {testimonials[activeIndex].role}
                </span>
                <span className="font-body text-[11px] text-brand-chocolate-light/80 mt-1">
                  Cliente Feira de Santana - BA
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute left-0 md:-left-16 p-2 rounded-full border border-brand-pink/20 bg-brand-cream hover:bg-brand-pink-light hover:text-brand-pink-vibrant text-brand-chocolate-light cursor-pointer shadow-xs transition-colors duration-200"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute right-0 md:-right-16 p-2 rounded-full border border-brand-pink/20 bg-brand-cream hover:bg-brand-pink-light hover:text-brand-pink-vibrant text-brand-chocolate-light cursor-pointer shadow-xs transition-colors duration-200"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Navigation Circles */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-brand-pink-deep border border-brand-pink-vibrant scale-120'
                  : 'bg-brand-pink/30 hover:bg-brand-pink/60'
              }`}
              title={`Ver depoimento ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
