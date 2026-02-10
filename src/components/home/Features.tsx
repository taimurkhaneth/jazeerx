"use client";

import { ShieldCheck, Clock, Banknote, Users } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: ShieldCheck,
    title: "100% Approval Guarantee",
    description: "If your visa is rejected due to our error, we refund our entire service fee. No questions asked.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
    borderHover: "hover:border-emerald-500/30",
  },
  {
    icon: Clock,
    title: "Fast 12-Day Processing",
    description: "Our streamlined process ensures your application reaches the embassy fast. Most approved in 10-15 days.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
    borderHover: "hover:border-blue-500/30",
  },
  {
    icon: Banknote,
    title: "Transparent PKR Pricing",
    description: "No hidden charges. Clear breakdown of embassy fees and service charges in Pakistani Rupees.",
    gradient: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
    borderHover: "hover:border-amber-500/30",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Our team has handled 500+ Moroccan visa applications. We know exactly what the embassy looks for.",
    gradient: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
    borderHover: "hover:border-purple-500/30",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Features() {
  return (
    <section className="relative py-28 bg-slate-950 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 space-y-5"
        >
          <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Why Travelers Trust <span className="gradient-text">Jazeerix</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Pakistan&apos;s only dedicated Morocco visa specialists. Here&apos;s why we&apos;re different.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`group relative p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] ${feature.borderHover} hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20`}
            >
              <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center ${feature.iconColor} mb-7 group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed text-[0.95rem]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
