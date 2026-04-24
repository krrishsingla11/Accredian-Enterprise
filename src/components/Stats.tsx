"use client";

import { useEffect, useRef, useState } from "react";
import { Users, BookOpen, Star, Building2, GraduationCap, Layers } from "lucide-react";

const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Professionals Trained",
    description: "Across top enterprises in India",
    Icon: Users,
  },
  {
    value: 200,
    suffix: "+",
    label: "Sessions Delivered",
    description: "Live and recorded learning sessions",
    Icon: BookOpen,
  },
  {
    value: 98,
    suffix: "%",
    label: "Satisfaction Rate",
    description: "From enterprise participants",
    Icon: Star,
  },
  {
    value: 50,
    suffix: "+",
    label: "Enterprise Clients",
    description: "Fortune 500 and growing startups",
    Icon: Building2,
  },
  {
    value: 100,
    suffix: "+",
    label: "Expert Faculty",
    description: "IIM, IIT, and top-tier professionals",
    Icon: GraduationCap,
  },
  {
    value: 25,
    suffix: "+",
    label: "Programs Offered",
    description: "Across domains and emerging tech",
    Icon: Layers,
  },
];

function CountUp({
  end,
  suffix,
  isVisible,
}: {
  end: number;
  suffix: string;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isVisible || startedRef.current) return;
    startedRef.current = true;
    const duration = 1800;
    const steps = 60;
    const increment = end / steps;
    const delay = duration / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.min(end, Math.round(increment * step));
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, delay);
    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <span>
      {count >= 1000 ? `${Math.floor(count / 1000)}K` : count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    // Use a small timeout as a fallback to ensure the element is in the DOM
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-3">
            Impact in Numbers
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Trusted by india's leading enterprises
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Numbers that reflect our commitment to transforming enterprise learning
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
          {stats.map((stat, i) => {
            const { Icon } = stat;
            return (
              <div
                key={i}
                className={`group bg-white p-10 hover:bg-slate-50 transition-all duration-300 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Icon */}
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-blue-600" strokeWidth={1.75} />
                </div>

                {/* Number */}
                <div className="text-4xl font-extrabold text-slate-900 mb-2 tabular-nums">
                  <CountUp end={stat.value} suffix={stat.suffix} isVisible={isVisible} />
                </div>

                {/* Label */}
                <div className="text-base font-semibold text-slate-800 mb-1">
                  {stat.label}
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm">{stat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-14 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-100 transition-all duration-200 hover:-translate-y-0.5"
            id="stats-cta-btn"
          >
            Join 50+ enterprises →
          </button>
        </div>
      </div>
    </section>
  );
}
