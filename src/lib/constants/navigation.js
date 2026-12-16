import { documents } from "./assets";

// `open: true` → opens a document in a new tab (plain <a>), otherwise an internal route (next/link).

export const homeLinks = [
  { name: "TSSR", link: "/" },
  { name: "TSCC", link: "/tscc" },
];

// Grouped by audience (Adviciya audit §4): who is looking, not what the page is.
export const navlinks = [
  {
    title: "Courses",
    items: [
      { name: "TSSR Courses", open: false, link: "/course" },
      { name: "Academic Calendar", open: true, link: documents.academicCalendar },
      { name: "Student Affidavit", open: true, link: documents.studentAffidavit },
      { name: "FAQs", open: false, link: "/faqs" },
    ],
  },
  {
    title: "Students",
    items: [
      { name: "Download Hall Ticket", open: false, link: "/hall-ticket" },
      { name: "Check Result", open: false, link: "/check-result" },
      { name: "Certificate Verification", open: false, link: "/certificate-verification" },
      { name: "Sample Mark List", open: true, link: documents.sampleMarkList },
      { name: "Sample Certificate", open: true, link: documents.sampleCertificate },
      { name: "Downloads", open: false, link: "/downloads" },
    ],
  },
  {
    title: "Training Centres",
    items: [
      { name: "Franchise", open: false, link: "/franchise" },
      { name: "State Franchise", open: false, link: "/state-franchise" },
      { name: "ATC Registration", open: false, link: "/atc-req" },
      { name: "Accreditations", open: false, link: "/accreditation" },
      { name: "Authorized Study Centres", open: false, link: "/atc-verification" },
      { name: "Downloads", open: false, link: "/downloads" },
    ],
  },
  {
    title: "Gallery & Events",
    items: [
      { name: "Gallery", open: false, link: "/gallery" },
      { name: "Events", open: false, link: "/events" },
    ],
  },
];

export const footerLinks = [
  {
    title: "Students",
    items: [
      { name: "Download Hall Ticket", link: "/hall-ticket" },
      { name: "Check Result", link: "/check-result" },
      { name: "Certificate Verification", link: "/certificate-verification" },
      { name: "FAQs", link: "/faqs" },
      { name: "Events", link: "/events" },
    ],
  },
  {
    title: "Training Centres",
    items: [
      { name: "Franchise", link: "/franchise" },
      { name: "State Franchise", link: "/state-franchise" },
      { name: "Accreditations", link: "/accreditation" },
      { name: "ATC Registration", link: "/atc-req" },
      { name: "Authorized Study Centres", link: "/atc-verification" },
      { name: "Downloads", link: "/downloads" },
      { name: "Gallery", link: "/gallery" },
    ],
  },
];
