"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let targets: NodeListOf<Element> = document.querySelectorAll(".reveal-placeholder");

    const runObserver = () => {
      // Target: sections, layout divs, cards, text, and photos
      targets = document.querySelectorAll(
        "section, h1, h2, h3, .grid > div, [class*='relative w-'], [class*='relative h-'], .reveal-item"
      );

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              if (observer) observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      targets.forEach((target) => {
        if (!target.classList.contains("revealed")) {
          target.classList.add("reveal-item");
          if (observer) observer.observe(target);
        }
      });
    };

    const timeoutId = setTimeout(runObserver, 150);

    return () => {
      clearTimeout(timeoutId);
      if (observer) {
        targets.forEach((target) => {
          if (observer) observer.unobserve(target);
        });
        observer.disconnect();
      }
    };
  }, [pathname]);

  return null;
}
