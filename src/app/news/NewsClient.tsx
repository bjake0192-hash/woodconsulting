"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import { BlogPost } from "@/lib/blog";

export default function NewsClient({ blogPosts }: { blogPosts: BlogPost[] }) {
  const categories = [
    "All",
    ...Array.from(new Set(blogPosts.map((p) => p.category).filter(Boolean) as string[])),
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen w-full flex flex-col items-center pt-8 md:pt-12 pb-24 px-6 relative overflow-hidden bg-slate-50">
      {/* Premium Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(7,30,70,0.03),transparent_40%)] pointer-events-none" />
      
      <div className="max-w-7xl w-full z-10">
        <div className="text-center mb-16">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-3">Resources</p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black tracking-tight mb-6 text-primary"
          >
            ISO, Accreditation &amp; Compliance Guides
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base leading-relaxed"
          >
            Plain-English guides to ISO certification, contractor accreditations 
            and compliance, written to help UK businesses understand what they need.
          </motion.p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6 border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-black text-primary">Riskwood Insights</h2>
            <span className="px-3 py-1 rounded-full bg-accent/10 text-[10px] font-bold uppercase tracking-wider text-accent">Our Guides</span>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                    activeCategory === cat
                      ? "bg-accent text-white border-accent"
                      : "bg-white text-slate-500 border-slate-200 hover:border-accent/50 hover:text-accent"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, idx) => (
                <Link
                  key={idx}
                  href={`/news/${post.slug}`}
                  className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-accent/40 transition-all flex flex-col"
                >
                  <div className="w-full h-48 relative overflow-hidden bg-slate-100">
                    <Image src={post.image || "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-md border border-white/20 shadow-sm">
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                        {post.category || "Article"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center gap-4 mb-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-accent" />
                        {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-accent" />
                        {post.author || "Riskwood Team"}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold mb-3 text-primary leading-snug group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-wider text-primary group-hover:text-accent transition-colors">
                      Read Full Post
                      <ArrowRight className="w-3.5 h-3.5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
             <div className="w-full bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
              <p className="text-sm text-muted-foreground">Articles coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
