import FrDiscription from "@/components/sections/franchise/FrDiscription";
import FranchiseIconSec from "@/components/sections/franchise/FranchiseIconSec";
import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Authorised Training Centre Franchise",
  description:
    "Start an Authorised Training Centre with a TSSR Council franchise – low investment, 1400+ approved courses and ISO recognised certification for your students.",
  path: "/franchise",
  keywords: ["education franchise India", "training centre franchise", "ATC franchise"],
});

export default function FranchisePage() {
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Franchise", path: "/franchise" }])} />
      <PageHeader title="Authorised Training center" subtitle="Get Franchise for starting a course at low investment to provide quality education." />
      <FranchiseIconSec />
      <FrDiscription />
    </div>
  );
}
