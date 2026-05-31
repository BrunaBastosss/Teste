/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Cake, Sparkles, Gift } from 'lucide-react';
import Logo from './Logo';

export default function About() {
  const pillars = [
    {
      icon: <Cake className="w-8 h-8 text-brand-pink-deep" />,
      title: 'Feito Artesanalmente',
      desc: 'Cada brigadeiro é individualmente enrolado e confeitado à mão, garantindo consistência macia e acabamento sob medida.',
      badge: '🎂 Artesanal',
    },
    {
      icon: <Sparkles className="w-8 h-8 text-brand-gold" />,
      title: 'Experiência Gourmet',
      desc: 'Utilizamos exclusivamente chocolates belgas recomendados, cacau 100% puro e frutos selecionados para criar o equilíbrio perfeito.',
      badge: '✨ Gourmet',
    },
    {
      icon: <Gift className="w-8 h-8 text-brand-chocolate-light" />,
      title: 'Para Datas Especiais',
      desc: 'Arranjos florais de doces de casamento, formaturas em Feira de Santana e mimos corporativos marcantes.',
      badge: '🎁 Momentos',
    },
  ];

  return (
    <section id="sobre" className="relative py-20 bg-brand-cream overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-pink-light rounded-full filter blur-3xl opacity-50 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Central Logo Header & Title */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="p-3 bg-white rounded-full shadow-lg border border-brand-pink/30 hover:scale-105 transition-transform duration-300 mb-6 group inline-block"
          >
            {/* The brand logo centralized with elegant shadow */}
            <Logo className="w-20 h-20" showText={false} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="font-serif text-sm font-semibold uppercase tracking-widest text-brand-pink-deep">Nossa Doce História</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-chocolate mt-2 leading-tight">
              A delicadeza do afeto feito doce <br />
              <span className="font-script text-4xl sm:text-5xl text-brand-pink-vibrant font-semibold italic block mt-1">por Jane Bastos</span>
            </h2>
            <div className="w-16 h-0.5 bg-brand-gold-soft mx-auto mt-6" />
          </motion.div>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Chef text portrait container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-6 text-brand-chocolate-light font-body text-lg leading-relaxed font-light text-justify"
          >
            <p>
              Em Feira de Santana - BA, a <strong className="font-serif font-semibold text-brand-chocolate">Sonhos Doces Gourmet — por Jane Bastos</strong> se tornou sinônimo de excelência culinária e sofisticação artística. Nascida do desejo profundo de transformar receitas ancestrais em verdadeiras joias comestíveis, nossa fundadora Jane Bastos elevou o tradicional brigadeiro a uma categoria de alta-confeitaria.
            </p>
            <p>
              Acreditamos que o doce perfeito deve contar uma história. Desde o momento em que selecionamos as raspas de chocolate belga de cacau puro, passando pela escolha de forminhas de seda sob medida feitas à mão, até a aplicação final de finas pétalas e pó de ouro comestível de 24 quilates.
            </p>
            <blockquote className="border-l-4 border-brand-pink-deep pl-4 py-1.5 italic font-serif text-brand-chocolate font-medium text-base bg-brand-pink-light/30 rounded-r-xl">
              "Cada brigadeiro gourmet que desliza pela minha confeitaria artesanal carrega uma porção sincera de carinho e o desejo de encantar quem o recebe. É a fusão da doçura brasileira com a técnica francesa."
              <cite className="block text-right font-script text-lg text-brand-pink-vibrant font-bold mt-1">— Jane Bastos</cite>
            </blockquote>
          </motion.div>

          {/* Feature Image Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Visual Frame of Confectionery Arrangement */}
            <div className="relative mx-auto max-w-md aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-brand-pink/20 glow-chocolate">
              <img
                src="https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&auto=format&fit=crop&q=80"
                alt="Confeitaria de Alta Qualidade"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-chocolate/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-center">
                <span className="font-serif text-xs uppercase tracking-widest text-brand-pink">Ateliê Feira de Santana</span>
                <p className="font-serif text-xl font-semibold mt-1">Apenas Ingredientes Nobres Selecionados</p>
              </div>
            </div>

            {/* Back Accent Badge */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-pink-light rounded-[2rem] -z-10 border border-brand-pink/20" />
          </motion.div>

        </div>

        {/* 3 Pillars / Diferenciais Segment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="group p-8 rounded-3xl bg-white border border-brand-pink/20 hover:border-brand-pink hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              {/* Highlight background strip on hover */}
              <div className="absolute top-0 left-0 right-0 h-1/5 bg-gradient-to-b from-brand-pink-light/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Header Icon */}
              <div className="mb-6 p-4 bg-brand-pink-light/40 w-fit rounded-2xl group-hover:scale-115 group-hover:bg-brand-pink-light transition-all duration-300 shadow-inner">
                {pillar.icon}
              </div>

              {/* Pill badge */}
              <span className="inline-block text-[10px] font-bold text-brand-pink-deep bg-brand-pink-light/80 px-2 py-0.5 rounded-full font-serif uppercase tracking-wider mb-2">
                {pillar.badge}
              </span>

              {/* Title & Desc */}
              <h3 className="font-serif text-xl font-semibold text-brand-chocolate mb-3 group-hover:text-brand-pink-vibrant transition-colors">
                {pillar.title}
              </h3>
              <p className="font-body text-[15px] font-light leading-relaxed text-brand-chocolate-light">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
