import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { Button } from "@/components/ui/button";
import { CalendarDays, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Travel & Visa Blog | Jazeerix",
  description: "Latest updates, guides, and travel tips for Pakistanis visiting Morocco. Expert advice on visa requirements, flight routes, and travel planning.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Morocco Travel & Visa Blog | Jazeerix",
    description: "Latest updates, guides, and travel tips for Pakistanis visiting Morocco. Expert advice on visa requirements, flight routes, and travel planning.",
    url: "/blog",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px]" />
        </div>
        <div className="container relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300 mb-6">
            <BookOpen className="h-4 w-4" /> Guides & Updates
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 text-white">
            Travel & Visa <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mx-auto">
            Expert guides, latest news, and travel tips for your Morocco journey.
          </p>
        </div>
      </section>

      <div className="container pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden flex flex-col hover:border-white/[0.12] hover:-translate-y-1 transition-all duration-500"
            >
              <div className="aspect-video w-full bg-slate-800/50 relative overflow-hidden">
                <img
                  src={post.coverImage || "https://placehold.co/600x400/0f172a/334155?text=Blog+Post"}
                  alt={post.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                  <CalendarDays className="h-4 w-4" />
                  {post.date}
                </div>
                <h2 className="text-lg font-bold text-white leading-snug line-clamp-2 group-hover:text-emerald-400 transition-colors mb-3">
                  {post.title}
                </h2>
                <p className="text-slate-400 text-sm line-clamp-3 mb-4 flex-1">
                  {post.excerpt}
                </p>
                <span className="text-emerald-400 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  Read More <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
