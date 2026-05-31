/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, MessageCircle } from 'lucide-react';
import Logo from './Logo';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Quem Somos', href: '#sobre' },
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Depoimentos', href: '#depoimentos' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-brand-cream/80 backdrop-blur-md py-2 shadow-sm border-b border-brand-pink/20'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo className="w-12 h-12" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="font-serif text-[15px] font-medium text-brand-chocolate/85 hover:text-brand-pink-vibrant transition-colors duration-300 relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-pink-vibrant transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action Buttons (Socials) */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://instagram.com/sonhosdoces_fsa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-brand-chocolate-light hover:text-brand-pink-vibrant hover:bg-brand-pink-light/50 transition-all duration-300"
              title="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/5575983364743"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-pink-deep text-white font-serif text-[14px] hover:bg-brand-pink-vibrant shadow-sm hover:shadow transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Orçamento</span>
            </a>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="md:hidden flex items-center space-x-3">
            <a
              href="https://instagram.com/sonhosdoces_fsa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full text-brand-chocolate-light"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-brand-chocolate hover:bg-brand-pink-light/60 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-xs z-50 bg-brand-cream shadow-xl border-l border-brand-pink/40 p-6 flex flex-col md:hidden transition-transform duration-500 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <Logo className="w-10 h-10" showText={false} />
          <span className="font-serif font-semibold text-brand-chocolate">Menu</span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-lg text-brand-chocolate hover:bg-brand-pink-light/60"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex flex-col space-y-4 flex-grow">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="font-serif text-lg py-2 border-b border-brand-pink-light text-brand-chocolate hover:text-brand-pink-vibrant transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-6 border-t border-brand-pink/20">
          <a
            href="https://wa.me/5575983364743"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-serif font-medium shadow-md"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Falar no WhatsApp</span>
          </a>
          <p className="text-center font-serif text-xs text-brand-chocolate-light/80">
            @sonhosdoces_fsa • Feira de Santana - BA
          </p>
        </div>
      </div>

      {/* Dark overlay behind drawer on mobile */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/25 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
