"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, ChevronRight } from "lucide-react";

const footerLinks = {
  Programs: [
    "Product Management",
    "Gen-AI & Data Science",
    "Strategy & Leadership",
    "FinTech & Banking",
    "Digital Marketing",
    "Operations Management",
  ],
  Company: ["About Us", "Our Team", "Careers", "Newsroom", "Case Studies", "Blog"],
  Support: ["Help Center", "Contact Us", "Partnerships", "Accredian Campus", "Alumni Network", "Privacy Policy"],
};

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) setSubscribed(true);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400">
      {/* Newsletter bar */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-bold text-lg">Stay ahead in L&D</h3>
              <p className="text-slate-500 text-sm mt-0.5">Weekly insights, program updates, and industry trends.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white font-semibold rounded-xl text-sm">
                  ✓ Subscribed!
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@company.com"
                    className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm"
                    id="footer-newsletter-input"
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors text-sm whitespace-nowrap"
                    id="footer-subscribe-btn"
                  >
                    Subscribe <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-extrabold text-base">A</span>
              </div>
              <div>
                <div className="text-white font-bold">Accredian</div>
                <div className="text-slate-500 text-xs">credentials that matter</div>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
              India's premier platform for corporate learning and development — helping high-growth companies build future-ready teams.
            </p>

            <div className="space-y-2.5 mb-7">
              {[
                { Icon: Mail, text: "enterprise@accredian.com" },
                { Icon: Phone, text: "+91-9079590745" },
                { Icon: MapPin, text: "HSR Layout, Bengaluru, Karnataka 560102" },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <Icon className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-500">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2.5">
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-slate-500 hover:text-white hover:bg-slate-700 transition-all duration-200"
                  id={`footer-social-${s.label.toLowerCase()}`}
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link, i) => (
                  <li key={i}>
                    <button
                      onClick={() => {
                        if (category === "Programs") scrollTo("accredian-edge");
                        else if (link === "Contact Us") scrollTo("contact");
                      }}
                      className="text-slate-500 hover:text-slate-200 text-sm transition-colors duration-200 text-left"
                      id={`footer-link-${link.toLowerCase().replace(/[\s&]+/g, "-")}`}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-14 pt-8 border-t border-slate-800">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            {[
              { label: "ISO 9001:2015", desc: "Quality Management" },
              { label: "IIM Nagpur", desc: "Academic Partner" },
              { label: "IIT Guwahati", desc: "Academic Partner" },
              { label: "NASSCOM", desc: "Recognized Member" },
            ].map((b, i) => (
              <div key={i} className="px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-center">
                <div className="text-slate-300 font-semibold text-xs">{b.label}</div>
                <div className="text-slate-600 text-xs mt-0.5">{b.desc}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <div>© 2024 Accredian. All rights reserved.</div>
            <div className="flex gap-5">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
                <button key={l} className="hover:text-slate-300 transition-colors">{l}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
