import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { documents } from "@/lib/constants/assets";
import { siteConfig } from "@/lib/constants/site";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

// Content from TSSR Council's own FAQ document (public/documents/faqs.pdf), lightly copy-edited
// ("SSCC" → "TSCC", grammar). Keep it in sync with that PDF.

export const metadata = buildMetadata({
  title: "FAQs – TSCC Skill Certification",
  description:
    "Frequently asked questions about TSCC Skill Certification by TSSR Council: eligibility, fees, test methods, passing percentage, re-tests, certificate validity and online verification.",
  path: "/faqs",
  keywords: ["TSCC FAQ", "skill certification India", "skill card", "TSSR certificate verification"],
});

const benefits = [
  "Opens career avenues in various sectors",
  "Get certified in areas where you are not formally educated",
  "Improves your chances of employment",
  "No age limit (18 years or older on the test date) and no basic qualification needed",
  "No written exam; flexible testing methods",
  "Embassy / Apostille attestation",
  "Online verification through this website and immediate verification report",
  "Lifetime validity, no renewal required",
  "Minimum 6 months of experience in the skill or trade",
  "Builds professional credibility and earning potential",
];

const faqs = [
  {
    q: "What is TSCC?",
    a: "TSCC – TSSR Skill Certification Council is a division and new venture of TSSR Council. It conducts skill testing and certification exams/assessments to improve employability. Candidates use TSCC Skill Certifications as certification of their skills and knowledge. Through TSCC skill testing centre (STC) assessments, people who learned outside a formal classroom can get certified by appearing in standardised exams conducted at proctored centres across the country.",
  },
  {
    q: "What is Skill Certification?",
    a: "Skill Certification is a professional skill test conducted to assure that a person is qualified to perform a job. It is proof that the candidate has the skills required to do the job.",
  },
  {
    q: "What is a Skill Card?",
    a: "A Skill Card is issued along with the Skill Certificate. It shows employers what skill a person has and which certification they have been awarded, proving they have the skills, qualifications and experience to do the job well and safely.",
  },
  {
    q: "What are the eligibility criteria?",
    a: "There is no minimum academic qualification for the TSCC Skill Test. The candidate must be 18 years old on the test date, have more than 6 months of experience in the particular skill and submit a valid original experience certificate.",
  },
  {
    q: "What is the duration of the course?",
    a: "There is no course duration for certification. The candidate appears for an exam/assessment (viva-voce and practical). Exams are conducted through TSCC Skill Testing Centres all over India on a daily basis, and candidates can choose the exam date that suits them.",
  },
  {
    q: "How will the certification help me?",
    a: "Certifications are available in many work skills. Candidates are advised to take certifications aligned with their current vocation, job or studies, and build on their existing strengths.",
  },
  {
    q: "What are the fees for skill testing and the skill certificate?",
    a: "Testing fees vary by skill and are paid to the Skill Testing Centre (STC) as registration/admission/testing fees. The Skill Certificate and Skill Card fee is Rs. 1000 (Rupees one thousand only), paid to TSCC through the STC.",
  },
  {
    q: "How do I register?",
    a: "Candidates can register and take admission for the skill test through a TSCC Skill Testing Centre at any time.",
  },
  {
    q: "How many days does the skill test take?",
    a: "There is no minimum; it depends on the skill. The skill test must be held within 7 days of admission.",
  },
  {
    q: "How long does it take to get the certificate?",
    a: "The hard copy, where applicable, takes 7–10 working days after the skill test. Online verification is available once the hard copy has been generated.",
  },
  {
    q: "What test methods are used?",
    a: "There is no theory or written exam, only a practical test or viva-voce.",
  },
  {
    q: "What is the passing percentage?",
    a: "The passing percentage is 60%.",
  },
  {
    q: "How many attempts can I take?",
    a: "One exam attempt per registration, with no limit on re-appearing. Candidates who do not pass register for a re-test by paying an additional fee.",
  },
  {
    q: "Can I reschedule the test?",
    a: "Yes, candidates can reschedule the test until the test date.",
  },
  {
    q: "Is the test available only in India? Can international candidates apply?",
    a: "Registration is done in India through TSCC Skill Testing Centres. Candidates living outside India can follow the same process.",
  },
  {
    q: "Do I need to renew my certificate?",
    a: "No. The Skill Certificate and Skill Card do not expire; they are valid for life.",
  },
  {
    q: "When is the result declared?",
    a: "Results are displayed immediately after the test. Successful candidates usually receive the hard copy certificate within 7–10 working days, and the certificate can be verified on this website.",
  },
];

export default function FaqsPage() {
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "FAQs", path: "/faqs" }])} />
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      <PageHeader title="Frequently Asked Questions" subtitle="TSCC Skill Certification – a division of TSSR Council." />
      <div className="max-w-4xl mx-auto px-4 py-20 space-y-10 text-gray-700">
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">Benefits of TSCC Skill Certification</h2>
          <ul className="list-disc pl-6 space-y-1">
            {benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">Questions and answers</h2>
          <div className="divide-y border rounded-lg">
            {faqs.map((f) => (
              <details key={f.q} className="group p-4">
                <summary className="cursor-pointer font-semibold text-gray-900">{f.q}</summary>
                <p className="mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
        <p>
          Still have a question? Contact your Skill Testing Centre or TSSR Council at{" "}
          <a className="text-theme-600 hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> /{" "}
          <a className="text-theme-600 hover:underline" href="tel:+919400867461">{siteConfig.phone}</a>. You can also{" "}
          <Link className="text-theme-600 hover:underline" href="/certificate-verification">verify a certificate</Link> or{" "}
          <a className="text-theme-600 hover:underline" href={documents.faqs} target="_blank" rel="noopener noreferrer">download the FAQ (PDF)</a>.
        </p>
      </div>
    </div>
  );
}
