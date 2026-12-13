import { getGallery } from "@/content";
import { pageMetadata } from "@/i18n/metadata";
import PageSections from "@/i18n/PageSections";
// Imported directly, not through next/dynamic + spinner: dynamic hid the page in a
// Suspense boundary revealed by a script at the end of the HTML (held FCP/LCP back).
import GalleryContent from "@/components/GalleryContent";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, "gallery", "/gallery");
}

export default async function GalleryPage({ params }) {
  const { lang } = await params;
  return <PageSections lang={lang} names={["galleryPage"]}>
      <GalleryContent gallery={await getGallery(lang)} />
    </PageSections>;
}
