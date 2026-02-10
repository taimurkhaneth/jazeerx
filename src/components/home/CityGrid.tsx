"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { MapPin, ArrowRight, Building2, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CityGrid() {
  return (
    <section className="relative py-28 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 space-y-5"
        >
          <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider">How We Work</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Remote Service, <span className="gradient-text">One Office</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            We serve clients across Pakistan remotely via WhatsApp. For in-person meetings, document submission, and embassy appointments — visit our <strong className="text-white">Islamabad office</strong>.
          </p>
        </motion.div>

        {/* Islamabad Office - Highlighted */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link href="/morocco-visa-islamabad" className="group block">
            <div className="relative p-8 rounded-2xl bg-emerald-500/[0.08] border-2 border-emerald-500/30 hover:bg-emerald-500/[0.12] hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/[0.03] transition-colors duration-500 rounded-2xl" />
              
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="h-14 w-14 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/30 group-hover:scale-110 transition-all duration-500">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">Islamabad Office</h3>
                      <span className="text-xs font-semibold bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30">In-Person</span>
                    </div>
                    <p className="text-slate-400 text-sm">Meet us, submit documents & handle embassy appointments — all in one visit</p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-emerald-400 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Other Cities - Remote Service */}
        <div className="grid md:grid-cols-3 gap-5">
          {siteConfig.cities
            .filter((city) => city.href !== "/morocco-visa-islamabad")
            .map((city, i) => (
            <motion.div
              key={city.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link href={city.href} className="group block">
                <div className="relative p-7 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-emerald-500/20 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/[0.02] transition-colors duration-500 rounded-2xl" />
                  
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-white/[0.05] flex items-center justify-center text-slate-400 group-hover:bg-emerald-500/10 group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-500">
                        <Wifi className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">{city.title}</h3>
                        <p className="text-slate-500 text-sm">Remote service →</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 text-center"
        >
          <p className="text-slate-500 mb-4">From any city in Pakistan? We work with you remotely!</p>
          <Link href={siteConfig.links.whatsapp} target="_blank">
            <Button variant="outline" className="rounded-full border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/50 px-8 transition-all duration-300">
              Start on WhatsApp
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

