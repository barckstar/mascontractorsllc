import { getGoogleReviews } from "@/lib/googleReviews";
import { getSitePhotos } from "@/content";
import { pageMetadata } from "@/i18n/metadata";
import PageSections from "@/i18n/PageSections";
// Imported directly, not through next/dynamic + spinner: dynamic hid the page in a
// Suspense boundary revealed by a script at the end of the HTML (held FCP/LCP back).
import ContactPageContent from "@/components/ContactPageContent";

const CONTACT_HERO_PHOTO = "/gallery/FR8.jpg";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "contact", "/contact");
}

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const reviews = await getGoogleReviews(lang);
  const heroPhoto = getSitePhotos(lang).images.find((img) => img.src === CONTACT_HERO_PHOTO);
  return <PageSections lang={lang} names={["contactPage","contactForm"]}>
      <ContactPageContent reviews={reviews} heroPhoto={heroPhoto} />
    </PageSections>;
}
