/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Instagram, MessageCircle, MapPin, Mail, Sparkles } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-cream/80 pt-16 pb-8 border-t border-brand-pink/20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <Logo className="w-12 h-12" />
            <p className="font-body text-[14px] leading-relaxed text-brand-chocolate-light font-light text-justify max-w-sm mt-3">
              Oferecemos uma experiência gourmet autêntica em Feira de Santana - BA. Cada brigadeiro e doce artesanal que criamos é feito sob encomenda com ingredientes de alto padrão para transformar datas especiais em memórias memoráveis.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/sonhosdoces_fsa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-brand-pink-light text-brand-chocolate-light hover:text-brand-pink-vibrant hover:scale-105 transition-all duration-200"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5575983364743"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-brand-pink-light text-brand-chocolate-light hover:text-green-600 hover:scale-105 transition-all duration-200"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h3 className="font-serif text-base font-semibold text-brand-chocolate flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span>Navegação</span>
            </h3>
            <nav className="flex flex-col space-y-2.5">
              <a
                href="#inicio"
                onClick={(e) => handleSmoothScroll(e, '#inicio')}
                className="font-serif text-[14px] text-brand-chocolate-light hover:text-brand-pink-vibrant transition-colors"
              >
                Início
              </a>
              <a
                href="#sobre"
                onClick={(e) => handleSmoothScroll(e, '#sobre')}
                className="font-serif text-[14px] text-brand-chocolate-light hover:text-brand-pink-vibrant transition-colors"
              >
                Quem Somos
              </a>
              <a
                href="#cardapio"
                onClick={(e) => handleSmoothScroll(e, '#cardapio')}
                className="font-serif text-[14px] text-brand-chocolate-light hover:text-brand-pink-vibrant transition-colors"
              >
                Cardápio & Coleções
              </a>
              <a
                href="#galeria"
                onClick={(e) => handleSmoothScroll(e, '#galeria')}
                className="font-serif text-[14px] text-brand-chocolate-light hover:text-brand-pink-vibrant transition-colors"
              >
                Galeria de Fotos
              </a>
              <a
                href="#depoimentos"
                onClick={(e) => handleSmoothScroll(e, '#depoimentos')}
                className="font-serif text-[14px] text-brand-chocolate-light hover:text-brand-pink-vibrant transition-colors"
              >
                Depoimentos
              </a>
            </nav>
          </div>

          {/* Column 3: Contact & Info */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <h3 className="font-serif text-base font-semibold text-brand-chocolate flex items-center gap-1.5 uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-brand-pink-deep" />
              <span>Contato & Ateliê</span>
            </h3>
            <ul className="flex flex-col space-y-3 font-body text-[14px] text-brand-chocolate-light font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-pink-deep mt-0.5 shrink-0" />
                <span>Feira de Santana - BA (Atendimento online sob encomenda, com entregas programadas).</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-green-500 shrink-0" />
                <a
                  href="https://wa.me/5575983364743"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-pink-vibrant underline underline-offset-2 decoration-brand-pink/40"
                >
                  (75) 98336-4743
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold-soft shrink-0" />
                <span>contato.janebastos@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 border-t border-brand-pink/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="font-serif text-xs text-brand-chocolate-light/80">
            &copy; {currentYear} Sonhos Doces Gourmet — por Jane Bastos. Todos os direitos reservados.
          </p>
          <p className="font-serif text-xs text-brand-chocolate-light/70 flex items-center gap-1">
            <span>Desenvolvido com</span>
            <Heart className="w-3 h-3 text-brand-pink-vibrant fill-current animate-pulse" />
            <span>para momentos inesquecíveis.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
