import { BUSINESS } from "@/content/business";
import JsonLd from "@/components/JsonLd";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ReviewStrip, ReviewChip } from "@/components/ReviewAsk";
import { SocialMediaBar } from "@/components/socialMedia";
import { SpeedInsights } from "@vercel/speed-insights/next";
import MotionProvider from "@/components/MotionProvider";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getDictionary } from "@/i18n/dictionaries";
import { OG_LOCALE, SITE_URL, siteUrl } from "@/i18n/config";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = getDictionary(lang).meta.site;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: m.title, template: m.template },
    description: m.description,
    keywords: m.keywords,
    authors: [{ name: "MAS Contractors LLC" }],
    creator: "MAS Contractors LLC",
    publisher: "MAS Contractors LLC",
    formatDetection: { email: false, address: true, telephone: true },
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      url: siteUrl(lang, "/"),
      siteName: "MAS Contractors LLC",
      locale: OG_LOCALE[lang],
      type: "website",
    },
    // The image itself comes from each route's opengraph-image.jsx.
    twitter: { card: "summary_large_image" },
  };
}

// Everything around a page in one language: dictionary, navbar, footer and the
// organization JSON-LD. Used by app/(en)/layout.js and app/es/layout.js; the
// <html> itself comes from the single root layout (app/layout.js), which is
// what lets Next switch languages without a full page load.
export default async function SiteLayout({ children, params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const m = dict.meta.site;
  // Only what the navbar/footer/404 read goes into the layout; each page adds
  // its own sections with <PageSections> (see i18n/PageSections.jsx).
  const { common, nav, footer, site, notFound, reviewAsk } = dict;
  const clientDict = { common, nav, footer, site, notFound, reviewAsk };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "LocalBusiness"],
    "@id": `${BUSINESS.url}/#organization`,
    "name": BUSINESS.name,
    "legalName": BUSINESS.name,
    "description": m.orgDescription,
    "image": `${BUSINESS.url}/logo-square.png`,
    "logo": `${BUSINESS.url}/logo-square.png`,
    "url": BUSINESS.url,
    "telephone": BUSINESS.phoneE164,
    "email": BUSINESS.email,
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "license",
      "name": `Virginia ${BUSINESS.license.rank} Contractor License`,
      "identifier": BUSINESS.license.number,
      "url": BUSINESS.license.lookupUrl,
      "recognizedBy": { "@type": "GovernmentOrganization", "name": BUSINESS.license.board }
    },
    "foundingYear": "2014",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS.address.street,
      "addressLocality": BUSINESS.address.city,
      "addressRegion": BUSINESS.address.region,
      "postalCode": BUSINESS.address.postalCode,
      "addressCountry": BUSINESS.address.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      // Same pin as the Google Business Profile (read from its Maps link 2026-12-18).
      "latitude": 37.4975,
      "longitude": -77.6056
    },
    "areaServed": [
      { "@type": "City", "name": "Richmond", "sameAs": "https://www.wikidata.org/wiki/Q43668" },
      { "@type": "City", "name": "North Chesterfield" },
      { "@type": "City", "name": "Midlothian" },
      { "@type": "City", "name": "Glen Allen" },
      { "@type": "City", "name": "Henrico" },
      { "@type": "AdministrativeArea", "name": "Chesterfield County" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": m.catalogName,
      "itemListElement": m.catalog.map((name) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": name } }))
    },
    "knowsAbout": [
      "General Contracting",
      "Kitchen Remodeling",
      "Bathroom Remodeling",
      "Home Additions",
      "Roofing",
      "James Hardie Siding",
      "Trim Carpentry",
      "Tile Installation",
      "Commercial Construction",
      "Residential Remodeling",
      "Deck Building"
    ],
    // Profiles that describe this same business, so search engines and AI
    // assistants join them into one entity. BBB is the accredited profile
    // (ID 63417310, the one the seal links to); Yelp is the listing managed
    // from the info@ account.
    "hasMap": "https://www.google.com/maps?cid=10366607539159563905",
    "sameAs": [
      "https://www.facebook.com/buildandrenovaterva",
      "https://www.instagram.com/mascontractorsva/",
      "https://www.google.com/maps?cid=10366607539159563905",
      "https://www.houzz.com/professionals/general-contractors/mas-contractors-llc-pfvwus-pf~852168474",
      "https://www.bbb.org/us/va/north-chesterfield/profile/construction/mas-contractors-llc-0603-63417310",
      "https://www.yelp.com/biz/mas-contractors-north-chesterfield-2"
    ],
    "priceRange": "$$",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "17:00"
    }
  };

  return (
    <>
        <I18nProvider lang={lang} dict={clientDict}>
        <MotionProvider>
          <Navbar />
          <SocialMediaBar />
          {children}
          <SpeedInsights />
          <ReviewStrip />
          <Footer />
          <ReviewChip />
        </MotionProvider>
        </I18nProvider>
        <JsonLd id="json-ld-schema" data={jsonLd} />
    </>
  );
}
