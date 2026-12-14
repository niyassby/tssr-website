import { documents } from "./assets";

// `open: true` → opens a document in a new tab (plain <a>), otherwise an internal route (next/link).

export const homeLinks = [
  { name: "TSSR", link: "/" },
  { name: "TSCC", link: "/tscc" },
];

export const navlinks = [
  {
    title: "Courses",
    items: [
      { name: "Academic Calendar", open: true, link: documents.academicCalendar },
      { name: "TSSR Courses", open: false, link: "/course" },
      { name: "Student Affidavit", open: true, link: documents.studentAffidavit },
    ],
  },
  {
    title: "Examination",
    items: [
      { name: "Download Hall Ticket", open: false, link: "/hall-ticket" },
      { name: "Check Result", open: false, link: "/check-result" },
    ],
  },
  {
    title: "Services",
    items: [
      { name: "Franchise", open: false, link: "/franchise" },
      { name: "State Franchise", open: false, link: "/stage-franchise" },
      { name: "Accreditations", open: false, link: "/accreditation" },
      { name: "Certificate Verification", open: false, link: "/certificate-verification" },
      { name: "Authorized Study Centres", open: false, link: "/atc-verification" },
      { name: "ATC Registration", open: false, link: "/atc-req" },
      { name: "Gallery", open: false, link: "/gallery" },
      { name: "Downloads", open: false, link: "/downloads" },
      { name: "Sample Mark List", open: true, link: documents.sampleMarkList },
      { name: "Sample Certificate", open: true, link: documents.sampleCertificate },
      { name: "Events", open: false, link: "/events" },
    ],
  },
];

export const footerLinks = [
  {
    title: "Examination",
    items: [
      { name: "Download Hall Ticket", link: "/hall-ticket" },
      { name: "Check Result", link: "/check-result" },
      // Was "/download-result" (route never existed → 404). Result PDF is printed from /check-result.
      { name: "Download Result", link: "/check-result" },
      // Was "/" in the React app (bug) — now points at the real page.
      { name: "Certificate Verification", link: "/certificate-verification" },
    ],
  },
  {
    title: "Services",
    items: [
      { name: "Franchise", link: "/franchise" },
      { name: "Accreditations", link: "/accreditation" },
      { name: "Certificate Verification", link: "/certificate-verification" },
      { name: "ATC Registration", link: "/atc-req" },
      { name: "Gallery", link: "/gallery" },
      { name: "Downloads", link: "/downloads" },
    ],
  },
];
