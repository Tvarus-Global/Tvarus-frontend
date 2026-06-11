"use client";

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 py-16 md:py-24 relative overflow-hidden">
        {/* Back Button */}
        <div className="absolute top-6 left-6 md:top-10 md:left-10 z-40">
          <button 
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#00529B] transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>

        {/* Background Pattern - Chemical Structures / Molecules */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="hexagons" width="200" height="200" patternUnits="userSpaceOnUse">
            <path d="M100 0 l50 28.87 v57.74 l-50 28.87 l-50 -28.87 v-57.74 z" fill="none" stroke="#000" strokeWidth="2" />
            <path d="M200 57.74 l50 28.87 v57.74 l-50 28.87 l-50 -28.87 v-57.74 z" fill="none" stroke="#000" strokeWidth="2" />
            <path d="M0 57.74 l50 28.87 v57.74 l-50 28.87 l-50 -28.87 v-57.74 z" fill="none" stroke="#000" strokeWidth="2" />
            <circle cx="100" cy="0" r="5" fill="#000" />
            <circle cx="150" cy="28.87" r="5" fill="#000" />
            <circle cx="150" cy="86.61" r="5" fill="#000" />
            <circle cx="100" cy="115.48" r="5" fill="#000" />
            <circle cx="50" cy="86.61" r="5" fill="#000" />
            <circle cx="50" cy="28.87" r="5" fill="#000" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#hexagons)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* 404 Graphic */}
        <div className="flex items-center justify-center mb-1 relative">
          <span className="text-[8rem] sm:text-[12rem] md:text-[16rem] font-sans font-bold text-[#00529B] leading-none z-10 mr-[-1rem] sm:mr-[-2rem] md:mr-[-4rem] tracking-tighter">
            4
          </span>

          {/* Custom SVG for Spilled Pill Bottle */}
          <div className="z-20 w-[180px] h-[180px] sm:w-[260px] sm:h-[260px] md:w-[360px] md:h-[360px] relative -mt-4 sm:-mt-8 flex-shrink-0 drop-shadow-xl">
            <svg viewBox="-40 -40 380 380" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible">
              {/* Bottle Body - Tilted down, fully visible */}
              <g transform="translate(180, 80) rotate(35)">
                {/* Bottle body outline */}
                <path d="M-60 -90 L-60 20 A60 15 0 0 0 60 20 L60 -90" fill="white" stroke="#00529B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

                {/* Top base of the bottle (closed bottom) */}
                <ellipse cx="0" cy="-90" rx="60" ry="15" fill="white" stroke="#00529B" strokeWidth="4" />

                {/* Inner line for depth at the bottom base */}
                <path d="M-50 -85 A50 10 0 0 0 50 -85" fill="none" stroke="#00529B" strokeWidth="2" opacity="0.6" />

                {/* Shading/hatching lines on bottle body */}
                <path d="M-40 -70 Q-50 -20 -40 10" fill="none" stroke="#00529B" strokeWidth="2" opacity="0.6" />
                <path d="M-25 -75 Q-35 -20 -25 15" fill="none" stroke="#00529B" strokeWidth="2" opacity="0.4" />

                {/* Opening ellipse (bottom of the tilted bottle) */}
                <ellipse cx="0" cy="20" rx="60" ry="15" fill="white" stroke="#00529B" strokeWidth="4" />

                {/* Pills falling out of bottle */}
                <g transform="translate(-10, 5) rotate(-20)">
                  <rect x="-20" y="-8" width="40" height="16" rx="8" fill="white" stroke="#00529B" strokeWidth="3" />
                  <line x1="0" y1="-8" x2="0" y2="8" stroke="#00529B" strokeWidth="3" />
                  <circle cx="-10" cy="0" r="2.5" fill="#00529B" />
                </g>
                <g transform="translate(20, 25) rotate(15)">
                  <rect x="-20" y="-8" width="40" height="16" rx="8" fill="white" stroke="#00529B" strokeWidth="3" />
                  <line x1="0" y1="-8" x2="0" y2="8" stroke="#00529B" strokeWidth="3" />
                  <circle cx="10" cy="0" r="2.5" fill="#00529B" />
                </g>
              </g>

              {/* Bottle Cap - Lying horizontally at bottom left */}
              <g transform="translate(110, 210)">
                {/* Cap side */}
                <path d="M-60 -15 L-60 5 A60 15 0 0 0 60 5 L60 -15" fill="white" stroke="#00529B" strokeWidth="4" strokeLinejoin="round" />
                {/* Cap top ellipse */}
                <ellipse cx="0" cy="-15" rx="60" ry="15" fill="white" stroke="#00529B" strokeWidth="4" />

                {/* Inner dashed line/details on cap */}
                <path d="M-50 -10 A50 10 0 0 0 50 -10" fill="none" stroke="#00529B" strokeWidth="2" strokeDasharray="4 4" />

                {/* Cap Ridges (vertical lines) */}
                <line x1="-50" y1="-5" x2="-50" y2="10" stroke="#00529B" strokeWidth="2" />
                <line x1="-35" y1="-2" x2="-35" y2="13" stroke="#00529B" strokeWidth="2" />
                <line x1="-20" y1="0" x2="-20" y2="15" stroke="#00529B" strokeWidth="2" />
                <line x1="-5" y1="0" x2="-5" y2="15" stroke="#00529B" strokeWidth="2" />
                <line x1="10" y1="0" x2="10" y2="15" stroke="#00529B" strokeWidth="2" />
                <line x1="25" y1="-2" x2="25" y2="13" stroke="#00529B" strokeWidth="2" />
                <line x1="40" y1="-5" x2="40" y2="10" stroke="#00529B" strokeWidth="2" />

                {/* Pills on and around the cap */}
                <g transform="translate(-10, -25) rotate(-10)">
                  <rect x="-20" y="-8" width="40" height="16" rx="8" fill="white" stroke="#00529B" strokeWidth="3" />
                  <line x1="0" y1="-8" x2="0" y2="8" stroke="#00529B" strokeWidth="3" />
                  <circle cx="10" cy="0" r="2.5" fill="#00529B" />
                </g>
                <g transform="translate(30, -15) rotate(25)">
                  <rect x="-20" y="-8" width="40" height="16" rx="8" fill="white" stroke="#00529B" strokeWidth="3" />
                  <line x1="0" y1="-8" x2="0" y2="8" stroke="#00529B" strokeWidth="3" />
                  <circle cx="-10" cy="0" r="2.5" fill="#00529B" />
                </g>
              </g>

              {/* Scattered Pills */}
              <g transform="translate(190, 235) rotate(0)">
                <rect x="-18" y="-7" width="36" height="14" rx="7" fill="white" stroke="#00529B" strokeWidth="3" />
                <line x1="0" y1="-7" x2="0" y2="7" stroke="#00529B" strokeWidth="3" />
                <circle cx="-9" cy="0" r="2" fill="#00529B" />
              </g>

            </svg>
          </div>

          <span className="text-[8rem] sm:text-[12rem] md:text-[16rem] font-sans font-bold text-[#00529B] leading-none z-10 ml-[-2rem] sm:ml-[-4rem] md:ml-[-8rem] tracking-tighter">
            4
          </span>
        </div>

        {/* Text Content */}
        <div className="text-center z-20 px-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00529B] tracking-wide">
            Oops, something went wrong.
          </h1>
        </div>

        {/* Actions - Go Back moved to top left */}
      </div>
      </main>
      <Footer />
    </div>
  );
}
