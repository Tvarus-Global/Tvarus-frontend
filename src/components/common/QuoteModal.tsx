"use client";

import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function QuoteModal({ isOpen, onClose, title }: QuoteModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setName('');
      setContact('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000); // Close after 2 seconds
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-xl font-bold text-slate-900">Get a Quote</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-8">
              <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-slate-900">Thank You!</h4>
              <p className="text-slate-600">Our team will contact you shortly with a quote for {title}.</p>
            </div>
          ) : (
            <>
              <p className="text-center text-slate-600 mb-4">
                Please provide your details to receive a personalized quote for: <br/>
                <span className="font-bold text-sky-600">{title}</span>
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none" 
                    placeholder="e.g. John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email or Phone</label>
                  <input 
                    required 
                    type="text" 
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none" 
                    placeholder="your@email.com or +1..." 
                  />
                </div>
                <div className="pt-2">
                  <button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2">
                    <Send size={16} /> Submit Request
                  </button>
                  <p className="text-xs text-center text-slate-500 mt-3">
                    Your information is secure and confidential.
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
