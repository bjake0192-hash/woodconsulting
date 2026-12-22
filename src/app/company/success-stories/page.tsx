"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle2 } from "lucide-react";

export const dynamic = "force-static";

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center pt-32 pb-24 px-6 relative overflow-hidden bg-background">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-10%,rgba(7,30,70,0.08),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-5xl w-full z-10">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-kairo mb-6 text-bone leading-[0.8] uppercase"
          >
            SUCCESS <br /> <span className="text-accent italic">STORIES</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-kairo max-w-2xl mx-auto text-lg leading-relaxed font-medium tracking-tight"
          >
            From winning larger contracts to protecting sensitive data, here's what the accreditations we support can help UK businesses achieve.
          </motion.p>
        </div>

        <div className="space-y-8">
          {[
            {
              theme: "Winning Larger Contracts",
              accreditation: "CHAS & Constructionline",
              result: "Accreditation helps you clear the pre-qualification stage so you can compete for public and private sector tenders.",
              note: "Gap analysis, documentation and submission support handled end to end."
            },
            {
              theme: "Protecting Sensitive Information",
              accreditation: "ISO 27001",
              result: "A structured Information Security Management System helps you protect client data and reassure partners.",
              note: "Risk assessment, policy development and internal audit support."
            },
            {
              theme: "Consistent, Repeatable Quality",
              accreditation: "ISO 9001",
              result: "A quality management system helps reduce rework and make day-to-day processes more consistent.",
              note: "Bespoke documentation built around how your business actually works."
            }
          ].map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="kairo-card bg-white/5 border-white/5 group hover:border-accent/30 p-10 flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <h3 className="text-2xl font-black text-bone tracking-kairo uppercase">{story.theme}</h3>
                  <span className="px-4 py-1.5 rounded-full bg-accent/10 text-[10px] font-black uppercase tracking-widest text-accent border border-accent/20">
                    {story.accreditation}
                  </span>
                </div>
                <p className="text-xl font-bold text-bone mb-6 tracking-tight">
                  <span className="text-accent">What it delivers:</span> {story.result}
                </p>
                <div className="h-px w-12 bg-white/10 mb-6" />
                <p className="text-muted-kairo font-medium leading-relaxed text-sm">
                  {story.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
