import { BUSINESS } from "@/content/business";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { siteUrl } from "@/i18n/config";
import JsonLd from "@/components/JsonLd";
import CommercialContent from "@/components/CommercialContent";

const PATH = "/commercial-construction";

export async function generateMetadata({ params }) {
    const { lang } = await params;
    return pageMetadata(lang, "commercial", PATH);
}

export default async function CommercialPage({ params }) {
    const { lang } = await params;
    const dict = getDictionary(lang);
    const t = dict.commercialPage;
    const url = siteUrl(lang, PATH);
    const license = (s) => s.replace("{license}", BUSINESS.license.number);

    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            "url": url,
            "name": dict.meta.commercial.title,
            "description": dict.meta.commercial.description,
            "inLanguage": lang,
            "about": { "@id": `${BUSINESS.url}/#organization` },
            "citation": [t.sources.classes, BUSINESS.license.lookupUrl],
        },
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Commercial Construction",
            "name": t.h1,
            "provider": { "@id": `${BUSINESS.url}/#organization` },
            "areaServed": [
                { "@type": "City", "name": "Richmond", "sameAs": "https://www.wikidata.org/wiki/Q43421" },
                { "@type": "AdministrativeArea", "name": "Chesterfield County, Virginia", "sameAs": "https://www.wikidata.org/wiki/Q340608" },
                { "@type": "City", "name": "Henrico" },
            ],
            "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": t.buildTitle,
                "itemListElement": t.groups.flatMap((g) => g.items).map((name) => ({
                    "@type": "Offer",
                    "itemOffered": { "@type": "Service", "name": name },
                })),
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
            <CommercialContent lang={lang} t={t} strip={dict.workStrip} />
        </>
    );
}
