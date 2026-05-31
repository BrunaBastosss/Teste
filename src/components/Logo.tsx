/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "w-14 h-14", showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className={`relative ${className} shrink-0`}>
        {/* Scalloped Vector Badge */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm select-none">
          {/* Pink scalloped background */}
          <path
            d="M 50,2 A 48,48 0 0,1 68.3,5.6 A 6,6 0 0,0 75.2,5.2 A 48,48 0 0,1 89.2,19.2 A 6,6 0 0,0 89.6,26.1 A 48,48 0 0,1 98,50 A 48,48 0 0,1 89.6,73.9 A 6,6 0 0,0 89.2,80.8 A 48,48 0 0,1 75.2,94.8 A 6,6 0 0,0 68.3,94.4 A 48,48 0 0,1 50,98 A 48,48 0 0,1 31.7,94.4 A 6,6 0 0,0 24.8,94.8 A 48,48 0 0,1 10.8,80.8 A 6,6 0 0,0 10.4,73.9 A 48,48 0 0,1 2,50 A 48,48 0 0,1 10.4,26.1 A 6,6 0 0,0 10.8,19.2 A 48,48 0 0,1 24.8,5.2 A 6,6 0 0,0 31.7,5.6 A 48,48 0 0,1 50,2"
            fill="#ffb3c1"
          />
          {/* Inner scalloped white surface */}
          <path
            d="M 50,6 A 44,44 0 0,1 66.8,9.3 A 5,5 0 0,0 73.1,8.9 A 44,44 0 0,1 85.9,21.7 A 5,5 0 0,0 86.3,28 A 44,44 0 0,1 94,50 A 44,44 0 0,1 86.3,72 A 5,5 0 0,0 85.9,78.3 A 44,44 0 0,1 73.1,91.1 A 5,5 0 0,0 66.8,90.7 A 44,44 0 0,1 50,94 A 44,44 0 0,1 33.2,90.7 A 5,5 0 0,0 26.9,90.1 A 44,44 0 0,1 14.1,78.3 A 5,5 0 0,0 13.7,72 A 44,44 0 0,1 6,50 A 44,44 0 0,1 13.7,28 A 5,5 0 0,0 14.1,21.7 A 44,44 0 0,1 26.9,8.9 A 5,5 0 0,0 33.2,9.3 A 44,44 0 0,1 50,6"
            fill="#fbf8f3"
          />
          {/* Cute fine dots border inside */}
          <circle cx="50" cy="50" r="39" fill="none" stroke="#23120b" strokeWidth="0.75" strokeDasharray="2 2" opacity="0.6" />

          {/* Whisk handle intersecting with a pink heart */}
          <g transform="translate(24, 20) scale(0.55)">
            {/* Whisk wire loops styling a heart shape */}
            <path
              d="M 20,40 C 5,20 25,5 40,25 C 55,5 75,20 60,40 C 55,45 45,55 40,60 C 35,55 25,45 20,40 Z"
              fill="#fb6f92"
              fillOpacity="0.25"
              stroke="#fb6f92"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Wooden/metal handle crossing through heart */}
            <rect x="35" y="10" width="8" height="38" rx="4" transform="rotate(-45 40 30)" fill="#c5a880" stroke="#23120b" strokeWidth="1.5" />
            <line x1="38" y1="28" x2="48" y2="18" stroke="#fbf8f3" strokeWidth="1" />
          </g>

          {/* Tiny cupcake vector in the lower right center */}
          <g transform="translate(56, 36) scale(0.28)">
            {/* Cup Wrapper with pleats */}
            <path d="M 12,32 L 18,52 L 36,52 L 42,32 Z" fill="#ffb3c1" stroke="#23120b" strokeWidth="2" strokeLinejoin="round" />
            <line x1="20" y1="32" x2="22" y2="52" stroke="#23120b" strokeWidth="1.5" />
            <line x1="27" y1="32" x2="27" y2="52" stroke="#23120b" strokeWidth="1.5" />
            <line x1="34" y1="32" x2="32" y2="52" stroke="#23120b" strokeWidth="1.5" />
            {/* Fluffy cream top */}
            <path d="M 6,32 C 4,24 12,14 27,14 C 42,14 50,24 48,32 C 48,33 6,33 6,32" fill="#fbf8f3" stroke="#23120b" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="27" cy="11" r="4.5" fill="#ff4d6d" stroke="#23120b" strokeWidth="1.5" />
          </g>

          {/* Lettering elements or star dividers */}
          <g fill="#23120b" opacity="0.8">
            <circle cx="50" cy="80" r="1.5" />
            <circle cx="43" cy="78" r="1" />
            <circle cx="57" cy="78" r="1" />
          </g>
        </svg>
      </div>
      
      {showText && (
        <div className="flex flex-col select-none">
          <span className="font-serif text-lg leading-tight tracking-tight font-semibold text-brand-chocolate">
            Sonhos Doces Gourmet
          </span>
          <span className="font-script text-lg -mt-1 tracking-wide text-brand-pink-vibrant">
            por Jane Bastos
          </span>
        </div>
      )}
    </div>
  );
}
