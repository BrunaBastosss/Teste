/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Gift, Heart, Award, ArrowUpRight, MessageCircle } from 'lucide-react';
import { categories, products } from '../data';
import { Product } from '../types';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Gift':
        return <Gift className="w-5 h-5" />;
      case 'Heart':
        return <Heart className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const getEmojiForCard = (category: string) => {
    switch (category) {
      case 'classicos-gourmet':
        return '✨';
      case 'tematicos':
        return '🌻';
      case 'caixas-decoradas':
        return '🎁';
      case 'doces-especiais':
        return '🌸';
      default:
        return '💝';
    }
  };

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const getWhatsAppLink = (product: Product) => {
    const text = encodeURIComponent(
      `Olá, Jane! Visitei a sua Página de Vendas e gostaria de solicitar um orçamento para o produto: "${product.name}" (${product.category === 'caixas-decoradas' ? 'Caixa de Presente' : 'Brigadeiro / Doce Fino'}). Por favor, me informe a disponibilidade.`
    );
    return `https://wa.me/5575983364743?text=${text}`;
  };

  return (
    <section id="cardapio" className="relative py-24 bg-brand-cream/40">
      {/* Decorative floral backgrounds */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-pink-light rounded-full filter blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold-soft/10 rounded-full filter blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif text-sm font-semibold uppercase tracking-widest text-brand-pink-deep">
            Cardápio Selecionado
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-chocolate mt-1 tracking-tight">
            Nossas Coleções Doces
          </h2>
          <p className="font-body text-[15px] sm:text-[16px] text-brand-chocolate-light font-light leading-relaxed mt-4">
            Escolha entre as quatro categorias clássicas de Jane Bastos e clique em "Pedir agora" para solicitar seu orçamento diretamente no WhatsApp com os detalhes da receita.
          </p>
          <div className="w-12 h-0.5 bg-brand-gold-soft mt-6" />
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center mb-16">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-3xl bg-brand-pink-light/50 border border-brand-pink/20 max-w-4xl shadow-xs">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-2xl font-serif text-[14px] font-semibold tracking-wide transition-all duration-300 relative ${
                activeCategory === 'all'
                  ? 'text-white'
                  : 'text-brand-chocolate hover:text-brand-pink-vibrant'
              }`}
            >
              {activeCategory === 'all' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-brand-pink-deep rounded-2xl -z-10"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span>Todos</span>
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl font-serif text-[14px] font-semibold tracking-wide transition-all duration-300 relative flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'text-white'
                    : 'text-brand-chocolate hover:text-brand-pink-vibrant'
                }`}
              >
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-pink-deep rounded-2xl -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span>{getIcon(cat.iconName)}</span>
                <span>{cat.name.split(' ')[0]} {cat.name.split(' ')[1] && cat.name.split(' ')[1].slice(0,1) === 'G' ? '' : cat.name.split(' ')[1]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Description text */}
        <AnimatePresence mode="wait">
          {activeCategory !== 'all' && (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-center max-w-xl mx-auto -mt-8 mb-12 text-sm text-brand-chocolate-light italic"
            >
              {categories.find(c => c.id === activeCategory)?.description}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid Container */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group relative flex flex-col justify-between h-full bg-white rounded-3xl border border-brand-pink/20 hover:border-brand-pink shadow-xs hover:shadow-md glow-pink transition-all duration-300 overflow-hidden"
              >
                <div>
                  {/* Image container with hover zoom */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-cream/50 select-none">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex gap-1.5">
                      <span className="px-3 py-1 bg-white/85 backdrop-blur-md rounded-full font-serif text-[11px] font-bold text-brand-chocolate shadow-sm flex items-center gap-1">
                        <span>{getEmojiForCard(product.category)}</span>
                        <span>
                          {categories.find(c => c.id === product.category)?.name.split(' ')[0]}
                        </span>
                      </span>
                      {product.isPopular && (
                        <span className="px-2.5 py-1 bg-brand-pink-vibrant text-white rounded-full font-serif text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-0.5 animate-pulse">
                          <span>★</span>
                          <span>Destaque</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-1 text-brand-gold-soft mb-2 text-xs font-serif uppercase tracking-wider font-bold">
                      <Sparkles className="w-3.5 h-3.5 fill-current" />
                      <span>Jane Bastos Gourmet</span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-brand-chocolate tracking-tight group-hover:text-brand-pink-vibrant transition-colors duration-300">
                      {product.name}
                    </h3>
                    
                    <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-brand-chocolate-light font-light mt-3">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Footer and Call to Action */}
                <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-brand-pink/10 mt-4 bg-brand-cream/15">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-serif uppercase tracking-widest text-[#a89078] font-bold leading-none">Preço</span>
                    <span className="font-serif text-base font-semibold text-brand-chocolate mt-0.5">
                      {product.priceInfo}
                    </span>
                  </div>

                  <a
                    href={getWhatsAppLink(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-brand-cream group-hover:bg-green-500 border border-brand-pink/35 group-hover:border-green-600 text-brand-chocolate-light group-hover:text-white font-serif text-[13px] font-semibold shadow-xs hover:shadow transition-all duration-300 group/btn"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-green-500 group-hover/btn:rotate-12 group-hover:text-white transition-all" />
                    <span>Pedir agora</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Note underneath */}
        <div className="mt-16 text-center max-w-lg mx-auto">
          <p className="font-body text-xs text-brand-chocolate-light/80 bg-white border border-brand-pink/10 px-6 py-4 rounded-3xl inline-block shadow-xs">
            ✨ <strong>Informação importante:</strong> Para eventos de grande porte em Feira de Santana, recomendamos uma antecedência mínima de 15 a 30 dias para reserva de datas especiais.
          </p>
        </div>

      </div>
    </section>
  );
}
