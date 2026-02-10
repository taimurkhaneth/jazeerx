import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-white/[0.04] overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-emerald-500/3 blur-[120px]" />

      <div className="container relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 group">
              <Image
                src="/logo.png"
                alt={siteConfig.name}
                width={120}
                height={36}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Pakistan&apos;s trusted Morocco visa consultancy. Guaranteed visa approvals with a 100% money-back guarantee.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-5 text-white text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-1 group">
                    {item.title}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="font-semibold mb-5 text-white text-sm uppercase tracking-wider">Cities</h4>
            <ul className="space-y-3.5">
              {siteConfig.cities.map((city) => (
                <li key={city.href}>
                  <Link href={city.href} className="text-sm text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-1 group">
                    {city.title}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-5 text-white text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3.5">
              <li>
                <Link href="/privacy-policy" className="text-sm text-slate-500 hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-slate-500 hover:text-emerald-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href={siteConfig.links.whatsapp} target="_blank" className="text-xs text-slate-600 hover:text-emerald-400 transition-colors">
              WhatsApp
            </Link>
            <Link href="/contact" className="text-xs text-slate-600 hover:text-emerald-400 transition-colors">
              Contact
            </Link>
            <Link href="/about" className="text-xs text-slate-600 hover:text-emerald-400 transition-colors">
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
