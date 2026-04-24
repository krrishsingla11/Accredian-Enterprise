"use client";

import React, { useEffect, useRef, useState } from "react";

// Real SVG logos for enterprise clients
const ClientLogos: Record<string, () => React.ReactElement> = {
  Amazon: () => (
    <svg viewBox="0 0 603 181" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M336.8 141.7c-33 24.4-80.9 37.4-122.1 37.4-57.8 0-109.8-21.4-149.2-57 -3.1-2.8-.3-6.6 3.4-4.4 42.5 24.7 95 39.5 149.3 39.5 36.6 0 76.8-7.6 113.8-23.3 5.6-2.4 10.3 3.6 4.8 7.8z" fill="#FF9900"/>
      <path d="M349.6 127.1c-4.2-5.4-28-2.6-38.7-1.3-3.2.4-3.7-2.4-.8-4.5 19-13.3 50.1-9.5 53.7-5 3.6 4.5-1 35.7-18.8 50.6-2.7 2.3-5.3 1.1-4.1-1.9 4-10 13-32.5 8.7-37.9z" fill="#FF9900"/>
      <path d="M313.2 20.3V8.9C313.2 7.1 314.5 6 316.1 6h61.6c1.7 0 3 1.2 3 2.9v9.7c0 1.6-1.4 3.8-3.8 7.1l-31.9 45.6c11.9-.3 24.4 1.5 35.1 7.5 2.4 1.4 3.1 3.4 3.3 5.3v12.2c0 1.9-2.1 4.2-4.3 3-18.1-9.5-42.1-10.5-62.1.1-2 1.1-4.2-1.1-4.2-3V84c0-2.2 0-5.8 2.2-9.1l37-53.1H316.2c-1.7 0-3-1.2-3-2.5z" fill="#221F1F"/>
      <path d="M112.4 99.5H99.1c-1.5-.1-2.7-1.3-2.8-2.7V9.1C96.3 7.5 97.6 6.2 99.3 6.2h12.4c1.5.1 2.8 1.3 2.9 2.8v11.4h.2c3.2-10.9 9.3-16 17.5-16 8.3 0 13.6 5.1 17.3 16 3.2-10.9 10.5-16 18.3-16 5.5 0 11.6 2.3 15.3 7.4 4.2 5.7 3.3 14 3.3 21.3l0 63.7c0 1.6-1.3 2.9-2.9 2.9h-13.2c-1.5-.1-2.8-1.4-2.8-2.9V40c0-2.9.3-10-.4-12.7-1-4.6-4-5.9-7.8-5.9-3.2 0-6.6 2.1-7.9 5.6-1.4 3.4-1.2 9.2-1.2 13v56.8c0 1.6-1.3 2.9-2.9 2.9h-13.2c-1.5-.1-2.8-1.4-2.8-2.9l0-56.8c0-11.9 1.9-29.5-8.2-29.5-10.3 0-9.9 17.2-9.9 29.5v56.8c0 1.6-1.3 2.9-2.9 2.9v-.2z" fill="#221F1F"/>
      <path d="M390.5 6c21.3 0 32.8 18.3 32.8 41.6 0 22.5-12.7 40.3-32.8 40.3-20.9 0-32.2-18.3-32.2-41.1C358.2 23.9 369.7 6 390.5 6zm.2 14.9c-10.6 0-11.2 14.4-11.2 23.4 0 9.1-.1 28.4 11 28.4 10.9 0 11.5-15.4 11.5-24.8 0-6.2-.3-13.5-2.1-19.4-1.5-5.2-4.6-7.6-9.2-7.6z" fill="#221F1F"/>
      <path d="M449.8 99.5h-13.1c-1.5-.1-2.8-1.4-2.8-2.9l0-87.7c.1-1.5 1.4-2.7 2.9-2.7h12.2c1.4.1 2.5 1 2.8 2.3v13.4h.2c3.7-11.8 8.9-17.4 18-17.4 5.9 0 11.6 2.1 15.3 8 3.4 5.5 3.4 14.7 3.4 21.3v63.1c-.2 1.4-1.5 2.6-2.9 2.6h-13.3c-1.4-.1-2.6-1.2-2.8-2.6V39.5c0-11.7 1.4-28.8-8.4-28.8-3.3 0-6.3 2.2-7.8 5.5-1.9 4.2-2.1 8.4-2.1 13.3v67.2c-.1 1.6-1.4 2.8-3.6 2.8z" fill="#221F1F"/>
      <path d="M277.5 55.5c0 7.9.2 14.5-3.8 21.6-3.2 5.7-8.4 9.3-14.1 9.3-7.8 0-12.4-6-12.4-14.8 0-17.4 15.6-20.6 30.3-20.6v4.5zm20.6 49.8c-1.4 1.2-3.3 1.3-4.9.5-6.8-5.7-8.1-8.3-11.8-13.7-11.3 11.5-19.3 15-33.9 15-17.3 0-30.8-10.7-30.8-32 0-16.7 9-28 22.4-33.5 11.4-4.9 27.4-5.8 39.5-7.1v-2.7c0-4.8.4-10.5-2.5-14.7-2.5-3.8-7.3-5.4-11.5-5.4-7.8 0-14.7 4-16.4 12.3-.4 1.8-1.6 3.5-3.4 3.6l-12.8-1.4c-1.6-.4-3.4-1.7-3-4.2C232.3 5.2 249 0 264.1 0c7.7 0 17.8 2 23.9 7.8 7.7 7.2 7 16.7 7 27.1v24.5c0 7.4 3.1 10.6 5.9 14.6 1 1.4 1.2 3.2-.1 4.3l-2.7 2.6-20 15.4z" fill="#221F1F"/>
      <path d="M52.3 55.5c0 7.9.2 14.5-3.8 21.6-3.2 5.7-8.3 9.3-14 9.3-7.8 0-12.4-6-12.4-14.8 0-17.4 15.6-20.6 30.2-20.6v4.5zm20.6 49.8c-1.4 1.2-3.3 1.3-4.9.5-6.8-5.7-8-8.3-11.8-13.7-11.3 11.5-19.2 15-33.8 15C5.2 107.1-8.4 96.4-8.4 74.7c0-16.7 9-28 22.4-33.5 11.4-4.9 27.4-5.8 39.5-7.1v-2.7c0-4.8.4-10.5-2.5-14.7-2.5-3.8-7.3-5.4-11.5-5.4-7.8 0-14.8 4-16.4 12.3-.4 1.8-1.6 3.5-3.4 3.6L7 25.8c-1.6-.4-3.4-1.7-3-4.2C7.1 5.2 23.7 0 38.9 0c7.7 0 17.8 2 23.9 7.8 7.7 7.2 7 16.7 7 27.1v24.5c0 7.4 3.1 10.6 5.9 14.6 1 1.4 1.2 3.2-.1 4.3l-2.7 2.6-20 15.4z" fill="#221F1F"/>
    </svg>
  ),
  Google: () => (
    <svg viewBox="0 0 272 92" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <path d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#EA4335"/>
      <path d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#FBBC05"/>
      <path d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z" fill="#4285F4"/>
      <path d="M225 3v65h-9.5V3h9.5z" fill="#34A853"/>
      <path d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z" fill="#EA4335"/>
      <path d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z" fill="#4285F4"/>
    </svg>
  ),
  Microsoft: () => (
    <svg viewBox="0 0 2499 2500" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <path d="M1187.9 1187.9H0V0h1187.9z" fill="#f1511b"/>
      <path d="M2499.6 1187.9H1312V0h1187.6z" fill="#80cc28"/>
      <path d="M1187.9 2500H0V1312.1h1187.9z" fill="#00adef"/>
      <path d="M2499.6 2500H1312V1312.1h1187.6z" fill="#fbbc09"/>
    </svg>
  ),
  Infosys: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 15h8v30h-8z" fill="#007CC3"/>
      <path d="M25 15h8v30h-8z" fill="#007CC3"/>
      <path d="M40 15h8v30h-8z" fill="#007CC3"/>
      <path d="M55 15h8v30h-8z" fill="#007CC3"/>
      <text x="70" y="37" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="20" fill="#007CC3">infosys</text>
    </svg>
  ),
  TCS: () => (
    <svg viewBox="0 0 300 80" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="80" fill="white"/>
      <text x="10" y="58" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="52" fill="#000080" letterSpacing="-2">TCS</text>
    </svg>
  ),
  Wipro: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 10 L50 50 L70 10 L80 10 L55 58 L45 58 L20 10z" fill="#7AB800"/>
      <text x="88" y="42" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="24" fill="#3A3A3A">wipro</text>
    </svg>
  ),
  Flipkart: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="5" width="50" height="50" rx="8" fill="#2874F0"/>
      <text x="13" y="38" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="26" fill="white">F</text>
      <text x="60" y="40" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="22" fill="#2874F0">flipkart</text>
    </svg>
  ),
  Paytm: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="5" width="50" height="50" rx="8" fill="#00BAF2"/>
      <text x="8" y="40" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="24" fill="white">Pay</text>
      <text x="58" y="42" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="24" fill="#00BAF2">Paytm</text>
    </svg>
  ),
  Zomato: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="46" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="40" fill="#E23744">zomato</text>
    </svg>
  ),
  Swiggy: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="46" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="38" fill="#FC8019">swiggy</text>
    </svg>
  ),
  HDFC: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="5" width="50" height="50" rx="4" fill="#004C8F"/>
      <text x="6" y="37" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="18" fill="white">HDFC</text>
      <text x="58" y="40" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="18" fill="#004C8F">HDFC Bank</text>
    </svg>
  ),
  PhonePe: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="46" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="34" fill="#5F259F">PhonePe</text>
    </svg>
  ),
  Nykaa: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="46" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="40" fill="#FC2779">nykaa</text>
    </svg>
  ),
  Reliance: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="44" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" fill="#1B3D7B">Reliance</text>
    </svg>
  ),
  OYO: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="8" width="44" height="44" rx="4" fill="#EF1C25"/>
      <text x="5" y="40" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="26" fill="white">OYO</text>
      <text x="55" y="40" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="22" fill="#1a1a1a">OYO Rooms</text>
    </svg>
  ),
  HCL: () => (
    <svg viewBox="0 0 200 60" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="46" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="40" fill="#005F9E">HCL</text>
      <text x="95" y="46" fontFamily="Arial, sans-serif" fontWeight="500" fontSize="22" fill="#005F9E">Tech</text>
    </svg>
  ),
};

