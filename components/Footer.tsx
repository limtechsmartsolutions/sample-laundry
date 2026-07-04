"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Footer() {
  const pathname = usePathname();

  const pages = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing to our newsletter!");
  };

  return (
    <footer className="w-full bg-navy text-slate-400 py-16 px-6 md:px-12 relative overflow-hidden border-t border-slate-900">
      
      {/* Background glow decoration */}
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-primary/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Main Links Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Info & Newsletter (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <Link href="/" className="flex items-center space-x-2.5 group">
              <div className="relative w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 overflow-hidden">
                <Image
                  src="/image-logo.png"
                  alt="Launclean Logo"
                  fill
                  className="object-cover p-1.5"
                />
              </div>
              <span className="font-sans font-extrabold text-2xl text-white tracking-tight">
                Launclean
              </span>
            </Link>

            <p className="font-sans text-sm text-slate-400 mt-5 leading-relaxed max-w-sm">
              Providing hassle-free laundry services with a commitment to quality and care.
            </p>

            {/* Newsletter Subscription Box */}
            <div className="mt-8 w-full max-w-sm">
              <h3 className="font-sans font-bold text-sm text-white mb-4">
                Stay updated with our newsletter
              </h3>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="flex-1 bg-[#161F30] border border-slate-800 rounded-xl py-3 px-4 font-sans text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-dark text-white font-sans font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md active:scale-97 flex-shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links: Pages (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h3 className="font-sans font-bold text-sm text-white uppercase tracking-wider mb-6">
              Pages
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-sans text-sm w-full">
              {pages.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className={`hover:text-primary transition-colors ${
                        isActive ? "text-primary font-bold" : "text-slate-400"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs font-sans">
          <p>
            © 2026 Laundre. All rights reserved.
          </p>
          
          {/* Social Icons at bottom right */}
          <div className="flex items-center gap-5 mt-4 sm:mt-0">
            {[
              {
                name: "Facebook",
                svg: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 8H7v3h2v9h3v-9h3.615l.385-3H12V6.262c0-.738.188-1.025.864-1.025H14V2h-2.918C8.966 2 8 3.518 8 5.753V8z" />
                  </svg>
                ),
              },
              {
                name: "Twitter",
                svg: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                ),
              },
              {
                name: "Instagram",
                svg: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                ),
              },
            ].map((social, index) => (
              <a
                key={index}
                href={`#${social.name.toLowerCase()}`}
                className="hover:text-primary transition-colors text-slate-500"
                aria-label={social.name}
              >
                {social.svg}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
