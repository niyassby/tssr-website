import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { documents } from "@/lib/constants/assets";
import { siteConfig } from "@/lib/constants/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

// NOTE: describes what this website actually collects (see the forms in src/features).
// TSSR Council should review the wording before relying on it as its legal policy.

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How TSSR Council collects, uses and protects the personal information you submit on tssrcouncil.com: contact enquiries, ATC registration, event registration, hall tickets, results and certificate verification.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "Information we collect",
    items: [
      "Contact form: your name, email address, subject and message.",
      "ATC registration: centre name, centre head, email address, phone number, place, district, state, pincode and the courses you select.",
      "Event registration: your admission number (TSSR students), or your name, email address, phone number, study centre and address (other participants).",
      "Hall ticket, result and certificate verification: the registration or certificate number and other details you enter to look up a record.",
      "Payments for paid events are processed by Razorpay. Card, UPI and bank details are entered on Razorpay's secure checkout and are not stored by TSSR Council.",
    ],
  },
  {
    title: "How we use your information",
    items: [
      "To answer your enquiry and contact you about it.",
      "To process ATC registrations and franchise requests.",
      "To register you for events, confirm payments and issue entry slips.",
      "To show hall tickets and results, and to let students, employers and others verify TSSR Council certificates and authorised study centres.",
    ],
  },
  {
    title: "Sharing",
    items: [
      "We do not sell your personal information.",
      "Information is shared only where needed to provide the service you asked for, for example with the study centre you are registered with, or with Razorpay to process a payment.",
    ],
  },
  {
    title: "Cookies and analytics",
    items: [
      "This website does not use advertising cookies. Embedded services such as Google Maps (on the About Us page) and Razorpay (on paid event pages) may set their own cookies under their own privacy policies.",
    ],
  },
  {
    title: "Your choices",
    items: [
      `To ask about, correct or delete the personal information you submitted, write to ${siteConfig.email} or call ${siteConfig.phone}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Privacy Policy", path: "/privacy-policy" }])} />
      <PageHeader title="Privacy Policy" subtitle="How TSSR Council handles the information you share on this website." />
      <div className="max-w-4xl mx-auto px-4 py-20 space-y-10 text-gray-700">
        <p>
          This policy explains what personal information {siteConfig.legalName} collects through this website and how it
          is used.
        </p>
        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
            <ul className="list-disc pl-6 space-y-2">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">Related documents</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <a className="text-theme-600 hover:underline" href={documents.refundPolicy} target="_blank" rel="noopener noreferrer">
                TSSR Refund Policy (PDF)
              </a>
            </li>
            <li>
              <a className="text-theme-600 hover:underline" href={documents.franchiseTerms} target="_blank" rel="noopener noreferrer">
                Franchise Terms and Conditions (PDF)
              </a>
            </li>
            <li>
              <Link className="text-theme-600 hover:underline" href="/contact">
                Contact TSSR Council
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