const clientNames = [
  "Google", "Microsoft", "Infosys", "Flipkart", "Paytm", "Reliance",
  "HDFC", "TCS", "Wipro", "HCL", "Nykaa", "Zomato", "Swiggy", "PhonePe", "OYO",
];

export default function Clients() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Duplicate for seamless loop
  const loopClients = [...clientNames, ...clientNames];

  return (
    <section id="clients" ref={sectionRef} className="py-20 bg-slate-50 overflow-hidden border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-3">
            Trusted Partners
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Powering growth at top companies
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Partnered with industry leaders and high-growth startups across India
          </p>
        </div>
      </div>

      {/* Scrolling marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-8 w-max animate-marquee">
          {loopClients.map((name, i) => {
            const LogoComponent = ClientLogos[name];
            return (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center px-8 py-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300 h-[72px] min-w-[160px]"
              >
                {LogoComponent ? (
                  <LogoComponent />
                ) : (
                  <span className="font-bold text-slate-700 text-lg">{name}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats below */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { label: "Industries Covered", value: "15+", desc: "From tech to healthcare to BFSI" },
            { label: "Cities Across India", value: "30+", desc: "Pan-India enterprise reach" },
            { label: "Corporate Partnerships", value: "50+", desc: "Active enterprise clients" },
          ].map((item, i) => (
            <div key={i} className="text-center p-10">
              <div className="text-4xl font-extrabold text-slate-900 mb-2">{item.value}</div>
              <div className="text-base font-semibold text-slate-700 mb-1">{item.label}</div>
              <div className="text-slate-400 text-sm">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>


    </section>
  );
}
