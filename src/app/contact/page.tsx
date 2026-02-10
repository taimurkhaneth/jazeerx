import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Jazeerix — Morocco Visa Consultation Pakistan",
  description: "Contact us via WhatsApp, phone, or visit our Islamabad office. Free initial consultation for Morocco visa.",
};

import { JsonLd } from "@/components/seo/JsonLd";
import type { WithContext, LocalBusiness } from "schema-dts";

const jsonLd: WithContext<LocalBusiness> = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  image: `${siteConfig.url}/logo.png`,
  telephone: "+92 349 9180022",
  email: "info@jazeerix.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office #12, 2nd Floor, Al-Rehman Plaza, G-11 Markaz",
    addressLocality: "Islamabad",
    addressRegion: "Islamabad Capital Territory",
    postalCode: "44000",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.6698,
    longitude: 73.0035,
  },
  url: siteConfig.url,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  priceRange: "PKR",
};

export default function ContactPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <JsonLd data={jsonLd} />
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/6 blur-[120px]" />
        </div>
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 text-white">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mx-auto">
            We are here to help you get your Morocco visa. Reach out to us anytime.
          </p>
        </div>
      </section>

      <div className="container pb-20">
        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8 space-y-8">
              {[
                { icon: MapPin, title: "Islamabad Office", value: "Office #12, 2nd Floor, Al-Rehman Plaza,\nG-11 Markaz, Islamabad", color: "text-rose-400", bg: "bg-rose-500/10" },
                { icon: Phone, title: "Phone & WhatsApp", value: "+92 349 9180022", color: "text-blue-400", bg: "bg-blue-500/10" },
                { icon: Mail, title: "Email", value: "info@jazeerix.com", color: "text-purple-400", bg: "bg-purple-500/10" },
                { icon: Clock, title: "Working Hours", value: "Mon - Sat: 10:00 AM - 7:00 PM\nSunday: Closed", color: "text-amber-400", bg: "bg-amber-500/10" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`h-12 w-12 rounded-xl ${item.bg} flex items-center justify-center ${item.color} shrink-0`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-slate-400 whitespace-pre-line text-sm leading-relaxed">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="relative rounded-2xl overflow-hidden p-8 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-emerald-800" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
              <div className="relative z-10">
                <MessageCircle className="h-10 w-10 text-white mx-auto mb-4" />
                <h3 className="font-bold text-xl text-white mb-3">Urgent Inquiry?</h3>
                <p className="text-emerald-100/80 mb-6 text-sm">The fastest way to reach us is via WhatsApp.</p>
                <Link href={siteConfig.links.whatsapp} target="_blank">
                  <Button className="w-full bg-white text-emerald-700 hover:bg-emerald-50 font-bold h-12 rounded-full">
                    Message on WhatsApp
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8">
            <h2 className="text-2xl font-bold mb-6 text-white">Send us a message</h2>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">Full Name</Label>
                  <Input id="name" placeholder="Muhammad Ali" className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-slate-500 focus:border-emerald-500/50 h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-300">Phone Number</Label>
                  <Input id="phone" placeholder="0300 1234567" className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-slate-500 focus:border-emerald-500/50 h-12" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="city" className="text-slate-300">City</Label>
                <Input id="city" placeholder="e.g. Lahore" className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-slate-500 focus:border-emerald-500/50 h-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-slate-300">How can we help?</Label>
                <Textarea id="message" placeholder="I want to apply for a tourist visa..." className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-slate-500 focus:border-emerald-500/50 min-h-[140px]" />
              </div>

              <Button className="w-full bg-emerald-500 hover:bg-emerald-400 h-12 text-lg rounded-full font-bold shadow-lg shadow-emerald-500/20 group">
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
