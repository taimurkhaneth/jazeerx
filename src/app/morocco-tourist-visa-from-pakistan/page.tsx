import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, FileText, Banknote, Clock, AlertCircle, ArrowRight, MessageCircle, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Tourist Visa for Pakistani Citizens 2026",
  description: "Complete Morocco tourist visa service for Pakistani citizens. 100% approval guarantee, PKR pricing, embassy submission handled.",
};

import { JsonLd } from "@/components/seo/JsonLd";
import type { WithContext, Service } from "schema-dts";

const jsonLd: WithContext<Service> = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Morocco Tourist Visa Service",
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
  },
  areaServed: {
    "@type": "Country",
    name: "Pakistan",
  },
  description: "Complete Morocco visa processing service for Pakistani citizens including document preparation and embassy submission.",
  offers: {
    "@type": "Offer",
    price: "15000",
    priceCurrency: "PKR",
  },
};

export default function ServicePage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <JsonLd data={jsonLd} />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-emerald-500/8 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-teal-500/5 blur-[100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300 mb-6">
              <Sparkles className="h-4 w-4" />
              Complete Visa Service — Pakistan to Morocco
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight text-white">
              Morocco Tourist Visa for Pakistani Citizens — <span className="gradient-text">Complete Service</span>
            </h1>
            <p className="text-lg text-slate-300/90 mb-8 leading-relaxed max-w-2xl">
              We handle the entire process from document preparation to embassy submission.
              Get your Morocco visa with a <strong className="text-white">100% money-back guarantee</strong> if rejected.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-white text-lg rounded-full px-8 py-7 font-bold shadow-2xl shadow-emerald-500/20 hover:-translate-y-1 transition-all group">
                  Start Your Application
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#requirements">
                <Button variant="outline" size="lg" className="text-white border-white/15 hover:bg-white/10 rounded-full px-8 py-7">
                  View Requirements
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Overview */}
          <section className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
            <h2 className="text-2xl font-bold mb-6 text-white">Visa Overview</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: Clock, title: "Processing Time", value: "10–15 Working Days", color: "text-blue-400", bg: "bg-blue-500/10" },
                { icon: FileText, title: "Visa Validity", value: "30 Days (Single/Multiple)", color: "text-purple-400", bg: "bg-purple-500/10" },
                { icon: Banknote, title: "Bank Balance", value: "PKR 500,000+ per person", color: "text-amber-400", bg: "bg-amber-500/10" },
                { icon: AlertCircle, title: "Type", value: "Sticker Visa (Embassy)", color: "text-emerald-400", bg: "bg-emerald-500/10" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`h-12 w-12 rounded-xl ${item.bg} flex items-center justify-center ${item.color} shrink-0`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="text-slate-400 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Visa Types Comparison */}
          <section className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
            <h2 className="text-2xl font-bold mb-4 text-white">Embassy Visa or eVisa?</h2>
            <p className="text-slate-400 mb-6">
              Most Pakistani citizens require a standard sticker visa. Some are eligible for an eVisa.
            </p>
            <div className="overflow-x-auto rounded-xl">
              <table className="w-full text-sm text-left">
                <thead className="bg-white/[0.05] text-slate-300 font-semibold">
                  <tr>
                    <th className="p-4">Feature</th>
                    <th className="p-4">Sticker Visa (Embassy)</th>
                    <th className="p-4">eVisa (Online)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  <tr className="text-slate-300">
                    <td className="p-4 font-medium text-white">Who Needs It?</td>
                    <td className="p-4">Standard Pakistani Passport Holders</td>
                    <td className="p-4">Holders of valid US, UK, or Schengen Visa</td>
                  </tr>
                  <tr className="text-slate-300">
                    <td className="p-4 font-medium text-white">Processing</td>
                    <td className="p-4">10-15 Days</td>
                    <td className="p-4">3-5 Days</td>
                  </tr>
                  <tr className="text-slate-300">
                    <td className="p-4 font-medium text-white">Submission</td>
                    <td className="p-4">Physical Submission in Islamabad</td>
                    <td className="p-4">Fully Online</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Documents Tabs */}
          <section id="requirements" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
            <h2 className="text-2xl font-bold mb-6 text-white">Required Documents</h2>
            <Tabs defaultValue="employed" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-6 bg-white/[0.05]">
                <TabsTrigger value="employed" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">Job Holder</TabsTrigger>
                <TabsTrigger value="business" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">Business Owner</TabsTrigger>
                <TabsTrigger value="student" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">Student</TabsTrigger>
                <TabsTrigger value="housewife" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400">Housewife</TabsTrigger>
              </TabsList>
              
              <TabsContent value="employed" className="space-y-3">
                <h3 className="font-semibold text-lg text-white">Checklist for Salaried Employees</h3>
                <ul className="space-y-3">
                  {["Original Passport (6 months validity)", "CNIC Copy", "3 Photos (White bg, 3.5x4.5cm)", "Employment Letter (NOC)", "Last 3 Months Salary Slips", "Bank Statement (Last 6 months, stamped)", "Account Maintenance Certificate"].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start text-slate-300">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="business" className="space-y-3">
                <h3 className="font-semibold text-lg text-white">Checklist for Business Owners</h3>
                <ul className="space-y-3">
                  {["Original Passport", "CNIC Copy", "3 Photos", "Letterhead with Request", "NTN Certificate", "New Tax Return (Active Filer)", "Personal & Company Bank Statements (6 months)", "Account Maintenance Certificate"].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start text-slate-300">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="student" className="space-y-3">
                <h3 className="font-semibold text-lg text-white">Checklist for Students</h3>
                <ul className="space-y-3">
                  {["Original Passport", "CNIC/B-Form Copy", "3 Photos", "School/College ID Card Copy", "Bonafide Letter from Institute", "Father's Bank Statement & Maintenance Certificate", "Affidavit of Support from Father"].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start text-slate-300">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="housewife" className="space-y-3">
                <h3 className="font-semibold text-lg text-white">Checklist for Housewives</h3>
                <ul className="space-y-3">
                  {["Original Passport", "CNIC Copy", "3 Photos", "Husband's Passport & CNIC Copy", "Husband's Bank Statement & Maintenance Certificate", "Husband's Employment/Business Docs", "Marriage Certificate (MRC)"].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start text-slate-300">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
            <div className="mt-6 pt-6 border-t border-white/[0.06]">
              <Link href="/morocco-visa-requirements-pakistan" className="text-emerald-400 font-medium hover:text-emerald-300 flex items-center gap-2 transition-colors">
                View Complete Requirements Guide <FileText className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Process Timeline */}
          <section className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
            <h2 className="text-2xl font-bold mb-8 text-white">Application Steps</h2>
            <div className="space-y-0">
              {[
                { step: 1, title: "Consultation & Document Review", desc: "Send us your profile details. We check eligibility and provide a custom document list." },
                { step: 2, title: "File Preparation", desc: "We write your cover letter, preparing your itinerary, hotel bookings, and flight reservations." },
                { step: 3, title: "Embassy Submission", desc: "For Islamabad residents, we guide you. For other cities, we submit on your behalf or guide you." },
                { step: 4, title: "Visa Processing", desc: "The embassy takes about 2 weeks to process the application." },
                { step: 5, title: "Passport Collection", desc: "Collect your passport with the stamped visa!" }
              ].map((item) => (
                <div key={item.step} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="h-10 w-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-sm">
                      {item.step}
                    </div>
                    {item.step !== 5 && <div className="w-px flex-1 bg-white/[0.06] my-2" />}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-bold text-lg text-white">{item.title}</h3>
                    <p className="text-slate-400 leading-relaxed text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
              <div className="bg-emerald-500/10 border-b border-emerald-500/20 p-6">
                <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                  <Shield className="h-5 w-5" /> Available Packages
                </h3>
              </div>
              <div className="p-6">
                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="font-bold text-lg text-white">Standard Service</div>
                  <div className="text-2xl font-bold text-emerald-400 my-2">PKR 15,000 <span className="text-sm font-normal text-slate-500">/ person</span></div>
                  <ul className="text-sm text-slate-400 space-y-2 mb-5">
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Document Review</li>
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Cover Letter</li>
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Flight/Hotel Reservation</li>
                  </ul>
                  <Link href={siteConfig.links.whatsapp} target="_blank">
                    <Button className="w-full bg-emerald-500 hover:bg-emerald-400 rounded-full font-semibold">Get This Package</Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/20 p-6">
              <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-emerald-400" /> Need Help?
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Our visa experts are available on WhatsApp to answer your questions.
              </p>
              <Link href={siteConfig.links.whatsapp} target="_blank">
                <Button variant="outline" className="w-full border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 rounded-full">
                  Chat on WhatsApp
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
