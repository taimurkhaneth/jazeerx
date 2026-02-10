import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa from Lahore — Remote Service | Jazeerix",
  description: "Apply for Morocco visa from Lahore. We handle your file preparation remotely and guide you for the Islamabad embassy submission. 100% approval guarantee.",
  alternates: {
    canonical: "/morocco-visa-lahore",
  },
  openGraph: {
    title: "Morocco Visa from Lahore — Remote Service | Jazeerix",
    description: "Apply for Morocco visa from Lahore. We handle your file preparation remotely and guide you for the Islamabad embassy submission.",
    url: "/morocco-visa-lahore",
  },
};

export default function LahorePage() {
  return (
    <CityPageTemplate
      city="Lahore"
      embassyInfo={{
        title: "Morocco Embassy (Islamabad)",
        address: "House 6, Gomal Road, E-7, Islamabad",
        phone: "+92 51 2654744",
      }}
      processType="remote"
    />
  );
}

