"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-md py-3" 
        : "bg-white border-b border-slate-100 py-4"
    } px-6 md:px-12`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Brand Logo */}
        <Link href="/" className="flex items-center space-x-2.5 group">
          <div className="relative w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
            <Image
              src="/image-logo.png"
              alt="Launclean Logo"
              fill
              className="object-cover p-1.5"
            />
          </div>
          <span className="font-sans font-extrabold text-2xl text-navy tracking-tight group-hover:text-primary transition-colors">
            Launclean
          </span>
        </Link>

        {/* Desktop Menu links */}
        <nav className="hidden md:flex items-center space-x-10">
          {links.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`font-sans text-sm font-semibold transition-colors relative py-1 ${
                  isActive ? "text-primary" : "text-slate-600 hover:text-primary"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/book-now"
            className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-full font-sans text-sm transition-all duration-300 hover:scale-102 hover:shadow-lg hover:shadow-primary/10"
          >
            Book now
          </Link>
        </div>

        {/* Mobile Hamburger toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-600 hover:text-primary focus:outline-none p-2"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? (
              <svg className="w-6.5 h-6.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6.5 h-6.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 md:hidden z-40 transition-all duration-300 shadow-xl">
          <nav className="flex flex-col py-6 px-8 space-y-4">
            {links.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-sans text-base font-bold py-2 border-b border-slate-50 last:border-0 transition-colors ${
                    isActive ? "text-primary" : "text-slate-700 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/book-now"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-6 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-full font-sans text-sm block mt-4"
            >
              Book now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
