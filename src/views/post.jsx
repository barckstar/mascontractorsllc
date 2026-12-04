import JsonLd from "@/components/JsonLd";
import { notFound, permanentRedirect } from "next/navigation";
import { getPosts, getPostSummaries, getPostBySlug, isRetired } from "@/content";
import { getDictionary } from "@/i18n/dictionaries";
import { OG_LOCALE, SITE_URL, alternatesFor, localePath, siteUrl } from "@/i18n/config";
import BlogPostContent from "@/components/BlogPostContent";
import PageSections from "@/i18n/PageSections";
import { pageTitle } from "@/i18n/metadata";

export async function generateStaticParams() {
    return (await getPosts("en")).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
    const { lang, slug } = await params;
    const post = await getPostBySlug(lang, slug);
    if (!post) return {};
    const path = `/blog/${post.slug}`;

    return {
        title: pageTitle(post.metaTitle),
        description: post.metaDescription,
        alternates: alternatesFor(lang, path),
        openGraph: {
            title: post.metaTitle,
            description: post.metaDescription,
            url: SITE_URL + localePath(lang, path),
            type: "article",
            locale: OG_LOCALE[lang],
            publishedTime: post.publishDate,
        },
    };
}

export default async function BlogPostPage({ params }) {
    const { lang, slug } = await params;
    const post = await getPostBySlug(lang, slug);
    if (!post) {
        if (await isRetired(lang, slug)) permanentRedirect(localePath(lang, "/blog"));
        notFound();
    }
    const t = getDictionary(lang);
    const url = SITE_URL + localePath(lang, `/blog/${post.slug}`);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription,
        image: post.image?.startsWith("http") ? post.image : `https://mascontractors.com${post.image ?? ""}`,
        datePublished: post.publishDate,
        dateModified: post.reviewed || post.publishDate,
        ...(post.references?.length ? { citation: post.references.map((r) => r.url) } : {}),
        inLanguage: lang,
        author: {
            "@type": "Organization",
            name: "MAS Contractors LLC",
            url: "https://mascontractors.com",
        },
        publisher: {
            "@type": "Organization",
            name: "MAS Contractors LLC",
            logo: {
                "@type": "ImageObject",
                url: "https://mascontractors.com/IMG_0271.png",
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": url,
        },
        keywords: post.category,
        articleSection: post.category,
    };

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": t.breadcrumbs.home, "item": siteUrl(lang, "/") },
            { "@type": "ListItem", "position": 2, "name": t.breadcrumbs.blog, "item": SITE_URL + localePath(lang, "/blog") },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": url }
        ]
    };

    return (
        <>
            <JsonLd data={jsonLd} />
            <JsonLd data={breadcrumbJsonLd} />
            <PageSections lang={lang} names={["blogPost","blogPage"]}>
      <BlogPostContent post={post} posts={await getPostSummaries(lang)} />
    </PageSections>
        </>
    );
}
