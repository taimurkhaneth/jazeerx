import { Button } from "@/components/ui/button";
import { CheckCircle2, Trophy, Users, Globe2, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Jazeerix — Morocco Visa Experts in Pakistan",
  description: "Learn about Jazeerix, your trusted partner for Morocco visa services. We streamline the visa process for Pakistani citizens with a 100% success rate.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Jazeerix — Morocco Visa Experts in Pakistan",
    description: "Learn about Jazeerix, your trusted partner for Morocco visa services. We streamline the visa process for Pakistani citizens.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/6 blur-[150px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
        <div className="container relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300 mb-6">
            <Sparkles className="h-4 w-4" /> About Jazeerix
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white leading-tight">
            Pakistan&apos;s Dedicated <span className="gradient-text">Morocco Visa Experts</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Unlike generic travel agencies, we focus on <strong className="text-white">one thing</strong>: getting Morocco tourist visas for Pakistani citizens.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 border-y border-white/[0.06]">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "500+", label: "Visas Approved" },
            { value: "100%", label: "Success Guarantee" },
            { value: "12", label: "Days Processing" },
            { value: "24/7", label: "WhatsApp Support" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl font-extrabold gradient-text mb-2">{stat.value}</div>
              <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Why We Started Jazeerix</h2>
            <p className="text-slate-400 leading-relaxed">
              Applying for a Morocco visa from Pakistan used to be a confusing and frustrating process. Information was scattered, embassy requirements were unclear, and rejections were common due to simple documentation errors.
            </p>
            <p className="text-slate-400 leading-relaxed">
              We founded Jazeerix to solve this. We built a system that standardizes the application process, ensuring that every file submitted meets the embassy&apos;s exact standards.
            </p>
            <div className="flex flex-col gap-3 pt-2">
              {[
                "Specialized Knowledge of Moroccan Immigration",
                "Direct Updates from Embassy in Islamabad",
                "Money-Back Guarantee Strategy",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                  <span className="text-white font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06]">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 flex items-center justify-center">
              <div className="text-center">
                <div className="h-20 w-20 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-10 w-10 text-emerald-400" />
                </div>
                <p className="text-slate-400 text-sm">Team Image Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 border-t border-white/[0.06]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Trophy, title: "Excellence", desc: "We don't just submit applications; we craft them to ensure approval.", color: "text-amber-400", bg: "bg-amber-500/10" },
              { icon: Users, title: "Transparency", desc: "Fixed pricing in PKR. No hidden markups or surprise fees.", color: "text-blue-400", bg: "bg-blue-500/10" },
              { icon: Globe2, title: "Accessibility", desc: "Serving every city in Pakistan through digital-first processes.", color: "text-purple-400", bg: "bg-purple-500/10" },
            ].map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500 hover:-translate-y-1">
                <div className={`h-16 w-16 ${item.bg} rounded-2xl flex items-center justify-center mx-auto mb-6 ${item.color}`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/[0.06]">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Ready to Start Your Journey?</h2>
          <div className="flex justify-center gap-4">
            <Link href={siteConfig.links.whatsapp} target="_blank">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 rounded-full px-8 py-7 text-lg font-bold shadow-lg shadow-emerald-500/20 group">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/morocco-tourist-visa-from-pakistan">
              <Button variant="outline" size="lg" className="rounded-full px-8 py-7 border-white/15 text-white hover:bg-white/5">View Services</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
