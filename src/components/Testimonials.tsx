"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "SVP — Learning & Development",
    company: "HDFC Bank",
    initials: "PS",
    color: "bg-blue-600",
    rating: 5,
    text: "Accredian Enterprise transformed how we think about upskilling. Their product management program was meticulously designed for our BFSI context — not off-the-shelf content. The impact on team capability has been remarkable.",
    program: "Executive Program in Product Management",
    highlight: "92% learner completion rate",
  },
  {
    id: 2,
    name: "Rajiv Kumar",
    role: "Head of Digital Transformation",
    company: "Infosys",
    initials: "RK",
    color: "bg-violet-600",
    rating: 5,
    text: "We partnered with Accredian to train 500+ engineers on Gen-AI and ML. The quality of content, the caliber of faculty, and the seamless delivery exceeded our expectations. Our teams are now building AI-powered solutions in production.",
    program: "Gen-AI & Machine Learning Program",
    highlight: "500+ engineers trained",
  },
  {
    id: 3,
    name: "Meera Nair",
    role: "Chief People Officer",
    company: "Flipkart",
    initials: "MN",
    color: "bg-emerald-600",
    rating: 5,
    text: "The real differentiator was Accredian's dedicated success manager. They handled everything — scheduling, content, assessments — so our L&D team could focus on strategic priorities. The learner NPS was 94, one of our highest ever.",
    program: "Digital Marketing & Analytics Track",
    highlight: "NPS score of 94",
  },
  {
    id: 4,
    name: "Arun Mehta",
    role: "VP — People & Culture",
    company: "Paytm",
    initials: "AM",
    color: "bg-amber-600",
    rating: 5,
    text: "What impressed me most was the data-backed approach. The CAT platform gave us visibility into exactly where our teams were struggling, and Accredian adjusted content on the fly. The ROI was clear and measurable.",
    program: "Leadership & Strategy Program",
    highlight: "3× ROI reported",
  },
  {
    id: 5,
    name: "Sunita Reddy",
    role: "Director — Talent Development",
    company: "Amazon India",
    initials: "SR",
    color: "bg-rose-600",
    rating: 5,
    text: "The IIM faculty brought academic rigor we couldn't find anywhere else, combined with practical industry case studies specific to our domain. Our managers became significantly more confident in strategic decision-making.",
    program: "Executive Leadership Program",
    highlight: "85% promotion rate post-program",
  },
  {
    id: 6,
    name: "Vikram Singh",
    role: "CTO",
    company: "Zomato",
    initials: "VS",
    color: "bg-indigo-600",
    rating: 5,
    text: "We needed to rapidly upskill our product and tech teams post IPO. Accredian delivered a comprehensive 12-week program that covered everything from strategy to execution. The cohort-based format built incredible camaraderie.",
    program: "PG in Product & Technology Management",
    highlight: "200 leaders trained in 12 weeks",
  },
];

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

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

  const navigate = (dir: "prev" | "next") => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex(prev =>
        dir === "next"
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
      setAnimating(false);
    }, 200);
  };

  useEffect(() => {
    autoRef.current = setInterval(() => navigate("next"), 7000);
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, []);

  const active = testimonials[activeIndex];

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-3">Client Success Stories</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Hear from L&D leaders who've transformed their organizations with Accredian
          </p>
        </div>

        {/* Main testimonial */}
        <div className={`mb-10 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div
            className={`bg-slate-900 rounded-2xl p-8 lg:p-12 shadow-xl transition-all duration-200 ${animating ? "opacity-50 scale-[0.99]" : "opacity-100 scale-100"}`}
          >
            <div className="grid lg:grid-cols-5 gap-10">
              {/* Quote */}
              <div className="lg:col-span-3 flex flex-col justify-center">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <blockquote className="text-xl text-slate-200 leading-relaxed mb-8 font-light">
                  "{active.text}"
                </blockquote>

                {/* Highlight badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/15 border border-blue-500/25 rounded-lg text-blue-300 text-sm font-semibold self-start">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 15l-3 3 1-4-3-2.5 4-.5L12 8l1.5 3 4 .5L15 14l1 4z"/>
                  </svg>
                  {active.highlight}
                </div>
              </div>

              {/* Author */}
              <div className="lg:col-span-2 flex flex-col justify-center">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-5">
                  <div className={`w-14 h-14 ${active.color} rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                    {active.initials}
                  </div>
                  <div>
                    <div className="text-white font-bold">{active.name}</div>
                    <div className="text-slate-400 text-sm">{active.role}</div>
                    <div className="text-blue-400 text-sm font-semibold mt-0.5">{active.company}</div>
                  </div>
                  <div className="pt-4 border-t border-slate-700">
                    <div className="text-slate-500 text-xs uppercase tracking-wider mb-1.5">Program</div>
                    <div className="text-slate-300 text-sm font-medium leading-snug">{active.program}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation + Dots */}
        <div className="flex items-center justify-center gap-5 mb-10">
          <button
            onClick={() => navigate("prev")}
            className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200 shadow-sm"
            id="testimonial-prev-btn"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`rounded-full transition-all duration-300 ${i === activeIndex ? "w-6 h-2.5 bg-blue-600" : "w-2.5 h-2.5 bg-slate-200 hover:bg-slate-300"}`}
                id={`testimonial-dot-${i}`}
              />
            ))}
          </div>

          <button
            onClick={() => navigate("next")}
            className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200 shadow-sm"
            id="testimonial-next-btn"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Thumbnail row */}
        <div className={`grid grid-cols-3 lg:grid-cols-6 gap-3 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActiveIndex(i)}
              className={`p-3 rounded-xl text-center transition-all duration-300 border ${
                i === activeIndex ? "bg-slate-50 border-slate-200 shadow-sm" : "bg-white border-slate-100 hover:border-slate-200"
              }`}
              id={`testimonial-thumb-${i}`}
            >
              <div className={`w-9 h-9 ${t.color} rounded-lg flex items-center justify-center text-white text-xs font-bold mx-auto mb-2`}>
                {t.initials}
              </div>
              <div className="text-xs font-semibold text-slate-800 leading-tight truncate">{t.name.split(" ")[0]}</div>
              <div className="text-xs text-slate-400 truncate">{t.company}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
