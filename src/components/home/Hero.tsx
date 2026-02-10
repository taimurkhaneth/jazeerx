"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { IMAGES } from "@/config/images";
import { CheckCircle2, ArrowRight, Shield, Clock, Star } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden gradient-hero noise">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-teal-500/8 blur-[100px] animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-600/5 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container relative z-10 pt-32 pb-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left — Text content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              99.8% Visa Approval Rate — Accepting Applications Now
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Morocco Tourist Visa from Pakistan —{" "}
              <span className="gradient-text">100% Guaranteed</span>
            </h1>

            <p className="text-lg xl:text-xl text-slate-300/90 max-w-xl leading-relaxed">
              We specialize in Morocco visas for Pakistani citizens. Complete document preparation, 
              embassy submission, and <strong className="text-white">guaranteed approval or your money back</strong>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button size="lg" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-white text-lg px-8 py-7 rounded-full font-bold shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 hover:-translate-y-1 group">
                  Start Your Application
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/morocco-visa-requirements-pakistan">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-7 rounded-full border-white/15 text-white hover:bg-white/10 transition-all duration-300">
                  View Requirements
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>12-Day Processing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>500+ Visas Approved</span>
              </div>
            </div>
          </motion.div>

          {/* Right side — Image grid with floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Central glow */}
              <div className="absolute -inset-4 rounded-3xl bg-emerald-500/8 blur-3xl" />
              
              {/* Image grid — 2 rows */}
              <div className="relative space-y-3">
                {/* Top row — main large image */}
                <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40">
                  <img
                    src={IMAGES.hero.bg}
                    alt={IMAGES.hero.alt}
                    className="w-full h-[280px] object-cover"
                  />
                  <div className="absolute top-0 left-0 right-0 h-[280px] bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/15 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      📍 Chefchaouen
                    </span>
                  </div>
                </div>

                {/* Bottom row — two smaller images side by side */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-black/30 relative group">
                    <img
                      src={IMAGES.hero.secondary}
                      alt={IMAGES.hero.secondaryAlt}
                      className="w-full h-[140px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-white text-xs font-semibold">Marrakech Souk</span>
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-black/30 relative group">
                    <img
                      src={IMAGES.hero.tertiary}
                      alt={IMAGES.hero.tertiaryAlt}
                      className="w-full h-[140px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-white text-xs font-semibold">Architecture</span>
                  </div>
                </div>
              </div>

              {/* Floating stat cards — positioned cleanly outside the image grid */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -top-5 -right-5 rounded-2xl p-4 shadow-2xl animate-float z-10 bg-slate-900/90 backdrop-blur-xl border border-white/15"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Star className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm leading-tight">4.9 ★</p>
                    <p className="text-[11px] text-slate-400">500+ Reviews</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute -bottom-5 -left-5 rounded-2xl p-4 shadow-2xl animate-float-slow z-10 bg-slate-900/90 backdrop-blur-xl border border-white/15"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm leading-tight">Approved ✓</p>
                    <p className="text-[11px] text-slate-400">2 hours ago</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="absolute bottom-[140px] -right-5 rounded-2xl p-4 shadow-2xl z-10 bg-slate-900/90 backdrop-blur-xl border border-white/15"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm leading-tight">12 Days</p>
                    <p className="text-[11px] text-slate-400">Processing</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}
