"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    id: "q1",
    question: "What types of organizations does Accredian Enterprise work with?",
    answer:
      "We work with a wide range of organizations — from early-stage startups to Fortune 500 companies. Our clients span across BFSI, IT & technology, e-commerce, manufacturing, healthcare, and more. Whether you have a team of 20 or 2,000, we can tailor a program for you.",
  },
  {
    id: "q2",
    question: "How long does it take to set up an enterprise learning program?",
    answer:
      "Typically, we can launch a customized program within 2–4 weeks of your initial consultation. This includes needs assessment, curriculum design, faculty briefing, and platform setup. We also offer a fast-track option for urgent training requirements that can be deployed within 7 days.",
  },
  {
    id: "q3",
    question: "Can we customize the curriculum to match our specific industry or tech stack?",
    answer:
      "Absolutely. Customization is at the core of what we do. Our instructional designers and faculty work closely with your L&D team to integrate company-specific case studies, tools, processes, and terminology. We can also include your internal subject matter experts as guest speakers.",
  },
  {
    id: "q4",
    question: "What is the mode of delivery — online, in-person, or hybrid?",
    answer:
      "We offer all three modes based on your preference. Our most popular format is a blended learning approach that combines live instructor-led online sessions (2–3 hours per week) with self-paced recorded modules, assignments, and group projects. In-person workshops can also be arranged in select cities.",
  },
  {
    id: "q5",
    question: "How does Accredian measure the ROI of training?",
    answer:
      "We use our proprietary CAT (Corporate Assessment Technology) platform to track learner progress, engagement, and performance before, during, and after training. Clients receive a detailed impact report that includes pre/post skill scores, completion rates, learner NPS, and qualitative feedback from managers.",
  },
  {
    id: "q6",
    question: "Do you offer completion certificates? Are they recognized?",
    answer:
      "Yes. All Accredian Enterprise programs come with co-branded certificates from Accredian and, where applicable, our academic partners (IIM Nagpur, IIT Guwahati, etc.). These certificates are recognized in the industry and can be shared on LinkedIn and professional profiles.",
  },
  {
    id: "q7",
    question: "What support is available for learners during the program?",
    answer:
      "Learners have access to live doubt-clearing sessions, 1:1 mentoring with industry experts, peer cohort communities, and a learning management system (LMS) available 24/7. Your dedicated success manager ensures any issues are resolved promptly.",
  },
  {
    id: "q8",
    question: "What is the pricing model?",
    answer:
      "Pricing is customized based on team size, program duration, and the level of customization required. We offer both per-seat and enterprise-wide licensing models. Contact us for a personalized quote — we also offer volume discounts for large cohorts and multi-program bundles.",
  },
];

export default function FAQs() {
  const [isVisible, setIsVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>("q1");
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
    <section id="faqs" ref={sectionRef} className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-3">Common Questions</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Everything you need to know about partnering with Accredian Enterprise
          </p>
        </div>

        {/* FAQ Accordion */}
        <div
          className={`space-y-2 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {faqs.map((faq, i) => (
            <div
              key={faq.id}
              className={`bg-white rounded-xl border overflow-hidden transition-all duration-300 ${
                openFaq === faq.id ? "border-blue-200 shadow-md" : "border-slate-100 shadow-sm hover:border-slate-200"
              }`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                id={`faq-toggle-${faq.id}`}
                aria-expanded={openFaq === faq.id}
              >
                <div className="flex items-start gap-4 flex-1">
                  <span
                    className={`flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold mt-0.5 transition-colors duration-200 ${
                      openFaq === faq.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`font-semibold text-sm leading-snug transition-colors duration-200 ${openFaq === faq.id ? "text-blue-600" : "text-slate-800"}`}>
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`flex-shrink-0 ml-4 w-4 h-4 transition-all duration-300 ${
                    openFaq === faq.id ? "text-blue-600 rotate-180" : "text-slate-400"
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${openFaq === faq.id ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <p className="px-6 pb-5 pl-16 text-slate-500 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className={`text-center mt-12 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Still have questions?</h3>
            <p className="text-slate-400 text-sm mb-6">
              Our L&D consultants are happy to answer any specific questions about your enterprise needs.
            </p>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200 text-sm shadow-md shadow-blue-100"
              id="faq-contact-btn"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
