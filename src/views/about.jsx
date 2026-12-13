import { getSitePhotos } from "@/content";
import { aboutPhotoPaths } from "@/content/aboutPhotos";
import { pageMetadata } from "@/i18n/metadata";
import PageSections from "@/i18n/PageSections";
// Imported directly, not through next/dynamic + spinner: dynamic hid the page in a
// Suspense boundary revealed by a script at the end of the HTML (held FCP/LCP back).
import AboutPageContent from "@/components/AboutPageContent";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "about", "/about");
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const paths = aboutPhotoPaths();
  const photos = Object.fromEntries(
    getSitePhotos(lang).images
      .filter((img) => paths.has(img.src))
      .map(({ src, width, height, alt }) => [src, { src, width, height, alt }])
  );
  return <PageSections lang={lang} names={["aboutPage","certifications"]}>
      <AboutPageContent photos={photos} />
    </PageSections>;
}
