"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ArrowRight, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "Do Pakistanis need a visa for Morocco?",
    answer: "Yes, Pakistani citizens need a visa to enter Morocco. It is a sticker visa applied for at the Embassy in Islamabad. However, if you have a valid US, UK, or Schengen visa, you may be eligible for an eVisa.",
  },
  {
    question: "How long does the visa process take?",
    answer: "The standard processing time at the Morocco Embassy in Islamabad is 10–15 working days. We recommend applying at least 3 weeks before your intended travel date.",
  },
  {
    question: "What is the detailed fee structure?",
    answer: "The total cost varies based on the package you choose (Standard vs. Premium). Please visit our Pricing page for the most up-to-date fees in PKR.",
  },
  {
    question: "Is the bank balance requirement strict?",
    answer: "Yes, you generally need a closing balance of around PKR 500,000–800,000 per person, depending on your trip duration. We review your statement to ensure it meets requirements.",
  },
  {
    question: "What if my visa is rejected?",
    answer: "With our Premium package, we offer a 100% Service Fee Refund Guarantee if your visa is rejected due to any error on our part.",
  },
];

export function FAQ() {
  return (
    <section className="relative py-28 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      <div className="container relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-5"
        >
          <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Common <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-slate-400">
            Everything you need to know about the Morocco visa process.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/[0.06]">
                <AccordionTrigger className="text-left text-base font-semibold text-white hover:text-emerald-400 transition-colors px-6 py-5 hover:no-underline [&[data-state=open]]:text-emerald-400">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-400 text-[0.95rem] leading-relaxed px-6 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="relative rounded-3xl overflow-hidden p-10 sm:p-14">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-emerald-800 opacity-90" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Still Have Questions?</h3>
              <p className="text-emerald-100/80 mb-8 max-w-lg mx-auto">
                Our visa experts are just a WhatsApp message away. We reply instantly during business hours.
              </p>
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 rounded-full px-8 py-7 text-lg font-bold shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat With an Expert
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
