import TsccHero from "@/components/sections/tscc/TsccHero";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "TSCC – Technical Skill Certification Council",
  description:
    "TSCC (TSSR Skill Certification Council) – India's leading and largest certification body, a division of TSSR Council established in 2019 to empower youth through skill certification.",
  path: "/tscc",
  image: "/images/brand/tscc.png",
  keywords: ["TSCC", "TSSR Skill Certification Council", "skill certification India"],
});

export default function TsccPage() {
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "TSCC", path: "/tscc" }])} />
      <TsccHero />
    </div>
  );
}
