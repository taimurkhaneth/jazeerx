import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Shield, Crown, Users, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa Fee for Pakistan 2026",
  description: "Transparent PKR pricing for Morocco visa services. Compare our Standard, Premium, and Family packages.",
};

import { JsonLd } from "@/components/seo/JsonLd";
import type { WithContext, PriceSpecification } from "schema-dts";

const jsonLd: WithContext<PriceSpecification> = {
  "@context": "https://schema.org",
  "@type": "PriceSpecification",
  price: "15000",
  priceCurrency: "PKR",
  name: "Standard Morocco Visa Service",
  description: "Document preparation and consultation for Morocco tourist visa.",
};

export default function PricingPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <JsonLd data={jsonLd} />
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[140px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300 mb-6">
            <Sparkles className="h-4 w-4" /> No Hidden Fees
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-white">
            Transparent Pricing in <span className="gradient-text">PKR</span>
          </h1>
          <p className="text-lg text-slate-400">
            Choose the package that suits your needs.
            <span className="block text-sm text-slate-500 mt-2">* Embassy fee (~$30) is paid separately at the time of submission.</span>
          </p>
        </div>
      </section>

      <div className="container pb-20">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Standard */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden flex flex-col hover:border-white/[0.12] transition-colors duration-500">
            <div className="p-8">
              <div className="h-12 w-12 rounded-xl bg-slate-500/10 text-slate-400 flex items-center justify-center mb-5">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Standard</h3>
              <p className="text-slate-500 text-sm mb-6">Essential document preparation.</p>
              <div className="text-4xl font-extrabold text-white mb-1">PKR 15,000</div>
              <div className="text-slate-500 text-sm">Processing: 2-3 Days</div>
            </div>
            <div className="p-8 flex-1 border-t border-white/[0.06]">
              <ul className="space-y-3 mb-8">
                {["Document Review", "Cover Letter Writing", "Hotel Booking (for visa)", "Flight Reservation"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" /> {f}
                  </li>
                ))}
                {["Embassy Appointment", "Interview Prep"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                    <XCircle className="h-4 w-4 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button variant="outline" className="w-full rounded-full border-white/10 text-slate-300 hover:bg-white/5">Choose Standard</Button>
              </Link>
            </div>
          </div>

          {/* Premium */}
          <div className="rounded-2xl bg-white/[0.03] border-2 border-emerald-500/40 overflow-hidden flex flex-col relative md:-translate-y-4 shadow-2xl shadow-emerald-500/10">
            <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-center text-xs font-bold py-1.5 uppercase tracking-wider">
              Most Popular
            </div>
            <div className="p-8 pt-12">
              <div className="h-12 w-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-5">
                <Crown className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Premium</h3>
              <p className="text-slate-500 text-sm mb-6">Full service handling & support.</p>
              <div className="text-4xl font-extrabold gradient-text mb-1">PKR 25,000</div>
              <div className="text-slate-500 text-sm">Processing: 24 Hours</div>
            </div>
            <div className="p-8 flex-1 border-t border-emerald-500/20">
              <ul className="space-y-3 mb-8">
                {["All Standard Features", "Travel Itinerary Plan", "Embassy Appointment Booking", "Interview Preparation", "Application Form Filling"].map((f, i) => (
                  <li key={i} className={`flex items-center gap-3 text-sm ${i === 0 ? 'text-white font-medium' : 'text-slate-300'}`}>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button className="w-full bg-emerald-500 hover:bg-emerald-400 rounded-full font-bold shadow-lg shadow-emerald-500/20">Choose Premium</Button>
              </Link>
            </div>
          </div>

          {/* Family */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden flex flex-col hover:border-white/[0.12] transition-colors duration-500">
            <div className="p-8">
              <div className="h-12 w-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-5">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Family</h3>
              <p className="text-slate-500 text-sm mb-6">Discounted for groups of 3+.</p>
              <div className="text-4xl font-extrabold text-white mb-1">Custom</div>
              <div className="text-slate-500 text-sm">Contact for quote</div>
            </div>
            <div className="p-8 flex-1 border-t border-white/[0.06]">
              <ul className="space-y-3 mb-8">
                {["Group Discount Applied", "Combined Documentation", "Kids Application Support", "Family Interview Prep"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button variant="outline" className="w-full rounded-full border-white/10 text-slate-300 hover:bg-white/5">Get Family Quote</Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Refund Guarantee */}
        <div className="mt-16 text-center max-w-2xl mx-auto rounded-2xl bg-blue-500/[0.07] border border-blue-500/20 p-8">
          <Shield className="h-10 w-10 text-blue-400 mx-auto mb-4" />
          <h3 className="font-bold text-white text-xl mb-2">100% Refund Guarantee</h3>
          <p className="text-blue-300/70 text-sm leading-relaxed">
            If your visa is rejected due to any error on our part during the documentation process, we will refund 100% of our service fee. We stand by our expertise.
          </p>
        </div>
      </div>
    </div>
  );
}
