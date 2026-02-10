"use client";

import { motion } from "framer-motion";
import { MessageSquareText, FileCheck2, Landmark, Plane } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  step: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  gradient: string;
  shadow: string;
}

const steps: Step[] = [
  { step: "01", title: "Free Consultation", desc: "Contact us via WhatsApp for a free assessment of your profile and eligibility.", icon: MessageSquareText, gradient: "from-emerald-400 to-teal-500", shadow: "shadow-emerald-500/25" },
  { step: "02", title: "Document Prep", desc: "We prepare your file, cover letter, and itinerary to perfection.", icon: FileCheck2, gradient: "from-sky-400 to-blue-500", shadow: "shadow-sky-500/25" },
  { step: "03", title: "Embassy Submission", desc: "We guide you through the submission process at the embassy.", icon: Landmark, gradient: "from-amber-400 to-orange-500", shadow: "shadow-amber-500/25" },
  { step: "04", title: "Visa Approved!", desc: "Receive your passport with the visa stamped. Bon voyage!", icon: Plane, gradient: "from-violet-400 to-purple-500", shadow: "shadow-violet-500/25" },
];

export function Process() {
  return (
    <section className="relative py-28 bg-slate-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-teal-500/5 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 space-y-5"
        >
          <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider">Simple Process</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            4 Steps to Your <span className="gradient-text">Morocco Visa</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            We&apos;ve simplified the Morocco visa application for Pakistanis into 4 easy steps.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-emerald-500/20 via-emerald-500/10 to-transparent" />

          <div className="space-y-12 md:space-y-0 md:grid md:grid-cols-1 md:gap-0">
            {steps.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-center gap-8 md:gap-12 py-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className={`inline-block glass rounded-2xl p-6 max-w-sm transition-all duration-500 hover:bg-white/[0.08] hover:border-emerald-500/20`}>
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} ${item.shadow} shadow-lg mb-3`}>
                      <item.icon className="h-6 w-6 text-white" strokeWidth={1.8} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                {/* Center node */}
                <div className="hidden md:flex items-center justify-center shrink-0">
                  <div className="h-14 w-14 rounded-full bg-slate-800 border-2 border-emerald-500/30 flex items-center justify-center text-lg font-bold text-emerald-400 shadow-lg shadow-emerald-500/10 relative z-10">
                    {item.step}
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
