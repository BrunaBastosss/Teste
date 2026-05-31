/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Focus, Eye, Sparkles, MessageCircle, Heart, X } from 'lucide-react';
import { galleryItems } from '../data';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const getWhatsAppGalleryLink = (item: typeof galleryItems[0]) => {
    const text = encodeURIComponent(
      `Olá, Jane! Estava visualizando a Galeria de fotos e fiquei encantada com a foto "${item.title}" (${item.category}). Gostaria de saber mais sobre este estilo de doce para o meu evento.`
    );
    return `https://wa.me/5575983364743?text=${text}`;
  };

  return (
    <section id="galeria" className="py-24 bg-brand-cream relative overflow-hidden">
      {/* Visual glowing layout elements */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-brand-pink-light rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif text-sm font-semibold uppercase tracking-widest text-brand-pink-deep">
            Portfólio / Vitrine
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-chocolate mt-2 leading-tight">
            Galeria de Delícias
          </h2>
          <p className="font-body text-[15px] sm:text-[16px] text-brand-chocolate-light font-light leading-relaxed mt-4">
            A beleza do trabalho artesanal capturada em detalhes. Passe o cursor (ou toque) para ver os nomes e inspire-se para sua própria mesa de eventos em Feira de Santana.
          </p>
          <div className="w-12 h-0.5 bg-brand-gold-soft mt-6" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              onClick={() => setSelectedImage(item)}
              className="group relative cursor-pointer aspect-square rounded-3xl overflow-hidden border border-brand-pink/20 shadow-xs glow-pink select-none"
            >
              {/* Image with zoom transition */}
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110"
              />

              {/* Pink & Chocolate elegant overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-chocolate/95 via-brand-pink-deep/85 to-brand-pink-light/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8" />

              {/* Caption element animating inside hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 pointer-events-none">
                <div className="transform translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <span className="inline-flex items-center gap-1 text-[11px] font-serif uppercase tracking-widest text-brand-gold font-bold mb-2">
                    <Sparkles className="w-3 h-3 fill-current" />
                    {item.category}
                  </span>
                  
                  <h3 className="font-serif text-xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>

                  <p className="font-body text-xs text-white/80 leading-relaxed font-light mt-2 max-w-[280px]">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 mt-4">
                    <span className="px-3 py-1 bg-white/20 text-white border border-white/20 rounded-full font-serif text-[10px] font-bold tracking-wider uppercase backdrop-blur-md">
                      Ver Mais
                    </span>
                    <Heart className="w-3.5 h-3.5 text-brand-pink fill-current animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Small layout focus icon on upper top-right */}
              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-white/70 backdrop-blur-md border border-white/30 text-brand-chocolate opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-400">
                <Eye className="w-4 h-4" />
              </div>

            </motion.div>
          ))}
        </div>

        {/* Note indicating original creations */}
        <div className="mt-12 text-center text-xs font-serif text-brand-chocolate-light italic">
          📸 Fotos de doces artesanais confeccionados exclusivamente por Jane Bastos.
        </div>
      </div>

      {/* Lightbox Modal Backdrop */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-brand-chocolate/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Close trigger button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/25 rounded-full text-white transition-colors duration-200"
              aria-label="Fechar"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Card Content */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-brand-cream max-w-3xl w-full rounded-[2rem] overflow-hidden shadow-2xl border border-brand-pink/20"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Large visual preview */}
                <div className="md:col-span-7 aspect-square md:aspect-auto md:h-[450px] bg-brand-cream/20">
                  <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info and action panel */}
                <div className="md:col-span-5 p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="px-3 py-1 bg-brand-pink-light border border-brand-pink/30 rounded-full font-serif text-[11px] font-bold text-brand-pink-deep uppercase tracking-wider">
                      {selectedImage.category}
                    </span>
                    
                    <h3 className="font-serif text-2xl font-bold text-brand-chocolate mt-2 tracking-tight">
                      {selectedImage.title}
                    </h3>

                    <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-brand-chocolate-light font-light text-justify">
                      {selectedImage.description} Cada centímetro desse maravilhoso doce foi aperfeiçoado à mão em nosso ateliê de confeitaria. O brilho luxuoso e a maciez surpreendente traduzem as memórias do seu evento gastronômico de forma divina.
                    </p>
                  </div>

                  {/* Actions inside modal */}
                  <div className="pt-6 border-t border-brand-pink/10 mt-6 flex flex-col gap-3">
                    <a
                      href={getWhatsAppGalleryLink(selectedImage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-serif font-semibold text-sm shadow-md transition-all duration-300"
                    >
                      <MessageCircle className="w-4.5 h-4.5 fill-current" />
                      <span>Fazer Orçamento no WhatsApp</span>
                    </a>
                    
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="py-2.5 rounded-xl border border-brand-pink-deep/30 hover:bg-brand-pink-light/35 font-serif text-brand-chocolate-light text-xs font-semibold"
                    >
                      Continuar Navegando
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
