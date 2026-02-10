import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa from Faisalabad — Remote Service | Jazeerix",
  description: "Get your Morocco visa from Faisalabad. We prepare your file remotely and handle embassy submission at our Islamabad office.",
  alternates: {
    canonical: "/morocco-visa-faisalabad",
  },
  openGraph: {
    title: "Morocco Visa from Faisalabad — Remote Service | Jazeerix",
    description: "Get your Morocco visa from Faisalabad. We prepare your file remotely and handle embassy submission at our Islamabad office.",
    url: "/morocco-visa-faisalabad",
  },
};

export default function FaisalabadPage() {
  return (
    <CityPageTemplate
      city="Faisalabad"
      embassyInfo={{
        title: "Morocco Embassy (Islamabad)",
        address: "House 6, Gomal Road, E-7, Islamabad",
        phone: "+92 51 2654744",
      }}
      processType="remote"
    />
  );
}

