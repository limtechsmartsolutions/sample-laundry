import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, getPostBySlug } from "@/lib/blogData";
import { notFound } from "next/navigation";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return blogPosts.map((p) => ({
    slug: p.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-1">
        
        {/* Blog Post Header Section */}
        <section className="w-full bg-[#0F172A] text-white pt-16 pb-12 px-6 md:px-12 relative overflow-hidden">
          <div className="max-w-4xl mx-auto flex flex-col">
            
            {/* Meta category & date info */}
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-primary text-white font-sans text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
                {post.category}
              </span>
              <span className="font-sans text-xs text-slate-400 font-bold">
                {post.date}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
              {post.title}
            </h1>
            
            {/* Subtitle description */}
            <p className="font-sans text-sm sm:text-base text-slate-400 mt-6 leading-relaxed max-w-3xl">
              {post.description}
            </p>
            
          </div>
        </section>

        {/* Blog Post Content Section */}
        <section className="w-full py-12 px-6 md:px-12 bg-white">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            
            {/* Hero Image */}
            <div className="relative w-full aspect-[16/9] rounded-[32px] overflow-hidden border border-slate-100 shadow-xl bg-slate-50">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 800px"
              />
            </div>

            {/* Paragraph blocks */}
            <div className="flex flex-col gap-6 font-sans text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
              {post.content.map((paragraph, index) => (
                <p key={index} className="first-letter:text-3xl first-letter:font-extrabold first-letter:text-primary first-letter:mr-1 first-letter:float-left first-letter:line-height-1 [&:not(:first-child)]:first-letter:text-base [&:not(:first-child)]:first-letter:font-normal [&:not(:first-child)]:first-letter:text-slate-600 [&:not(:first-child)]:first-letter:float-none">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Back button */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 font-sans text-sm font-bold text-primary hover:text-primary-dark transition-colors"
              >
                ← Back to Blog
              </Link>

              <Link
                href="/book-now"
                className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-full font-sans text-xs transition-all duration-300 shadow-md"
              >
                Schedule service
              </Link>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
