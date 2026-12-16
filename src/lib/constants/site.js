// Central site configuration used by layout, SEO metadata, JSON-LD and the sitemap.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tssrcouncil.com").replace(/\/$/, "");

/** Study-centre portal (external app). */
export const PORTAL_URL = (process.env.NEXT_PUBLIC_APP_URL || "").replace(/\/$/, "");

export const siteConfig = {
  name: "TSSR Council",
  legalName: "Technical Study and Skill Research (TSSR) Council",
  shortName: "TSSR",
  url: SITE_URL,
  description:
    "TSSR Council provides franchise to Authorized Training Centres, ISO and authority-recognised certification for 1400+ skill development, technical, paramedical and management courses across India.",
  keywords: [
    "TSSR Council",
    "TSSR",
    "TSCC",
    "Technical Study and Skill Research Council",
    "education franchise",
    "Authorized Training Centre",
    "ATC registration",
    "skill development courses",
    "paramedical courses",
    "certificate verification",
    "hall ticket download",
    "result check",
    "Kerala",
    "India",
  ],
  locale: "en_IN",
  ogImage: "/images/hero-bg.jpg",
  logo: "/images/brand/logo.png",
  email: "tssrcouncil@gmail.com",
  phone: "+91 9400867461",
  adminPhone: "+91 8848426310",
  address: {
    street: "TSSR Bhavan, Thamarassery",
    locality: "Calicut",
    region: "Kerala",
    postalCode: "673573",
    country: "IN",
    full: "TSSR Council, TSSR Bhavan, Thamarassery, Calicut, Kerala, 673573",
  },
  registeredOffice: "New Delhi B - 38 UGF, Vishal Enclave, Rajouri Garden, New Delhi - 11002",
  social: {
    facebook: "https://www.facebook.com/share/1GTCvvGvZf/?mibextid=wwXIfr",
    instagram:
      "https://www.instagram.com/tssrcouncilofficial?igsh=MWRsZzVoNG12ZjUwaA%3D%3D&utm_source=qr",
    // WhatsApp chat with the customer-care number (+91 9400867461).
    whatsapp: "https://wa.me/919400867461",
    // No official X (Twitter) account known yet. Icons with an empty URL are not shown;
    // add the profile URL here and the X icon appears in the header and footer.
    x: "",
  },
};
