"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ahmed Raza",
    location: "Islamabad",
    text: "I was worried about Morocco visa because I had no prior travel history to Europe or US. Jazeerix prepared my documents perfectly. Got my visa in 12 days.",
    rating: 5,
    initials: "AR",
    color: "from-emerald-400 to-teal-400",
  },
  {
    name: "Fatima Nawaz",
    location: "Lahore",
    text: "Applied for family visa. Jazeerix handled all four applications together. The WhatsApp support was excellent — they responded within minutes every time.",
    rating: 5,
    initials: "FN",
    color: "from-violet-400 to-purple-400",
  },
  {
    name: "Hassan Ali Khan",
    location: "Karachi",
    text: "My friend's visa was rejected by another agency before. I was scared to apply but Jazeerix reviewed my documents thoroughly. Visa approved first attempt!",
    rating: 5,
    initials: "HK",
    color: "from-amber-400 to-orange-400",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/3 blur-[120px]" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 space-y-5"
        >
          <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            What Our <span className="gradient-text">Clients</span> Say
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Real reviews from Pakistani travelers who visited Morocco with our help.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-emerald-500/20 transition-all duration-500 hover:-translate-y-2"
            >
              <Quote className="h-8 w-8 text-emerald-500/20 mb-6" />
              
              <div className="flex gap-1 mb-5">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <blockquote className="text-slate-300 leading-relaxed mb-8 text-[0.95rem]">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
                <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {review.initials}
                </div>
                <div>
                  <div className="font-semibold text-white">{review.name}</div>
                  <div className="text-xs text-slate-500">{review.location}, Pakistan</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
