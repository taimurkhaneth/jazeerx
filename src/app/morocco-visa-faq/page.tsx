import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { HelpCircle, MessageCircle, ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa FAQ for Pakistani Citizens 2026",
  description: "Answers to all your questions about Morocco visa from Pakistan. Processing time, fees, requirements, and more.",
};

const faqCategories = [
  {
    title: "General Questions",
    icon: "🌍",
    items: [
      { q: "Do Pakistanis need a visa for Morocco?", a: "Yes, Pakistani citizens need a visa to enter Morocco. It is a sticker visa applied for at the Embassy in Islamabad. However, if you have a valid US, UK, or Schengen visa, you may be eligible for an eVisa." },
      { q: "Can I get a visa on arrival?", a: "No, Morocco does not offer visa on arrival for Pakistani passport holders unless you have a residence permit for certain Western countries (check latest eVisa rules)." },
      { q: "Is Morocco safe for Pakistani tourists?", a: "Yes, Morocco is very safe and welcoming to tourists. It is a popular destination for Muslim travelers due to its Islamic heritage and halal food." },
    ]
  },
  {
    title: "Application Process",
    icon: "📋",
    items: [
      { q: "How long does the visa take?", a: "The standard processing time at the Morocco Embassy in Islamabad is 10–15 working days. We recommend applying at least 3 weeks before travel." },
      { q: "Can I apply online?", a: "Only if you are eligible for an eVisa (see above). For standard tourist visas, you must submit a physical file to the embassy or consulate." },
      { q: "Do I need to come to Islamabad?", a: "If you live in Islamabad/Rawalpindi, personal submission is often required. For other cities, we can often arrange submission via courier or representative, depending on current embassy rules." },
    ]
  },
  {
    title: "Documents & Financials",
    icon: "💰",
    items: [
      { q: "How much bank balance is required?", a: "We recommend a closing balance of at least PKR 500,000 per person. The account should be active with regular transactions." },
      { q: "Can I use a fresh bank account?", a: "It is risky. The embassy prefers an account that is at least 6 months old with a history of salary or business transactions." },
      { q: "What if I am a student?", a: "Students can apply using their father's or guardian's bank statement along with an affidavit of support and bonafide letter from their educational institute." },
    ]
  }
];

import { JsonLd } from "@/components/seo/JsonLd";
import type { WithContext, FAQPage } from "schema-dts";

const jsonLd: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqCategories.flatMap(cat => cat.items.map(item => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  }))),
};

export default function FAQPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <JsonLd data={jsonLd} />
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
        </div>
        <div className="container relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300 mb-6">
            <HelpCircle className="h-4 w-4" /> FAQ
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 text-white">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-lg text-slate-400">
            Everything you need to know about the Morocco visa process for Pakistanis.
          </p>
        </div>
      </section>

      <div className="container max-w-3xl pb-20 space-y-6">
        {faqCategories.map((category, i) => (
          <div key={i} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
            <div className="p-6 border-b border-white/[0.06] flex items-center gap-3">
              <span className="text-2xl">{category.icon}</span>
              <h2 className="text-lg font-bold text-white">{category.title}</h2>
            </div>
            <div className="p-2">
              <Accordion type="single" collapsible className="w-full">
                {category.items.map((item, j) => (
                  <AccordionItem key={j} value={`item-${i}-${j}`} className="border-white/[0.06]">
                    <AccordionTrigger className="text-left font-semibold text-white hover:text-emerald-400 px-4 py-4 hover:no-underline transition-colors [&[data-state=open]]:text-emerald-400">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-400 leading-relaxed px-4 pb-4 text-[0.95rem]">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="relative rounded-3xl overflow-hidden p-10 sm:p-14 mt-12">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-emerald-800" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
          <div className="relative z-10 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Still Have Questions?</h3>
            <p className="text-emerald-100/80 mb-8 max-w-lg mx-auto">
              Our visa experts are just a WhatsApp message away.
            </p>
            <Link href={siteConfig.links.whatsapp} target="_blank">
              <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 rounded-full px-8 py-7 text-lg font-bold shadow-2xl group">
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat With an Expert
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
