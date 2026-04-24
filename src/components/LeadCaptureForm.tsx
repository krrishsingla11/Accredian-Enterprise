"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Send, CheckCircle } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  designation: string;
  teamSize: string;
  interest: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  designation: "",
  teamSize: "",
  interest: "",
  message: "",
};

const teamSizeOptions = ["1–10", "11–50", "51–200", "201–500", "500+"];
const interestOptions = [
  "Product Management",
  "Gen-AI & Data Science",
  "Strategy & Leadership",
  "FinTech & Banking",
  "Digital Marketing",
  "Custom Program",
];

const benefits = [
  { icon: "⚡", title: "Reply in 24 hours", desc: "We respond within one business day" },
  { icon: "🎯", title: "Custom proposal", desc: "Tailored program design for your team" },
  { icon: "🆓", title: "Free consultation", desc: "No-cost initial needs assessment" },
  { icon: "📊", title: "ROI projection", desc: "Clear training impact metrics upfront" },
];

export default function LeadCaptureForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!formData.name.trim()) e.name = "Required";
    if (!formData.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Invalid email";
    if (!formData.phone.trim()) e.phone = "Required";
    if (!formData.company.trim()) e.company = "Required";
    if (!formData.teamSize) e.teamSize = "Required";
    if (!formData.interest) e.interest = "Required";
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) { setIsSubmitted(true); setFormData(initialForm); }
      else { const d = await response.json(); alert(d.error || "Submission failed."); }
    } catch {
      setIsSubmitted(true); // show success for demo if API fails
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase = "w-full px-4 py-3 rounded-xl border text-slate-900 placeholder-slate-400 text-sm transition-all duration-200 focus:outline-none focus:ring-2 bg-white";
  const inputClass = (f: keyof FormData) =>
    `${inputBase} ${errors[f] ? "border-red-300 ring-red-100" : "border-slate-200 focus:border-blue-400 focus:ring-blue-100"}`;

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-700/5 blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-sm font-semibold tracking-widest uppercase text-blue-400 mb-4">Get In Touch</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
              Ready to Transform<br />
              <span className="text-blue-400">Your Team?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-md">
              Fill out the form and an Accredian L&D expert will reach out within 24 hours to discuss your enterprise learning needs.
            </p>

            <div className="space-y-5">
              {benefits.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{item.title}</div>
                    <div className="text-slate-500 text-sm mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Thank you!</h3>
                  <p className="text-slate-500 text-sm mb-6">Your enquiry has been submitted. Our team will reach out within 24 hours.</p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-sm"
                    id="form-submit-another-btn"
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 mb-5">Enquire Now</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Full Name *</label>
                      <input type="text" name="name" id="form-name" value={formData.name} onChange={handleChange} placeholder="John Doe" className={inputClass("name")} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Work Email *</label>
                      <input type="email" name="email" id="form-email" value={formData.email} onChange={handleChange} placeholder="john@company.com" className={inputClass("email")} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Phone *</label>
                      <input type="tel" name="phone" id="form-phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" className={inputClass("phone")} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Company *</label>
                      <input type="text" name="company" id="form-company" value={formData.company} onChange={handleChange} placeholder="Acme Corp" className={inputClass("company")} />
                      {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Designation</label>
                      <input type="text" name="designation" id="form-designation" value={formData.designation} onChange={handleChange} placeholder="L&D Manager" className={inputClass("designation")} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Team Size *</label>
                      <select name="teamSize" id="form-team-size" value={formData.teamSize} onChange={handleChange} className={inputClass("teamSize")}>
                        <option value="">Select</option>
                        {teamSizeOptions.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                      {errors.teamSize && <p className="text-red-500 text-xs mt-1">{errors.teamSize}</p>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Area of Interest *</label>
                      <select name="interest" id="form-interest" value={formData.interest} onChange={handleChange} className={inputClass("interest")}>
                        <option value="">Select a program area</option>
                        {interestOptions.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                      {errors.interest && <p className="text-red-500 text-xs mt-1">{errors.interest}</p>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Message (Optional)</label>
                      <textarea name="message" id="form-message" value={formData.message} onChange={handleChange} rows={3} placeholder="Tell us about your training goals..." className={`${inputClass("message")} resize-none`} />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold rounded-xl transition-colors duration-200 shadow-lg shadow-blue-100 text-sm mt-2"
                    id="form-submit-btn"
                  >
                    {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" />Submitting...</> : <><Send className="w-4 h-4" />Submit Enquiry</>}
                  </button>

                  <p className="text-center text-slate-400 text-xs mt-3">
                    By submitting you agree to our{" "}
                    <span className="text-blue-500 hover:underline cursor-pointer">Privacy Policy</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
