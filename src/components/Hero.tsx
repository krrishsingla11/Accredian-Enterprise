"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, TrendingUp, Users, BookOpen, ArrowRight } from "lucide-react";

const heroStats = [
  { value: "10K+", label: "Professionals Trained" },
  { value: "200+", label: "Sessions Delivered" },
  { value: "98%", label: "Satisfaction Rate" },
];

const trustedBy = ["Google", "Microsoft", "Infosys", "TCS", "Amazon"];

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900"
    >
      {/* Background */}
      <div className="absolute inset-0">
        {/* Subtle gradient orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-700/10 blur-[100px]" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-300 text-sm font-medium">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
              Enterprise Learning Solutions
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
                Next-Gen{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                  Expertise
                </span>
              </h1>
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
                For Your Enterprise
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
              Cultivate high-performance teams through expert learning. 
              Transform your workforce with tailored, industry-leading training programs.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => scrollToSection("contact")}
                className="group flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-900/30 transition-all duration-200"
                id="hero-enquire-btn"
              >
                Enquire Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="flex items-center justify-center gap-2 px-7 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all duration-200"
                id="hero-learn-more-btn"
              >
                See How It Works
              </button>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-10 pt-4 border-t border-white/10">
              {heroStats.map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Trusted by */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-slate-500 text-sm font-medium">Trusted by</span>
              <div className="flex items-center gap-3 flex-wrap">
                {trustedBy.map((co, i) => (
                  <span key={i} className="text-slate-300 text-sm font-semibold bg-white/5 px-3 py-1 rounded-lg border border-white/10">
                    {co}
                  </span>
                ))}
                <span className="text-slate-500 text-sm">+ more</span>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Card */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/60 rounded-2xl p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">Learning Analytics</div>
                        <div className="text-slate-400 text-xs">Real-time progress tracking</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                      Live
                    </div>
                  </div>

                  {/* Progress bars */}
                  <div className="space-y-4">
                    {[
                      { label: "Product Management", progress: 92, color: "bg-blue-500" },
                      { label: "Gen-AI & Machine Learning", progress: 87, color: "bg-violet-500" },
                      { label: "Leadership Skills", progress: 95, color: "bg-emerald-500" },
                      { label: "Digital Marketing", progress: 78, color: "bg-amber-500" },
                    ].map((item, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-300">{item.label}</span>
                          <span className="text-white font-semibold">{item.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                            style={{ width: isVisible ? `${item.progress}%` : "0%" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <Users className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <div>
                      <div className="text-emerald-300 text-sm font-medium">5,000+ Active Learners</div>
                      <div className="text-emerald-400/60 text-xs">Across 50+ enterprise clients</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -top-5 -right-5 bg-white rounded-2xl p-4 shadow-2xl border border-slate-100 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-sm">200+</div>
                    <div className="text-slate-400 text-xs">Sessions</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-4 shadow-2xl border border-slate-100 animate-float" style={{ animationDelay: "1.5s" }}>
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2">
                    {["#3B82F6", "#8B5CF6", "#10B981"].map((color, i) => (
                      <div key={i} className="w-7 h-7 rounded-full border-2 border-white flex-shrink-0" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-xs">10K+ Trained</div>
                    <div className="text-emerald-500 text-xs font-medium">↑ 32% this year</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full block">
          <path d="M0 60L1440 60L1440 15C1200 55 900 0 720 15C540 30 240 55 0 15L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
