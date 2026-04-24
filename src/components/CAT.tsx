"use client";

import { useEffect, useRef, useState } from "react";

const catFeatures = [
  {
    id: 0,
    title: "Custom Assessment Technology",
    description:
      "AI-driven skill assessments tailored to your organization's needs. Identify gaps, benchmark performance, and build targeted learning paths.",
    benefits: [
      "Pre & post training assessments",
      "Skill gap analysis reports",
      "Benchmarking vs industry standards",
      "Manager dashboards",
    ],
    accent: "bg-blue-600",
    lightAccent: "bg-blue-50",
    textAccent: "text-blue-600",
    borderAccent: "border-blue-200",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
  },
  {
    id: 1,
    title: "Learning Analytics Dashboard",
    description:
      "Real-time visibility into learner progress, engagement, and performance outcomes. Make data-driven L&D decisions with confidence.",
    benefits: [
      "Real-time learner tracking",
      "Completion & engagement metrics",
      "Return on training investment",
      "Exportable board-ready reports",
    ],
    accent: "bg-violet-600",
    lightAccent: "bg-violet-50",
    textAccent: "text-violet-600",
    borderAccent: "border-violet-200",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Dedicated Success Manager",
    description:
      "A dedicated L&D success manager who coordinates program delivery, handles scheduling, and ensures your training goals are consistently met.",
    benefits: [
      "Single point of contact",
      "Program coordination",
      "Content customization support",
      "Regular progress reviews",
    ],
    accent: "bg-emerald-600",
    lightAccent: "bg-emerald-50",
    textAccent: "text-emerald-600",
    borderAccent: "border-emerald-200",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
];

export default function CAT() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % catFeatures.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const active = catFeatures[activeFeature];

  return (
    <section id="cat" ref={sectionRef} className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-3">Technology Platform</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            The Accredian <span className="text-blue-600">CAT</span> Platform
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            <strong className="text-slate-700">Corporate Assessment Technology</strong> — a proprietary platform built for measurable enterprise learning outcomes
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: feature list */}
          <div className={`space-y-3 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            {catFeatures.map((feature, i) => (
              <button
                key={i}
                onClick={() => setActiveFeature(i)}
                className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-300 ${
                  activeFeature === i
                    ? `bg-white ${feature.borderAccent} shadow-md`
                    : "bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm"
                }`}
                id={`cat-feature-${i}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      activeFeature === i ? `${feature.accent} text-white` : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {feature.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold text-sm transition-colors duration-200 ${activeFeature === i ? feature.textAccent : "text-slate-800"}`}>
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed line-clamp-2">
                      {feature.description}
                    </p>
                  </div>
                  {/* Progress bar */}
                  {activeFeature === i && (
                    <div className="flex-shrink-0 w-1 self-stretch rounded-full overflow-hidden bg-slate-100">
                      <div
                        key={activeFeature}
                        className={`w-full ${feature.accent} rounded-full`}
                        style={{ height: "100%", animation: "fillDown 4.5s linear forwards" }}
                      />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Right: detail panel */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            key={activeFeature}
          >
            <div className="bg-slate-900 rounded-2xl p-8 shadow-xl">
              <div className={`w-12 h-12 ${active.accent} rounded-xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                {active.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{active.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-7">{active.description}</p>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">Key capabilities</p>
                {active.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg">
                    <div className={`w-1.5 h-1.5 ${active.accent} rounded-full flex-shrink-0`} />
                    <span className="text-slate-300 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className={`w-full mt-7 py-3 ${active.accent} text-white font-semibold rounded-xl hover:opacity-90 transition-opacity text-sm`}
                id="cat-learn-more-btn"
              >
                Learn About CAT Platform →
              </button>
            </div>
          </div>
        </div>
      </div>


    </section>
  );
}
