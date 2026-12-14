import ContactView from "@/features/contact/ContactView";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact TSSR Council – TSSR Bhavan, Thamarassery, Calicut, Kerala 673573. Phone +91 9400867461, email tssrcouncil@gmail.com. Enquire about franchise and courses.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact Us", path: "/contact" }])} />
      <ContactView />
    </>
  );
}
