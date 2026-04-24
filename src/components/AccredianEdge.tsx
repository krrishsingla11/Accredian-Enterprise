"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, ChevronRight } from "lucide-react";

const programs = [
  {
    id: "product-management",
    category: "Product Management",
    color: "bg-blue-600",
    lightColor: "bg-blue-50",
    activeText: "text-blue-600",
    activeBorder: "border-blue-600",
    dotColor: "bg-blue-500",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    courses: [
      { title: "Executive Program in Product Management", duration: "24 weeks", level: "Advanced", highlights: ["IIM Faculty", "Live sessions", "Capstone Project"] },
      { title: "PG Certificate in Product Management", duration: "16 weeks", level: "Intermediate", highlights: ["Industry Mentors", "Case Studies", "Placement Support"] },
      { title: "Product Management Foundation", duration: "8 weeks", level: "Beginner", highlights: ["Self-paced", "Certification", "Community Access"] },
    ],
  },
  {
    id: "gen-ai",
    category: "Gen-AI & Data Science",
    color: "bg-violet-600",
    lightColor: "bg-violet-50",
    activeText: "text-violet-600",
    activeBorder: "border-violet-600",
    dotColor: "bg-violet-500",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a10 10 0 1 1 0 20"/><path d="M12 8v4l2 2"/><circle cx="12" cy="12" r="1"/>
      </svg>
    ),
    courses: [
      { title: "Professional Certificate in Gen-AI", duration: "20 weeks", level: "Advanced", highlights: ["IIT Faculty", "Real Projects", "AI Tool mastery"] },
      { title: "Executive Program in Data Science", duration: "24 weeks", level: "Advanced", highlights: ["IIM Collaboration", "ML + DL", "Industry Projects"] },
      { title: "Gen-AI for Business Leaders", duration: "6 weeks", level: "Beginner", highlights: ["No-code", "Business Use Cases", "Strategy Framework"] },
    ],
  },
  {
    id: "strategy",
    category: "Strategy & Leadership",
    color: "bg-emerald-600",
    lightColor: "bg-emerald-50",
    activeText: "text-emerald-600",
    activeBorder: "border-emerald-600",
    dotColor: "bg-emerald-500",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
    courses: [
      { title: "Executive Leadership Program", duration: "12 weeks", level: "Advanced", highlights: ["CEO Mentors", "Strategy Lab", "Global Perspective"] },
      { title: "Business Strategy Certificate", duration: "10 weeks", level: "Intermediate", highlights: ["Case-based", "Frameworks", "Peer Learning"] },
      { title: "First-time Manager Program", duration: "8 weeks", level: "Beginner", highlights: ["Coaching", "Team Dynamics", "Practical Tools"] },
    ],
  },
  {
    id: "fintech",
    category: "FinTech & Banking",
    color: "bg-amber-600",
    lightColor: "bg-amber-50",
    activeText: "text-amber-600",
    activeBorder: "border-amber-600",
    dotColor: "bg-amber-500",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
    courses: [
      { title: "PG in FinTech & Financial Services", duration: "20 weeks", level: "Advanced", highlights: ["Industry Partners", "Payment Tech", "Blockchain"] },
      { title: "Digital Banking & BFSI Transformation", duration: "12 weeks", level: "Intermediate", highlights: ["Live Projects", "RBI Frameworks", "Open Banking"] },
      { title: "Investment Analytics Bootcamp", duration: "6 weeks", level: "Beginner", highlights: ["Market Analysis", "Portfolio Mgmt", "Tools"] },
    ],
  },
  {
    id: "marketing",
    category: "Digital Marketing",
    color: "bg-rose-600",
    lightColor: "bg-rose-50",
    activeText: "text-rose-600",
    activeBorder: "border-rose-600",
    dotColor: "bg-rose-500",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    courses: [
      { title: "Executive Program in Digital Marketing", duration: "16 weeks", level: "Advanced", highlights: ["Google Certified", "Meta Ads", "Analytics"] },
      { title: "Growth Marketing Bootcamp", duration: "8 weeks", level: "Intermediate", highlights: ["Performance Mktg", "SEO/SEM", "CRO"] },
      { title: "Brand Management Fundamentals", duration: "6 weeks", level: "Beginner", highlights: ["Storytelling", "Content Strategy", "Social"] },
    ],
  },
];

const levelColors: Record<string, string> = {
  Advanced: "bg-slate-100 text-slate-600",
  Intermediate: "bg-slate-100 text-slate-600",
  Beginner: "bg-slate-100 text-slate-600",
};

export default function AccredianEdge() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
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

  const activeProgram = programs[activeTab];

  return (
    <section id="accredian-edge" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-3">Programs Portfolio</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            The Accredian Edge
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            World-class programs crafted with IIM & IIT faculty, designed for high-impact enterprise outcomes
          </p>
        </div>

        {/* Category Tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {programs.map((program, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeTab === i
                  ? `${program.color} text-white border-transparent shadow-md`
                  : `bg-white ${program.activeText} border-slate-200 hover:bg-slate-50`
              }`}
              id={`program-tab-${program.id}`}
            >
              <span className={activeTab === i ? "text-white" : program.activeText}>
                {program.icon}
              </span>
              {program.category}
            </button>
          ))}
        </div>

        {/* Course Cards */}
        <div className={`grid md:grid-cols-3 gap-6 transition-all duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`} key={activeTab}>
          {activeProgram.courses.map((course, i) => (
            <div
              key={i}
              className={`group relative p-6 bg-white rounded-2xl border-2 border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-300 hover:-translate-y-1`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Level badge */}
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 ${activeProgram.lightColor} ${activeProgram.activeText} rounded-full text-xs font-semibold mb-4`}>
                <span className={`w-1.5 h-1.5 ${activeProgram.dotColor} rounded-full`} />
                {course.level}
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                {course.title}
              </h3>

              <div className="flex items-center gap-2 text-slate-400 text-sm mb-5">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>{course.duration}</span>
              </div>

              <div className="space-y-2 mb-6">
                {course.highlights.map((highlight, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 ${activeProgram.activeText} flex-shrink-0`} />
                    <span className="text-slate-600 text-sm">{highlight}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full flex items-center justify-center gap-2 py-3 ${activeProgram.color} text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-200 text-sm`}
                id={`course-enroll-${i}`}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Enroll Now
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom features */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-y md:divide-y-0 divide-slate-100 bg-slate-900 rounded-2xl overflow-hidden transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {[
            { icon: "🏛️", label: "IIM/IIT Faculty", desc: "Top-tier professors" },
            { icon: "💼", label: "Industry Projects", desc: "Real-world experience" },
            { icon: "📜", label: "Certifications", desc: "Globally recognized" },
            { icon: "🎯", label: "Job Assistance", desc: "Career support" },
          ].map((item, i) => (
            <div key={i} className="p-8 text-center">
              <div className="text-2xl mb-3">{item.icon}</div>
              <div className="text-white font-semibold text-sm">{item.label}</div>
              <div className="text-slate-400 text-xs mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
