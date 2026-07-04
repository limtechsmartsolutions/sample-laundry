"use client";

import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blogData";

export default function Blog() {
  return (
    <section className="w-full bg-slate-light py-20 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-16">
          <h2 className="font-sans text-xs font-bold text-primary uppercase tracking-widest">
            Resources &amp; Insights
          </h2>
          <p className="font-sans text-3xl sm:text-4xl font-extrabold text-navy mt-3 leading-tight">
            Pro garment care insights
          </p>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
            Read our professional advice on fiber preservation, eco-safe spot cleaning, and general laundry hacks.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {blogPosts.map((post, idx) => (
            <Link
              key={idx}
              href={`/blog/${post.slug}`}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col hover:-translate-y-1 block cursor-pointer"
            >
              {/* Card Image Container */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                
                {/* Float Category Badge */}
                <div className="absolute top-4 left-4 bg-primary text-white font-sans text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
                  {post.category}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                
                <div>
                  {/* Article Date */}
                  <span className="font-sans text-xs font-bold text-slate-400">
                    {post.date}
                  </span>

                  {/* Article Title */}
                  <h3 className="font-sans font-extrabold text-lg sm:text-xl text-navy mt-3 group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>

                  {/* Article Description */}
                  <p className="font-sans text-xs sm:text-sm text-slate-500 mt-3 leading-relaxed">
                    {post.description}
                  </p>
                </div>

                {/* Read More Link Visual */}
                <div className="mt-8 pt-4 border-t border-slate-50">
                  <div
                    className="inline-flex items-center gap-2 font-sans text-sm font-bold text-primary group-hover:text-primary-dark transition-colors"
                  >
                    <span>View Full Post</span>
                    <span className="transform group-hover:translate-x-1.5 transition-transform duration-200">
                      →
                    </span>
                  </div>
                </div>

              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
