import PageHeader from "@/components/layout/PageHeader";
import AccreditationSlider from "@/components/sections/accreditation/AccreditationSlider";
import JsonLd from "@/components/seo/JsonLd";
import { images } from "@/lib/constants/assets";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Accreditations & Registration",
  description:
    "TSSR Council accreditations and registrations: ISO 9001:2015, ISO 21001:2018, ISO 29990:2010, MSME, NGO, trademark and copyright registrations, IAS and IAF accredited QMS certification.",
  path: "/accreditation",
  keywords: ["TSSR accreditation", "ISO 9001 education", "ISO 21001", "MSME registered council"],
});

export default function AccreditationPage() {
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Accreditations", path: "/accreditation" }])} />
      <PageHeader title="Accreditations & Registration" subtitle="Our Accreditations" />
      <div className="max-w-[85rem] h-96 mx-auto px-4 py-20 ">
        <AccreditationSlider />
      </div>
      <div className="max-w-[85rem] h-full mx-auto px-4 py-20 ">
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-10 flex-wrap mt-8">
          {images.partners.map((item, i) => (
            <div className="w-full max-w-sm" key={i}>
              <img src={item} alt={`Accreditation certificate logo ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
