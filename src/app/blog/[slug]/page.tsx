import { getPostBySlug, getAllPosts } from "@/lib/blog";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CalendarDays, ArrowRight, MessageCircle, Clock, Tag } from "lucide-react";
import { siteConfig } from "@/config/site";

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Jazeerix Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${slug}`,
      images: [
        {
          url: post.coverImage || siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      publishedTime: post.date,
      authors: ["Jazeerix Team"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage || siteConfig.ogImage],
    },
  };
}

import { JsonLd } from "@/components/seo/JsonLd";
import type { WithContext, Article, BreadcrumbList } from "schema-dts";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

function getReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingTime = getReadingTime(post.content);

  const jsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage || siteConfig.ogImage,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "Jazeerix Team",
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${slug}`,
    },
  };

  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteConfig.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteConfig.url}/blog/${slug}`,
      },
    ],
  };

  return (
    <div className="bg-slate-950 min-h-screen">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <article className="container max-w-3xl pt-28 pb-20">
        <Link href="/blog">
          <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all text-slate-500 hover:text-emerald-400">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
          </Button>
        </Link>
        
        <header className="mb-12">
          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-5">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {readingTime} min read
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-lg text-slate-400 leading-relaxed mb-6">
            {post.excerpt}
          </p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <Tag className="h-4 w-4 text-slate-500" />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Cover image */}
          {post.coverImage && (
            <div className="rounded-2xl overflow-hidden border border-white/[0.06]">
              <img src={post.coverImage} alt={post.title} className="w-full h-auto object-cover" />
            </div>
          )}
        </header>

        {/* Divider */}
        <div className="border-t border-white/[0.06] mb-12" />

        {/* Article content */}
        <div className="prose prose-lg prose-invert max-w-none
          prose-headings:font-bold prose-headings:text-white prose-headings:tracking-tight
          prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-white/[0.06]
          prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-slate-300 prose-p:leading-relaxed prose-p:mb-5
          prose-a:text-emerald-400 prose-a:underline-offset-4 prose-a:decoration-emerald-400/30 hover:prose-a:decoration-emerald-400
          prose-strong:text-white prose-strong:font-semibold
          prose-li:text-slate-300 prose-li:leading-relaxed prose-li:my-1
          prose-ol:my-4 prose-ul:my-4
          prose-hr:border-white/[0.06]
          prose-blockquote:border-l-emerald-500/50 prose-blockquote:bg-emerald-500/5 prose-blockquote:rounded-r-xl prose-blockquote:py-1 prose-blockquote:px-6 prose-blockquote:text-slate-400 prose-blockquote:not-italic
          prose-code:text-emerald-300 prose-code:bg-white/[0.06] prose-code:rounded-md prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-slate-900/80 prose-pre:border prose-pre:border-white/[0.06] prose-pre:rounded-xl
          prose-img:rounded-xl prose-img:border prose-img:border-white/[0.06]
          prose-table:border-collapse
          prose-th:border prose-th:border-white/10 prose-th:bg-white/[0.04] prose-th:px-4 prose-th:py-2 prose-th:text-white
          prose-td:border prose-td:border-white/10 prose-td:px-4 prose-td:py-2
        ">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>

        {/* CTA Section */}
        <div className="mt-16 border-t border-white/[0.06] pt-10">
          <div className="relative rounded-3xl overflow-hidden p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-emerald-800" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="relative z-10 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Need help with your visa?</h3>
              <p className="text-emerald-100/80 mb-6">
                Don&apos;t risk rejection. Let our experts handle your Morocco visa application.
              </p>
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 rounded-full px-8 py-7 text-lg font-bold shadow-2xl group">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

