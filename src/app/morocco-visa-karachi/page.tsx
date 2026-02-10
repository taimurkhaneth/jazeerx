import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa from Karachi — Remote Service | Jazeerix",
  description: "Get your Morocco visa from Karachi. We prepare your file remotely and handle embassy submission at our Islamabad office.",
  alternates: {
    canonical: "/morocco-visa-karachi",
  },
  openGraph: {
    title: "Morocco Visa from Karachi — Remote Service | Jazeerix",
    description: "Get your Morocco visa from Karachi. We prepare your file remotely and handle embassy submission at our Islamabad office.",
    url: "/morocco-visa-karachi",
  },
};

export default function KarachiPage() {
  return (
    <CityPageTemplate
      city="Karachi"
      embassyInfo={{
        title: "Morocco Embassy (Islamabad)",
        address: "House 6, Gomal Road, E-7, Islamabad",
        phone: "+92 51 2654744",
      }}
      processType="remote"
    />
  );
}

