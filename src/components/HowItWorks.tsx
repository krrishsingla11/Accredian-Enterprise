"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery & Consultation",
    description:
      "We start with a deep-dive into your organization's goals, skill gaps, and team dynamics. Our L&D consultants conduct stakeholder interviews and analyze your current training landscape.",
    details: [
      "Free consultation call with our L&D expert",
      "Skills assessment for your team",
      "Gap analysis report",
      "Custom program recommendation",
    ],
    accent: "bg-blue-600",
    lightAccent: "bg-blue-50",
    textAccent: "text-blue-600",
    borderAccent: "border-blue-200",
  },
  {
    number: "02",
    title: "Program Design & Customization",
    description:
      "Our expert faculty and instructional designers craft a customized curriculum that aligns with your business objectives and industry context. Every module is tailored, not templated.",
    details: [
      "Select from 25+ program tracks",
      "Custom content integration",
      "Blended learning design",
      "Assessment planning",
    ],
    accent: "bg-violet-600",
    lightAccent: "bg-violet-50",
    textAccent: "text-violet-600",
    borderAccent: "border-violet-200",
  },
  {
    number: "03",
    title: "Program Delivery & Execution",
    description:
      "World-class faculty deliver live cohort sessions, supplemented by recorded content, case studies, and peer learning activities. Your dedicated success manager ensures smooth execution.",
    details: [
      "IIM/IIT expert-led live sessions",
      "Cohort-based learning groups",
      "Real world case studies",
      "Ongoing learner support",
    ],
    accent: "bg-emerald-600",
    lightAccent: "bg-emerald-50",
    textAccent: "text-emerald-600",
    borderAccent: "border-emerald-200",
  },
  {
    number: "04",
    title: "Measure Impact & Iterate",
    description:
      "Post-program, we provide comprehensive impact reports with pre/post assessments, learner feedback, and ROI analysis to demonstrate training value to leadership.",
    details: [
      "Pre & post assessment comparison",
      "Learner satisfaction surveys",
      "Manager impact interviews",
      "ROI calculation & reporting",
    ],
    accent: "bg-amber-600",
    lightAccent: "bg-amber-50",
    textAccent: "text-amber-600",
    borderAccent: "border-amber-200",
  },
];

export default function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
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

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-3">Our Process</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            A proven 4-step framework to transform your organization's learning culture
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[calc(12.5%+16px)] right-[calc(12.5%+16px)] h-px bg-slate-100 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`relative transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div
                  className={`group cursor-pointer p-6 bg-white rounded-2xl border-2 transition-all duration-300 ${
                    activeStep === i
                      ? `${step.borderAccent} shadow-lg`
                      : "border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200"
                  }`}
                  onClick={() => setActiveStep(activeStep === i ? null : i)}
                >
                  {/* Number badge */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`relative z-10 w-12 h-12 ${step.accent} rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-md`}>
                      {step.number}
                    </div>
                  </div>

                  <h3 className={`text-base font-bold mb-2.5 transition-colors duration-300 ${activeStep === i ? step.textAccent : "text-slate-900"}`}>
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Expandable details */}
                  <div className={`space-y-1.5 overflow-hidden transition-all duration-300 ${activeStep === i ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}`}>
                    {step.details.map((detail, j) => (
                      <div key={j} className={`flex items-center gap-2 text-xs text-slate-600 p-2 ${step.lightAccent} rounded-lg`}>
                        <ChevronRight className={`w-3 h-3 ${step.textAccent} flex-shrink-0`} />
                        {detail}
                      </div>
                    ))}
                  </div>

                  <div className={`mt-4 text-xs ${step.textAccent} font-medium`}>
                    {activeStep === i ? "▲ Less" : "▼ Details"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-20 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-block p-10 bg-slate-900 rounded-2xl shadow-xl max-w-2xl w-full">
            <h3 className="text-2xl font-bold text-white mb-2">Ready to transform your team?</h3>
            <p className="text-slate-400 mb-7 text-sm">Book a free 30-minute consultation with our L&D experts today.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors duration-200"
                id="how-it-works-cta-btn"
              >
                Book Free Consultation
              </button>
              <button
                onClick={() => document.getElementById("accredian-edge")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3 bg-white/8 border border-white/15 text-slate-300 hover:text-white font-semibold rounded-xl transition-colors duration-200"
                id="how-it-works-explore-btn"
              >
                Explore Programs
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
