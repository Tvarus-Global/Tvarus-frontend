"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Activity, Star, ChevronRight, ChevronLeft, Award, Shield, Users, Clock, Quote, UserCircle, Briefcase, ShieldCheck, DollarSign, Globe, TrendingUp, Building, CheckCircle, Info } from 'lucide-react';
import { TREATMENTS } from '@/config/data';
import QuoteModal from '@/components/common/QuoteModal';
import { Treatment } from '@/types';

const SLIDES = [
  {
    id: 1,
    headline: "Safe, Affordable & Accredited Medical Care in India",
    subHeadline: "Connecting global patients to India’s top JCI/NABH hospitals, specialist doctors, and transparent treatment plans.",
    highlights: [
      { icon: ShieldCheck, text: "Verified Hospitals Only" },
      { icon: Users, text: "Dedicated Care Managers" },
      { icon: DollarSign, text: "Fair Pricing & Clear Estimates" }
    ],
    ctaText: "Explore Hospitals & Treatments",
    ctaLink: "/treatments",
    image: "/assets/slide1.webp",
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/treatments?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/treatments');
    }
  };
  
  const handleGetQuote = (treatment: Treatment) => {
    setSelectedTreatment(treatment);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white">
      {/* Hero Slider */}
      <div className="relative h-[700px] md:h-[600px] overflow-hidden group bg-slate-900">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60"></div>
            <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center text-left">
              <div className="max-w-4xl">
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur rounded-full border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6">
                    <ShieldCheck size={14} className="text-sky-400" />
                    India’s First Govt. Approved Platform
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-md">{slide.headline}</h1>
                  <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl">{slide.subHeadline}</p>
                  <div className="flex flex-wrap gap-4 mb-10">
                    {slide.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-white text-sm font-semibold">
                        <h.icon size={16} /> {h.text}
                      </div>
                    ))}
                  </div>
                  <Link href={slide.ctaLink} className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-sky-600 rounded-xl font-black shadow-xl hover:bg-slate-50 transition-transform hover:scale-105">
                    {slide.ctaText} <ChevronRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Treatments Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Integrated Search */}
          <div className="max-w-4xl mx-auto mb-20 -mt-32 relative z-20">
            <div className="bg-white p-6 rounded-2xl shadow-2xl border border-slate-100">
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 flex items-center px-4 bg-slate-50 rounded-xl border border-slate-200 focus-within:ring-2 focus-within:ring-sky-500">
                  <Search className="text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search treatments (e.g., Knee Replacement, Cardiac)"
                    className="w-full p-4 bg-transparent outline-none text-slate-700"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg">
                  Find Care
                </button>
              </form>
            </div>
          </div>

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-200 shadow-sm">
               <ShieldCheck size={16} className="text-emerald-600" />
               India’s First Govt. Approved Platform
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Top Treatments in India</h2>
            <p className="text-slate-600 max-w-2xl mx-auto"> facilitatated by India's premier medical institutions with globally verified outcomes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TREATMENTS.slice(0, 6).map((treatment) => (
              <div key={treatment.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-sky-50 text-sky-700 px-3 py-1 rounded-full text-xs font-bold uppercase">{treatment.category}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">{treatment.name}</h3>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{treatment.description}</p>
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleGetQuote(treatment)}
                      className="w-full flex items-center justify-center gap-2 bg-sky-600 text-white hover:bg-sky-700 font-semibold py-2 px-4 rounded-lg transition-colors"
                    >
                      <DollarSign size={16} /> Get Quote
                    </button>
                    <Link href={`/treatments/${treatment.id}`} className="w-full flex items-center justify-center gap-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold py-2 px-4 rounded-lg transition-colors">
                      Details <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/treatments" className="inline-flex items-center gap-2 px-8 py-3 bg-sky-600 text-white font-bold rounded-xl hover:bg-sky-700 transition-all shadow-md">
              View All 11+ Treatments <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
       <QuoteModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedTreatment?.name || ''}
      />
    </div>
  );
}

const ArrowRight = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);
