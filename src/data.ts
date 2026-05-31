/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, Product, Testimonial, GalleryItem } from './types';

export const categories: Category[] = [
  {
    id: 'classicos-gourmet',
    name: 'Brigadeiros Clássicos Gourmet',
    description: 'Sabor tradicional refinado com os melhores chocolates belgas e decorações artesanais douradas.',
    iconName: 'Sparkles',
  },
  {
    id: 'tematicos',
    name: 'Brigadeiros Temáticos',
    description: 'Personalizados com pétalas, girassóis e temas especiais para aniversários, formaturas e comemorações.',
    iconName: 'Gift',
  },
  {
    id: 'caixas-decoradas',
    name: 'Caixas Decoradas & Presentes',
    description: 'Arranjos florais de doces em caixas elegantes, perfeitos para presentear e surpreender quem você ama.',
    iconName: 'Heart',
  },
  {
    id: 'doces-especiais',
    name: 'Doces Especiais & Casamentos',
    description: 'Criações deslumbrantes com flores especiais, réplicas de cerejas e trufas sofisticadas para eventos de gala.',
    iconName: 'Award',
  },
];

export const products: Product[] = [
  // Classicos Gourmet
  {
    id: 'belga-ouro',
    name: 'Brigadeiro Belga Imperial',
    description: 'Saboroso brigadeiro tradicional de chocolate belga de alta qualidade, finalizado com uma delicada flor de chocolate banhada a pó de ouro comestível de 24k.',
    category: 'classicos-gourmet',
    priceInfo: 'Sob Consulta',
    imageUrl: 'https://images.unsplash.com/photo-1541795795328-f073b763494e?w=800&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'duo-imperial',
    name: 'Trufa Duo Gold',
    description: 'Contraste perfeito de brigadeiro de chocolate ao leite e brigadeiro branco levemente perfumado, coroado com um sinete floral de ouro brilhante.',
    category: 'classicos-gourmet',
    priceInfo: 'Sob Consulta',
    imageUrl: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'belga-pistacchio',
    name: 'Brigadeiro de Pistache Premium',
    description: 'Uma explosão de sabor com o autêntico pistache siciliano envolto em chocolate belga branco, ornamentado com lascas douradas.',
    category: 'classicos-gourmet',
    priceInfo: 'Sob Consulta',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
  },

  // Temáticos
  {
    id: 'girassol-gourmet',
    name: 'Brigadeiro Girassol Dourado',
    description: 'Inspirado nos campos ensolarados. Brigadeiro gourmet em copinho personalizado com girassóis de açúcar artesanal e miolo de cacau belga.',
    category: 'tematicos',
    priceInfo: 'Sob Consulta',
    imageUrl: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?w=800&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'copinho-formatura',
    name: 'Doce Personalizado Formaturas',
    description: 'Doces personalizados com as cores do curso, letras banhadas a ouro e brasão comestível modelado delicadamente à mão.',
    category: 'tematicos',
    priceInfo: 'Sob Consulta',
    imageUrl: 'https://images.unsplash.com/photo-1481391243133-f96216d8a915?w=800&auto=format&fit=crop&q=80',
  },

  // Caixas Decoradas
  {
    id: 'caixa-jardim',
    name: 'Caixa Jardim de Brigadeiros (16 un)',
    description: 'Um bouquet deslumbrante de doces de flores. Brigadeiros clássicos envelopados em forminhas florais de seda feitas à mão nas cores rosa suave, azul celeste e amarelo.',
    category: 'caixas-decoradas',
    priceInfo: 'A partir de R$ 98,00',
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4d42b52115ca?w=800&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'caixa-afeto-luxo',
    name: 'Caixa Confeitaria Boutique',
    description: 'Caixa cartonada com acabamento em hot-stamping dourado, contendo 24 brigadeiros gourmet selecionados com as decorações mais nobres de Jane Bastos.',
    category: 'caixas-decoradas',
    priceInfo: 'A partir de R$ 145,00',
    imageUrl: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=800&auto=format&fit=crop&q=80',
  },

  // Doces Especiais
  {
    id: 'cereja-real',
    name: 'Doce Fino de Cereja Especial',
    description: 'Uma verdadeira obra de arte que imita uma cereja real reluzente revestida com chocolate e recheio rico de licor, finalizado com galho verde natural.',
    category: 'doces-especiais',
    priceInfo: 'Sob Consulta',
    imageUrl: 'https://images.unsplash.com/photo-1481391402080-68cca85342a7?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'trufa-aniversario-25',
    name: 'Trufa Celebrar Rosê (25 Anos / Bodas)',
    description: 'Trufas aveludadas pintadas em rosa chá com números ou iniciais nobres em relevo dourado. A assinatura de requinte ideal para grandes memórias.',
    category: 'doces-especiais',
    priceInfo: 'Sob Consulta',
    imageUrl: 'https://images.unsplash.com/photo-1535141123063-3db4551713a5?w=800&auto=format&fit=crop&q=80',
    isPopular: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Mariana Drummond',
    text: 'Os brigadeiros de flor para o meu casamento em Feira de Santana foram o assunto da festa! Cada detalhe do ouro fino e a perfeição das forminhas deixaram a mesa de doces divina. Um luxo absoluto!',
    rating: 5,
    role: 'Noiva Satisfeita',
  },
  {
    id: 't2',
    name: 'Aline Oliveira',
    text: 'A caixa decorada foi o presente de aniversário perfeito para a minha mãe. Ela ficou encantada com os detalhes dourados e o sabor incrível dos brigadeiros belgas. É comer com os olhos de verdade!',
    rating: 5,
    role: 'Presenteou a Mãe',
  },
  {
    id: 't3',
    name: 'Carlos Augusto',
    text: 'Contratei os brigadeiros temáticos de girassol para o aniversário surpresa da minha esposa e ela chorou de emoção! Uma delicadeza fora do comum e um atendimento impecável da Jane.',
    rating: 5,
    role: 'Cliente Encantado',
  },
  {
    id: 't4',
    name: 'Dra. Beatriz Santos',
    text: 'Encomendei as trufas numeradas para a comemoração dos 25 anos do meu consultório médico em FSA. Todos os convidados elogiaram a sofisticação e o gosto equilibrado (nada de açúcar excessivo).',
    rating: 5,
    role: 'Evento Corporativo',
  },
  {
    id: 't5',
    name: 'Fernanda Portela',
    text: 'Os brigadeiros com as flores e cerejas em 3D redefiniram o que eu considero um doce gourmet. São pequenos tesouros comestíveis. Vale cada centavo pela perfeição e refinamento!',
    rating: 5,
    role: 'Aniversariante',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4d42b52115ca?w=800&auto=format&fit=crop&q=80',
    title: 'Bouquet de Flores em Doces',
    category: 'Caixas Decoradas',
    description: 'Seda moldada à mão envolvendo brigadeiros finos em tons de rosa, azul e amarelo.',
  },
  {
    id: 'g2',
    imageUrl: 'https://images.unsplash.com/photo-1541795795328-f073b763494e?w=800&auto=format&fit=crop&q=80',
    title: 'Detalhes Imperial Com Ouro',
    category: 'Clássicos Gourmet',
    description: 'Chocolates belgas finos com pérola e rosa esculpida em ouro comestível.',
  },
  {
    id: 'g3',
    imageUrl: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?w=800&auto=format&fit=crop&q=80',
    title: 'Girassóis da Felicidade',
    category: 'Brigadeiros Temáticos',
    description: 'Brigadeiro preto com forminha amarela e belíssimos girassóis modelados.',
  },
  {
    id: 'g4',
    imageUrl: 'https://images.unsplash.com/photo-1481391402080-68cca85342a7?w=800&auto=format&fit=crop&q=80',
    title: 'Arte com Cerejas Silvestres',
    category: 'Doces Especiais',
    description: 'Cerejas brilhantes recheadas com ganache e licor requintado.',
  },
  {
    id: 'g5',
    imageUrl: 'https://images.unsplash.com/photo-1535141123063-3db4551713a5?w=800&auto=format&fit=crop&q=80',
    title: 'Bodas & Datas Marcantes',
    category: 'Doces Especiais',
    description: 'Brigadeiro aveludado rosa gravado com o brilho do ouro e iniciais personalizadas.',
  },
  {
    id: 'g6',
    imageUrl: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&auto=format&fit=crop&q=80',
    title: 'Dourado Esculpido Com Amor',
    category: 'Clássicos Gourmet',
    description: 'Conchas duplas texturizadas com arabescos de açúcar cristalizado e pó dourado.',
  },
];
