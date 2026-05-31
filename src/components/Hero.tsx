/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MessageCircle, Heart, ChevronDown } from 'lucide-react';

export default function Hero() {
  const handleScrollToMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#cardapio');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-radial from-brand-pink-light/35 via-brand-cream to-brand-cream/90"
    >
      {/* Background visual grain noise overlay */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[radial-gradient(#23120b_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Elegant large glowing backgrounds */}
      <div className="absolute top-1/4 left-1/10 w-80 h-80 bg-brand-pink/30 rounded-full filter blur-3xl opacity-40 mix-blend-multiply animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-brand-gold-soft/25 rounded-full filter blur-3xl opacity-30 mix-blend-multiply animate-float-slower" />

      {/* CSS/SVG Floating Flowers & Hearts Decor */}
      <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none select-none z-10 hidden sm:block">
        {/* Floating Heart 1 */}
        <div className="absolute top-[20%] left-[8%] animate-float-slow">
          <svg className="w-8 h-8 text-brand-pink/60 fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        {/* Floating Heart 2 */}
        <div className="absolute bottom-[30%] left-[12%] animate-float-slower delay-2000">
          <svg className="w-6 h-6 text-brand-pink-deep/40 fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        {/* Floating Flower 1 */}
        <div className="absolute top-[35%] right-[10%] animate-float-slower">
          <svg className="w-10 h-10 text-brand-gold-soft/50 fill-current" viewBox="0 0 24 24">
            <path d="M12 1a4 4 0 0 0-4 4 4 4 0 0 0 .5 1.9A3.8 3.8 0 0 0 6 6a4 4 0 0 0-4 4 4 4 0 0 0 3.5 3.9A3.8 3.8 0 0 0 4 15a4 4 0 0 0 4 4 4 4 0 0 0 .5-1.9 3.8 3.8 0 0 0 2.5.9 4 4 0 0 0 4-4 4 4 0 0 0-.5-1.9A3.8 3.8 0 0 0 18 12a4 4 0 0 0 4-4 4 4 0 0 0-3.5-3.9 3.8 3.8 0 0 0 1.5-1.1 4 4 0 0 0-4-4 4 4 0 0 0-.5 1.9A3.8 3.8 0 0 0 12 1zm0 8a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
          </svg>
        </div>
        {/* Floating Flower 2 */}
        <div className="absolute bottom-[20%] right-[3%] animate-float-slow delay-1000">
          <svg className="w-8 h-8 text-brand-pink/50 fill-current" viewBox="0 0 24 24">
            <path d="M12 1a4 4 0 0 0-4 4 4 4 0 0 0 .5 1.9A3.8 3.8 0 0 0 6 6a4 4 0 0 0-4 4 4 4 0 0 0 3.5 3.9A3.8 3.8 0 0 0 4 15a4 4 0 0 0 4 4 4 4 0 0 0 .5-1.9 3.8 3.8 0 0 0 2.5.9 4 4 0 0 0 4-4 4 4 0 0 0-.5-1.9A3.8 3.8 0 0 0 18 12a4 4 0 0 0 4-4 4 4 0 0 0-3.5-3.9 3.8 3.8 0 0 0 1.5-1.1 4 4 0 0 0-4-4 4 4 0 0 0-.5 1.9A3.8 3.8 0 0 0 12 1zm0 8a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center justify-center lg:justify-start gap-2 bg-brand-pink-light border border-brand-pink/40 px-3 py-1.5 rounded-full text-brand-pink-vibrant font-serif text-sm w-fit mx-auto lg:mx-0 shadow-xs"
            >
              <Sparkles className="w-4 h-4 fill-current text-brand-gold animate-pulse" />
              <span>Confeitaria Artesanal de Alto Luxo</span>
              <Sparkles className="w-4 h-4 fill-current text-brand-gold animate-pulse" />
            </motion.div>

            {/* Main Title animated with elegant entry */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1, ease: 'easeOut' }}
              className="space-y-1"
            >
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-brand-chocolate leading-[1.12]">
                Doces que transformam <br />
                <span className="font-script text-5xl sm:text-6xl md:text-7xl text-brand-pink-vibrant font-bold block mt-3 lg:-mt-2 italic">
                  momentos em memórias
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="max-w-xl mx-auto lg:mx-0 font-body text-lg sm:text-xl text-brand-chocolate-light leading-relaxed font-light"
            >
              Brigadeiros gourmet artesanais para eventos, aniversários e datas especiais fabricados com carinho em <span className="font-semibold text-brand-chocolate border-b border-brand-gold-soft">Feira de Santana - BA</span>.
            </motion.p>

            {/* Button CTA - Pulsing and animated */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <a
                href="https://wa.me/5575983364743"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-pulse-gold group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-green-500 hover:bg-green-600 text-white font-serif text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5 fill-current group-hover:rotate-12 transition-transform duration-300" />
                <span>Faça seu Pedido pelo WhatsApp</span>
              </a>

              <a
                href="#cardapio"
                onClick={handleScrollToMenu}
                className="flex items-center justify-center gap-2 group px-6 py-4 rounded-full border border-brand-pink/60 hover:bg-brand-pink-light/35 font-serif text-[15px] font-medium text-brand-chocolate-light hover:text-brand-chocolate transition-all duration-300 w-full sm:w-auto"
              >
                <span>Conhecer o Cardápio</span>
                <Heart className="w-4 h-4 group-hover:scale-110 group-hover:fill-current text-brand-pink-deep transition-all duration-300" />
              </a>
            </motion.div>

            {/* Trust points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="flex items-center justify-center lg:justify-start gap-6 pt-6 text-xs text-brand-chocolate-light/80 font-serif"
            >
              <div className="flex items-center gap-1.5">
                <span className="text-brand-gold text-sm font-semibold">★</span>
                <span>Ingredientes Belgas</span>
              </div>
              <div className="h-4 w-px bg-brand-pink/30" />
              <div className="flex items-center gap-1.5">
                <span className="text-brand-gold text-sm font-semibold">★</span>
                <span>100% Artesanal</span>
              </div>
              <div className="h-4 w-px bg-brand-pink/30" />
              <div className="flex items-center gap-1.5">
                <span className="text-brand-gold text-sm font-semibold">★</span>
                <span>Feito com Amor</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual Column - Custom Showcase */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
              className="relative mx-auto max-w-[340px] xs:max-w-[400px] sm:max-w-md aspect-[4/5] rounded-[3rem] p-4 bg-gradient-to-tr from-brand-pink/20 via-brand-pink-light to-brand-gold/15 shadow-xl glow-pink ring-1 ring-brand-pink/10"
            >
              {/* Inner container */}
              <div className="relative w-full h-full overflow-hidden rounded-[2.5rem] bg-brand-cream border border-brand-pink/40 shadow-inner group">
                <img
                  src="https://images.unsplash.com/photo-1548907040-4d42b52115ca?w=800&auto=format&fit=crop&q=80"
                  alt="Doces de Jane Bastos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[12000ms] group-hover:scale-110 ease-out"
                />
                
                {/* Blur overlay cards to look high fashion */}
                <div className="absolute top-4 left-4 p-3 bg-white/70 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm text-center select-none">
                  <p className="font-script text-xl leading-none font-bold text-brand-pink-vibrant">Jane Bastos</p>
                  <p className="font-serif text-[10px] uppercase tracking-wider text-brand-chocolate-light font-medium">Chef Confeiteira</p>
                </div>

                <div className="absolute bottom-4 right-4 left-4 p-4 bg-white/75 backdrop-blur-md rounded-3xl border border-brand-pink/10 shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-serif text-[11px] uppercase tracking-widest text-brand-gold-soft font-bold">Lançamento</p>
                      <p className="font-serif text-[15px] font-semibold text-brand-chocolate">Caixa Jardim de Flores</p>
                    </div>
                    <div className="px-3 py-1 bg-brand-pink-deep text-white rounded-full font-serif text-[11px] font-semibold">
                      Encomendar
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative floating flower wrapper image representational style */}
              <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-brand-pink border border-white shadow-lg flex items-center justify-center animate-bounce duration-3000">
                <span className="text-3xl">🎁</span>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white border-2 border-brand-pink/20 shadow-lg p-2 flex items-center justify-center animate-pulse-gold">
                <div className="text-center">
                  <p className="font-script text-2xl font-bold leading-none text-brand-pink-vibrant">100%</p>
                  <p className="font-serif text-[8px] uppercase tracking-wider text-brand-chocolate font-bold leading-none">Artesanal</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center pt-16">
          <a
            href="#sobre"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-1.5 hover:text-brand-pink-vibrant text-brand-chocolate-light/80 transition-colors duration-200"
          >
            <span className="font-serif text-[12px] uppercase tracking-widest font-semibold">Explorar more</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
      
      {/* Wave Section Divider - SVG */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto fill-brand-cream">
          <path d="M0,64L80,58.7C160,53,320,43,480,53.3C640,64,800,96,960,101.3C1120,107,1280,85,1360,74.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}
