import { BUSINESS } from "@/content/business";
import { getServiceSummaries } from "@/content";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { siteUrl } from "@/i18n/config";
import JsonLd from "@/components/JsonLd";
import ChesterfieldContent from "@/components/ChesterfieldContent";

const PATH = "/chesterfield-va";

export async function generateMetadata({ params }) {
    const { lang } = await params;
    return pageMetadata(lang, "chesterfield", PATH);
}

// Server-rendered: texts come straight from the dictionary, so nothing extra
// rides in the client payload (no PageSections needed).
export default async function ChesterfieldPage({ params }) {
    const { lang } = await params;
    const dict = getDictionary(lang);
    const t = dict.chesterfieldPage;
    const services = getServiceSummaries(lang);
    const url = siteUrl(lang, PATH);
    const license = (s) => s.replace("{license}", BUSINESS.license.number);

    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            "url": url,
            "name": dict.meta.chesterfield.title,
            "description": dict.meta.chesterfield.description,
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
                "@type": "AdministrativeArea",
                "name": "Chesterfield County, Virginia",
                "sameAs": "https://www.wikidata.org/wiki/Q340608",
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
