import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa from Peshawar — Remote Service | Jazeerix",
  description: "Get your Morocco visa from Peshawar. We prepare your file remotely and handle embassy submission at our Islamabad office.",
  alternates: {
    canonical: "/morocco-visa-peshawar",
  },
  openGraph: {
    title: "Morocco Visa from Peshawar — Remote Service | Jazeerix",
    description: "Get your Morocco visa from Peshawar. We prepare your file remotely and handle embassy submission at our Islamabad office.",
    url: "/morocco-visa-peshawar",
  },
};

export default function PeshawarPage() {
  return (
    <CityPageTemplate
      city="Peshawar"
      embassyInfo={{
        title: "Morocco Embassy (Islamabad)",
        address: "House 6, Gomal Road, E-7, Islamabad",
        phone: "+92 51 2654744",
      }}
      processType="remote"
    />
  );
}

