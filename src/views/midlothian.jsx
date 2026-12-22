import { BUSINESS } from "@/content/business";
import { getServiceSummaries } from "@/content";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { siteUrl } from "@/i18n/config";
import JsonLd from "@/components/JsonLd";
import ChesterfieldContent from "@/components/ChesterfieldContent";

const PATH = "/midlothian-va";

export async function generateMetadata({ params }) {
    const { lang } = await params;
    return pageMetadata(lang, "midlothian", PATH);
}

// Midlothian landing page: same layout as Chesterfield (ChesterfieldContent),
// own texts in dict.midlothianPage. Midlothian is a census-designated place in
// Chesterfield County (Census Bureau geocoder, checked 2026-12-21).
// Server-rendered: texts come straight from the dictionary, so nothing extra
// rides in the client payload (no PageSections needed).
export default async function MidlothianPage({ params }) {
    const { lang } = await params;
    const dict = getDictionary(lang);
    const t = dict.midlothianPage;
    const services = getServiceSummaries(lang);
    const url = siteUrl(lang, PATH);
    const license = (s) => s.replace("{license}", BUSINESS.license.number);

    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            "url": url,
            "name": dict.meta.midlothian.title,
            "description": dict.meta.midlothian.description,
            "inLanguage": lang,
            "about": { "@id": `${BUSINESS.url}/#organization` },
            "citation": [t.sources.permits, t.sources.residential],
        },
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "General Contractor",
            "name": t.h1,
            "provider": { "@id": `${BUSINESS.url}/#organization` },
            "areaServed": {
                "@type": "Place",
                "name": "Midlothian, Virginia",
                "containedInPlace": { "@type": "AdministrativeArea", "name": "Chesterfield County, Virginia", "sameAs": "https://www.wikidata.org/wiki/Q340608" },
                "sameAs": "https://www.wikidata.org/wiki/Q3312697",
            },
            "url": url,
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": t.faq.map((f) => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": { "@type": "Answer", "text": license(f.a) },
            })),
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": t.breadcrumbHome, "item": siteUrl(lang, "/") },
                { "@type": "ListItem", "position": 2, "name": t.breadcrumb, "item": url },
            ],
        },
    ];

    return (
        <>
            {jsonLd.map((d) => <JsonLd key={d["@type"]} data={d} />)}
            <ChesterfieldContent lang={lang} t={t} services={services} strip={dict.workStrip} area={dict.areaServices} />
        </>
    );
}
