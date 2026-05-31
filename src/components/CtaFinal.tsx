/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Instagram, Sparkles, MapPin, Gift, Clock } from 'lucide-react';

export default function CtaFinal() {
  const customMessage = encodeURIComponent(
    'Olá, Jane! Gostaria de conversar sobre uma encomenda de doces finos para um evento especial. Gostaria de entender mais sobre o seu catálogo e opções de personalização!'
  );
  
  return (
    <section className="relative py-24 bg-brand-chocolate overflow-hidden select-none">
      {/* Background decorations: soft glowing radial lights */}
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-brand-pink-deep rounded-full filter blur-[120px] opacity-15 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold-soft/10 rounded-full filter blur-3xl opacity-20 pointer-events-none" />

      {/* Decorative wavy top divider */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none transform -translate-y-px rotate-180">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto fill-brand-cream">
          <path d="M0,64L80,58.7C160,53,320,43,480,53.3C640,64,800,96,960,101.3C1120,107,1280,85,1360,74.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white mt-10">
        
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-brand-pink border border-white/10 text-xs font-serif tracking-widest uppercase mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 fill-current text-brand-gold animate-spin-slow" />
          <span>Faça a sua Encomenda</span>
        </motion.div>

        {/* Heading Prompt */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-tight tracking-tight text-white max-w-2xl mx-auto"
        >
          Quer encantar seus convidados? <br />
          <span className="font-script text-5xl sm:text-6xl md:text-7xl text-brand-pink font-bold block mt-3 italic">
            Fale com a Jane agora!
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-body text-[16px] sm:text-lg text-white/70 max-w-lg mx-auto font-light leading-relaxed mt-4 mb-10"
        >
          Atendimento exclusivo focado em traduzir os seus desejos no sabor do melhor brigadeiro gourmet artesanal de Feira de Santana.
        </motion.p>

        {/* Big CTA WhatsApp Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          <a
            href={`https://wa.me/5575983364743?text=${customMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-pulse-gold group flex items-center justify-center gap-4 px-10 py-5 rounded-full bg-green-500 hover:bg-green-600 text-white font-serif text-lg font-semibold shadow-2xl hover:shadow-green-500/25 transition-all duration-300 w-full sm:w-auto"
          >
            <MessageCircle className="w-6 h-6 fill-current group-hover:rotate-12 transition-transform duration-300" />
            <span>Falar com Jane pelo WhatsApp</span>
          </a>

          {/* Social Links & Support cards */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/50 font-serif mt-4">
            <a
              href="https://instagram.com/sonhosdoces_fsa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-brand-pink text-white/60 transition-colors duration-200"
            >
              <Instagram className="w-4 h-4 text-brand-pink" />
              <span>@sonhosdoces_fsa</span>
            </a>
            
            <div className="hidden sm:block h-3.5 w-px bg-white/20" />

            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-gold-soft" />
              <span>Feira de Santana - BA</span>
            </div>
          </div>
        </motion.div>

        {/* Little info blocks with elegant borders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 transition-all hover:bg-white/10">
            <Gift className="w-6 h-6 text-brand-pink mb-2" />
            <h4 className="font-serif text-[14px] font-semibold">Tamanho das Caixas</h4>
            <p className="font-body text-xs text-white/60 mt-1">Opções de 12, 16, 24 ou 50 unidades personalizadas.</p>
          </div>
          
          <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 transition-all hover:bg-white/10">
            <Clock className="w-6 h-6 text-brand-gold mb-2" />
            <h4 className="font-serif text-[14px] font-semibold">Prazo de Produção</h4>
            <p className="font-body text-xs text-white/60 mt-1">Consulte prazos para pedidos urgentes e lembranças.</p>
          </div>
          
          <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 transition-all hover:bg-white/10">
            <Sparkles className="w-6 h-6 text-emerald-400 mb-2" />
            <h4 className="font-serif text-[14px] font-semibold">Eventos Especiais</h4>
            <p className="font-body text-xs text-white/60 mt-1">Degustações e assessoria personalizada de doces finos.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
