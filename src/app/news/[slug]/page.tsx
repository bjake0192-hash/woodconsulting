import { extractHeadings, getPostData, getRelatedPosts, getSortedPostsData, slugifyHeading } from "@/lib/blog";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, RefreshCw, User, BadgeCheck } from "lucide-react";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostData(slug);
  if (!post) {
    return { title: "Article Not Found", robots: { index: false, follow: true } };
  }
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      ...(post.image ? { images: [{ url: post.image }] } : {}),
    },
  };
}

function nodeToText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  // React element
  const element = node as { props?: { children?: ReactNode } };
  if (element.props?.children) return nodeToText(element.props.children);
  return "";
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostData(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.content || "");
  const relatedPosts = getRelatedPosts(post.slug, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { "@type": "Organization", name: post.author || "Riskwood Team" },
    publisher: {
      "@type": "Organization",
      name: "Riskwood Consulting Ltd",
      logo: { "@type": "ImageObject", url: "https://riskwood.co.uk/rw-2.png" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://riskwood.co.uk/news/${post.slug}` },
    ...(post.image
      ? { image: [post.image.startsWith("http") ? post.image : `https://riskwood.co.uk${post.image}`] }
      : {}),
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center pt-8 md:pt-12 pb-24 px-6 relative bg-slate-50">
      <JsonLd data={articleJsonLd} />
      <div className="max-w-3xl w-full z-10">
        <Link href="/news" className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          Back to Resources
        </Link>

        {post.image && (
          <div className="w-full h-64 md:h-96 relative rounded-3xl overflow-hidden mb-10 shadow-sm border border-slate-200">
            <Image src={post.image} alt={post.title} fill className="object-cover" unoptimized />
          </div>
        )}

        {post.category && (
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-[10px] font-bold uppercase tracking-wider text-accent mb-5">
            {post.category}
          </span>
        )}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-b border-slate-200 pb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-accent" />
            Published {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          {post.updated && (
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-accent" />
              Updated {new Date(post.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          )}
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-accent" />
            {post.author || "Riskwood Team"}
          </div>
          {post.reviewer && (
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-accent" />
              {post.reviewer}
            </div>
          )}
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-primary leading-tight mb-10 tracking-tight">
          {post.title}
        </h1>

        {headings.length >= 3 && (
          <nav aria-label="Table of contents" className="bg-white border border-slate-200 rounded-2xl p-6 mb-10 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-4">Contents</p>
            <ul className="grid gap-2">
              {headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:text-primary prose-a:text-accent prose-a:font-bold hover:prose-a:text-primary prose-img:rounded-xl">
          <ReactMarkdown
            components={{
              h2: ({ children }) => <h2 id={slugifyHeading(nodeToText(children))}>{children}</h2>,
            }}
          >
            {post.content || ""}
          </ReactMarkdown>
        </div>

        {/* Relevant services */}
        {post.serviceLinks && post.serviceLinks.length > 0 && (
          <div className="mt-14 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-lg font-black text-primary tracking-tight mb-5">How Riskwood can help</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {post.serviceLinks.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-5 py-4 hover:border-accent/50 hover:shadow-sm transition-all"
                >
                  <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors">{s.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 group-hover:text-accent group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related reading */}
        {relatedPosts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-black text-primary tracking-tight mb-5">Related reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPosts.map((r) => (
                <Link
                  key={r.slug}
                  href={`/news/${r.slug}`}
                  className="group bg-white border border-slate-200 rounded-2xl p-5 hover:border-accent/40 hover:shadow-sm transition-all flex flex-col"
                >
                  {r.category && (
                    <span className="text-[9px] font-black uppercase tracking-widest text-accent mb-2">{r.category}</span>
                  )}
                  <span className="text-sm font-bold text-primary leading-snug group-hover:text-accent transition-colors">{r.title}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Enquiry CTA */}
      <div className="max-w-3xl w-full mt-16 z-10">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 text-center">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-4 relative z-10">
            Not sure which accreditation your business needs?
          </h2>
          <p className="text-white/70 mb-8 leading-relaxed relative z-10">
            Tell us about your business and we&apos;ll help you understand the requirements and the support available.
          </p>
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 bg-accent text-white hover:bg-accent/90 transition-all px-8 py-4 rounded-lg text-sm font-bold uppercase tracking-wider group"
          >
            Speak to Riskwood
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
