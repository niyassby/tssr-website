import AboutCenter from "@/components/sections/about/AboutCenter";
import AboutInfo from "@/components/sections/about/AboutInfo";
import AboutUsSection from "@/components/sections/about/AboutUsSection";
import Logos from "@/components/sections/home/Logos";
import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "About TSSR Council – one of India's fastest growing education franchise organisations with 1400+ certified courses, 1000+ Authorized Training Centres in 22+ states, offices in New Delhi and Calicut, Kerala.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "About Us", path: "/about" }])} />
      <PageHeader title="About Us" subtitle="Get Franchise for starting a course at low investment to provide quality education." />
      <AboutUsSection />
      <AboutCenter />
      <Logos />
      <AboutInfo />
    </div>
  );
}
