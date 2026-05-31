/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  const customMessage = encodeURIComponent(
    'Olá, Jane! Gostaria de fazer uma consulta de orçamento sobre os seus brigadeiros gourmet artesanais.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
      <a
        href={`https://wa.me/5575983364743?text=${customMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-pulse-whatsapp group flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 relative"
        title="Falar no WhatsApp com Jane Bastos"
      >
        <MessageCircle className="w-7 h-7 fill-current group-hover:rotate-12 transition-transform duration-300" />
        
        {/* Hover label */}
        <span className="absolute right-16 bg-brand-chocolate text-white text-[12px] font-sans font-semibold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md pointer-events-none border border-brand-pink/10">
          Como posso ajudar? 💬
        </span>
      </a>
    </div>
  );
}
