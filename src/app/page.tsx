import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { Process } from "@/components/home/Process";
import { CityGrid } from "@/components/home/CityGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";

import { siteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Tourist Visa from Pakistan — 100% Guaranteed Approval",
  description: "Jazeerix provides expert visa consultancy for Pakistani citizens visiting Morocco. Guaranteed visa approval, document preparation, and embassy submission service.",
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Process />
      <CityGrid />
      <Testimonials />
      <FAQ />
    </>
  );
}
