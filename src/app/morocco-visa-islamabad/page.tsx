import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morocco Visa from Islamabad — Visit Our Office | Jazeerix",
  description: "Visit the Jazeerix office in Islamabad for in-person Morocco visa processing. Document preparation, embassy submission, and appointment handling — all done for you.",
  alternates: {
    canonical: "/morocco-visa-islamabad",
  },
  openGraph: {
    title: "Morocco Visa from Islamabad — Visit Our Office | Jazeerix",
    description: "Visit the Jazeerix office in Islamabad for in-person Morocco visa processing. Document preparation, embassy submission, and appointment handling.",
    url: "/morocco-visa-islamabad",
  },
};

export default function IslamabadPage() {
  return (
    <CityPageTemplate
      city="Islamabad"
      embassyInfo={{
        title: "Morocco Embassy",
        address: "House 6, Gomal Road, E-7, Islamabad",
        phone: "+92 51 2654744",
      }}
      processType="in-person"
    />
  );
}

