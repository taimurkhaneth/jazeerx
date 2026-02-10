import { Button } from "@/components/ui/button";
import { Check, Download, AlertTriangle, FileText, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa Requirements for Pakistani Citizens (2026)",
  description: "Complete list of documents required for Morocco tourist visa from Pakistan. Bank statement, employment proof, and polio card details.",
  alternates: {
    canonical: "/morocco-visa-requirements-pakistan",
  },
  openGraph: {
    title: "Morocco Visa Requirements for Pakistani Citizens (2026)",
    description: "Complete list of documents required for Morocco tourist visa from Pakistan. Bank statement, employment proof, and polio card details.",
    url: "/morocco-visa-requirements-pakistan",
  },
};

function DocSection({ title, number, items, highlight }: { title: string; number: string; items: { label: string; detail: string }[]; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl p-8 ${highlight ? 'bg-emerald-500/[0.07] border border-emerald-500/20' : 'bg-white/[0.03] border border-white/[0.06]'}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className={`h-10 w-10 rounded-xl ${highlight ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/[0.06] text-slate-400'} flex items-center justify-center font-bold text-sm`}>
          {number}
        </div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
        {highlight && <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">We Prepare These</span>}
      </div>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 items-start">
            <Check className={`h-5 w-5 shrink-0 mt-0.5 ${highlight ? 'text-emerald-400' : 'text-emerald-500'}`} />
            <span className="text-slate-300"><strong className="text-white">{item.label}:</strong> {item.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RequirementsPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/8 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
        <div className="container relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-emerald-300 mb-6">
            <FileText className="h-4 w-4" /> Document Checklist
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 text-white leading-tight">
            Morocco Visa <span className="gradient-text">Requirements</span> for Pakistan
          </h1>
          <p className="text-lg text-slate-400 border-l-2 border-emerald-500/50 pl-4 max-w-2xl">
            A complete checklist of every document you need to submit to the Morocco Embassy in Islamabad.
          </p>
        </div>
      </section>

      <div className="container max-w-4xl pb-20 space-y-8">
        <DocSection
          number="01"
          title="Essential Documents"
          items={[
            { label: "Original Passport", detail: "Must be valid for at least 6 months with 2 blank pages." },
            { label: "CNIC Copy", detail: "Clear photocopy of your national ID card." },
            { label: "Photographs", detail: "3 recent photos (35mm x 45mm) on a white background." },
            { label: "Visa Application Form", detail: "Completely filled and signed." },
          ]}
        />

        <DocSection
          number="02"
          title="Financial Proof"
          items={[
            { label: "Bank Statement", detail: "Last 6 months personal bank statement, stamped by the bank." },
            { label: "Account Maintenance Certificate", detail: "Original letter from bank manager." },
            { label: "Minimum Balance", detail: "Recommended balance is PKR 500,000+ per person." },
          ]}
        />

        <DocSection
          number="03"
          title="Professional Documents"
          items={[
            { label: "For Employees", detail: "NOC / Employment Letter + Last 3 Salary Slips." },
            { label: "For Business Owners", detail: "Letterhead Request + NTN Certificate + Tax Returns (2 years)." },
            { label: "For Students", detail: "Bonafide Letter + Father's Bank Statement + Affidavit of Support." },
          ]}
        />

        <DocSection
          number="04"
          title="Travel Documents"
          highlight
          items={[
            { label: "Cover Letter", detail: "Professional travel intent letter." },
            { label: "Hotel Booking", detail: "Confirmed reservation for visa purpose." },
            { label: "Flight Itinerary", detail: "Return ticket reservation." },
            { label: "Travel Plan", detail: "Day-wise itinerary of your Morocco trip." },
          ]}
        />

        {/* Warning */}
        <div className="rounded-2xl bg-amber-500/[0.07] border border-amber-500/20 p-6 flex gap-4">
          <AlertTriangle className="h-6 w-6 text-amber-400 shrink-0" />
          <div>
            <h4 className="font-bold text-amber-300 mb-1">Important Note</h4>
            <p className="text-amber-200/70 text-sm">
              Do not buy actual non-refundable flight tickets before your visa is approved. We provide valid flight reservations for the visa application process.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 rounded-full px-8 font-bold shadow-lg shadow-emerald-500/20">
            <Download className="mr-2 h-5 w-5" /> Download Checklist PDF
          </Button>
          <Link href={siteConfig.links.whatsapp} target="_blank" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full rounded-full border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10">
              Get Free Assessment
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
