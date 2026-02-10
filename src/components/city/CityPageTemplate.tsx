import { Button } from "@/components/ui/button";
import { CheckCircle2, MapPin, Building2, ArrowRight, MessageCircle, Star, Sparkles, Wifi, Plane } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface CityPageProps {
  city: string;
  embassyInfo: {
    title: string;
    address: string;
    phone: string;
    gmaps?: string;
  };
  processType: "in-person" | "remote";
}

import { JsonLd } from "@/components/seo/JsonLd";
import type { WithContext, Service, Place } from "schema-dts";

export function CityPageTemplate({ city, embassyInfo, processType }: CityPageProps) {
  const isIslamabad = processType === "in-person";

  const jsonLd: WithContext<Service> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Morocco Visa Service in ${city}`,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    areaServed: {
      "@type": "City",
      name: city,
    },
    description: `Complete Morocco visa processing service for residents of ${city}. ${isIslamabad ? 'In-person submission at Islamabad office.' : 'Remote file preparation and submission guidance.'}`,
  };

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
          <div className="max-w-4xl">
            <div className="inline-flex items-center rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300 mb-6">
              {isIslamabad ? (
                <><Building2 className="mr-2 h-4 w-4" /> Our Office in {city}</>
              ) : (
                <><Wifi className="mr-2 h-4 w-4" /> Remote Service for {city}</>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight text-white">
              Morocco Visa from <span className="gradient-text">{city}</span>
            </h1>
            <p className="text-lg text-slate-300/90 mb-8 max-w-2xl leading-relaxed">
              {isIslamabad
                ? `Visit our Islamabad office for in-person meetings, document submission, and embassy appointment assistance. We handle everything so you don't have to worry.`
                : `Living in ${city}? No problem! We work with you remotely via WhatsApp to prepare your complete visa file. When it's time for submission, we guide you to visit our Islamabad office where we handle everything — documents, appointments, and embassy submission.`
              }
            </p>
            <Link href={siteConfig.links.whatsapp} target="_blank">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-white text-lg rounded-full px-8 py-7 font-bold shadow-2xl shadow-emerald-500/20 hover:-translate-y-1 transition-all group">
                {isIslamabad ? "Book a Meeting" : `Start from ${city}`}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className="container py-16 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          
          {/* How It Works */}
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">
              {isIslamabad ? "How It Works — In Person" : `How It Works from ${city}`}
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              {isIslamabad
                ? "Visit our Islamabad office and we'll take care of your entire Morocco visa application. Here's the process:"
                : `We start working with you remotely from ${city}. Once your file is ready, you visit our Islamabad office for a one-time trip where we handle everything in person.`
              }
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              {isIslamabad ? (
                [
                  { step: "01", title: "Walk-In or Appointment", desc: "Visit our Islamabad office or schedule a meeting via WhatsApp. We'll assess your profile on the spot." },
                  { step: "02", title: "Document Preparation", desc: "We prepare your complete file — cover letter, itinerary, hotel bookings, and all required documents." },
                  { step: "03", title: "Embassy Submission", desc: "We handle the submission at the Morocco Embassy in E-7, Islamabad on your behalf." },
                  { step: "04", title: "Visa Collection", desc: "Once approved, collect your passport with the visa stamped — or we can courier it to you!" },
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] border-l-2 border-l-emerald-500/50 hover:bg-white/[0.05] transition-all duration-300">
                    <div className="text-xs font-bold text-emerald-500 mb-2">{item.step}</div>
                    <h3 className="font-bold text-lg text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))
              ) : (
                [
                  { step: "01", title: "Remote Assessment", desc: `Send your documents via WhatsApp from ${city}. We review your profile and check eligibility — all remotely.` },
                  { step: "02", title: "File Preparation", desc: "We prepare your complete visa file — cover letter, travel itinerary, hotel bookings, and organize all documents." },
                  { step: "03", title: "Visit Islamabad", desc: "Once your file is ready, make a one-time trip to our Islamabad office. We handle document finalization and embassy submission." },
                  { step: "04", title: "Visa Approved!", desc: "Collect your passport from our office or we courier it back to you. That's it — visa done!" },
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] border-l-2 border-l-emerald-500/50 hover:bg-white/[0.05] transition-all duration-300">
                    <div className="text-xs font-bold text-emerald-500 mb-2">{item.step}</div>
                    <h3 className="font-bold text-lg text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Islamabad Office Info (shown for all cities) */}
          <section className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Building2 className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                {isIslamabad ? "Our Islamabad Office" : "Where You'll Visit"}
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              <div>
                <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Office</span>
                <span className="text-white font-medium">Jazeerix — Islamabad</span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Embassy Nearby</span>
                <span className="text-slate-300 text-sm">{embassyInfo.address}</span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Contact</span>
                <span className="text-slate-300 text-sm">{embassyInfo.phone}</span>
              </div>
            </div>
            {!isIslamabad && (
              <div className="mt-6 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15">
                <p className="text-sm text-slate-300 flex items-start gap-2">
                  <Plane className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-white">One trip to Islamabad</strong> is all it takes.
                    We'll schedule everything so your documents, embassy appointment, and submission all happen in a single visit.
                  </span>
                </p>
              </div>
            )}
          </section>

          {/* Why Visit Islamabad - only for non-Islamabad cities */}
          {!isIslamabad && (
            <section className="rounded-2xl bg-gradient-to-br from-emerald-600/10 to-teal-600/10 border border-emerald-500/15 p-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-400" />
                Why Visit Our Islamabad Office?
              </h2>
              <div className="space-y-3">
                {[
                  "We personally review and finalize your documents",
                  "Handle embassy appointment scheduling for you",
                  "Submit your file directly at the Morocco Embassy",
                  "Answer any questions face-to-face",
                  "100% money-back guarantee on our service fee",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Testimonial */}
          <section className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <blockquote className="text-lg text-slate-300 italic mb-6 leading-relaxed">
              {isIslamabad
                ? `"Walked into the Jazeerix office in Islamabad, they handled everything from my documents to the embassy submission. Got my Morocco visa in just 12 days!"`
                : `"I'm from ${city} and was worried about the process. Jazeerix prepared everything remotely, then I made one trip to their Islamabad office. They submitted my file the same day. Got my visa in 2 weeks!"`
              }
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">
                {city.charAt(0)}
              </div>
              <span className="text-white font-semibold">Verified Traveler from {city}</span>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-emerald-400" />
                {isIslamabad ? "Visit Our Office" : `Start from ${city}`}
              </h3>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                {isIslamabad
                  ? "Walk in or schedule a meeting. We'll assess your profile and start your visa process immediately."
                  : `Message us on WhatsApp from ${city}. We'll prepare your file remotely and arrange your Islamabad visit.`
                }
              </p>
              <Link href={`${siteConfig.links.whatsapp}&text=Hi%20I%20am%20from%20${city}%20and%20need%20visa%20help`} target="_blank">
                <Button className="w-full bg-emerald-500 hover:bg-emerald-400 h-12 text-lg rounded-full font-bold shadow-lg shadow-emerald-500/20 group">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </Button>
              </Link>
              <p className="text-xs text-center text-slate-500 mt-3">Response time: ~5 minutes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

