import { siteConfig, SITE_URL } from "@/lib/constants/site";

/**
 * Build page metadata with sensible defaults (title template is applied by the root layout).
 * @param {{ title?: string, description?: string, path?: string, image?: string, keywords?: string[], noIndex?: boolean }} opts
 */
export function buildMetadata({ title, description, path = "/", image, keywords = [], noIndex = false } = {}) {
  const desc = description || siteConfig.description;
  const ogImage = image || siteConfig.ogImage;
  return {
    title,
    description: desc,
    keywords: [...keywords, ...siteConfig.keywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.name,
      title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
      description: desc,
      locale: siteConfig.locale,
      images: [{ url: ogImage, alt: title || siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
      description: desc,
      images: [ogImage],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    alternateName: siteConfig.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}${siteConfig.logo}`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    foundingDate: "2019",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    sameAs: Object.values(siteConfig.social),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: SITE_URL,
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function eventJsonLd(event, path) {
  if (!event) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.eventName,
    description: event.eventProgram || event.eventName,
    startDate: event.date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    image: event.image ? [event.image] : undefined,
    location: { "@type": "Place", name: event.location || siteConfig.name, address: event.location },
    organizer: { "@type": "Organization", name: siteConfig.name, url: SITE_URL },
    offers: {
      "@type": "Offer",
      price: Number(event.fee) || 0,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}${path}`,
    },
  };
}

/** FAQPage structured data. @param {{question: string, answer: string}[]} items */
export function faqJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** ItemList of Course structured data. @param {{name: string, description: string}[]} courses */
export function courseListJsonLd(courses, path) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: `${SITE_URL}${path}`,
    itemListElement: courses.map((course, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: course.description,
        provider: { "@type": "Organization", name: siteConfig.name, sameAs: SITE_URL },
      },
    })),
  };
}
