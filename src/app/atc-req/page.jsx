import AtcRequestForm from "@/features/atc/AtcRequestForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "ATC Registration",
  description:
    "Register your institution as a TSSR Council Authorized Training Centre (ATC). Submit centre details and choose the courses you want to offer.",
  path: "/atc-req",
  keywords: ["ATC registration", "authorized training centre registration"],
});

export default function AtcRequestPage() {
  return (
    <div>
      <div className="w-full h-20 md:h-40"></div>
      <AtcRequestForm />
    </div>
  );
}
