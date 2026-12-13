import { getSitePhotos } from "@/content";
import { pageMetadata } from "@/i18n/metadata";
import PageSections from "@/i18n/PageSections";
// Imported directly, not through next/dynamic + spinner: dynamic hid the page in a
// Suspense boundary revealed by a script at the end of the HTML (held FCP/LCP back).
import ServicesContent from "@/components/ServicesContent";

const HERO_PHOTO = "/gallery/RC2.JPG";
const CTA_PHOTO = "/gallery/RC1.JPG";

export async function generateMetadata({ params }) {
    const { lang } = await params;
    return {
        ...pageMetadata(lang, "services", "/services"),
        robots: { index: true, follow: true },
    };
}

export default async function ServicesPage({ params }) {
    const { lang } = await params;
    const images = getSitePhotos(lang).images;
    const heroPhoto = images.find((img) => img.src === HERO_PHOTO);
    const ctaPhoto = images.find((img) => img.src === CTA_PHOTO);
    return <PageSections lang={lang} names={["servicesPage","faq"]}>
      <ServicesContent heroPhoto={heroPhoto} ctaPhoto={ctaPhoto} />
    </PageSections>;
}
