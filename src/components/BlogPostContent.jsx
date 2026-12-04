"use client";
import { BUSINESS } from "@/content/business";
import React from "react";
import { m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BiRightArrowAlt } from "react-icons/bi";
import { FaClock, FaCheckCircle, FaLightbulb } from "react-icons/fa";
import { useI18n } from "@/i18n/I18nProvider";
import { CATEGORY_COLORS, formatDate } from "./BlogContent";
import { EASE, PrimaryCta, GlowCard } from "./ui";

// Renders "[anchor](/internal/path)" as an internal link; everything else stays plain text.
// Solo rutas que empiezan con UNA "/" y sin barra invertida: "//otro.com" (o con barra invertida,
// que el navegador lee igual) llevaría a otro dominio, así que se queda como texto.
function RichText({ text }) {
    const { href } = useI18n();
    return text.split(/(\[[^\]]+\]\([/](?![/\\])[^)\s\\]*\))/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([/](?![/\\])[^)\s\\]*)\)$/);
        return m ? (
            <Link key={i} href={href(m[2])} className="text-secondary underline underline-offset-2 hover:text-white transition-colors">
                {m[1]}
            </Link>
        ) : (
            part
        );
    });
}

function ContentBlock({ block }) {
    const { href } = useI18n();
    switch (block.type) {
        case "lead":
            return (
                <p className="text-xl md:text-2xl text-gray-300 font-body leading-relaxed mb-10 border-l-4 border-secondary pl-6">
                    {block.text}
                </p>
            );
        case "p":
            return (
                <p className="text-gray-400 font-body text-lg leading-relaxed mb-6">
                    <RichText text={block.text} />
                </p>
            );
        case "h2":
            return (
                <h2 className="text-2xl md:text-3xl font-contrax text-white uppercase tracking-wide mt-14 mb-5">
                    {block.text}
                </h2>
            );
        case "h3":
            return (
                <h3 className="text-xl font-contrax text-secondary uppercase tracking-wide mt-8 mb-4">
                    {block.text}
                </h3>
            );
        case "ul":
            return (
                <ul className="space-y-3 mb-8 ml-2">
                    {block.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <FaCheckCircle className="text-secondary mt-1.5 flex-shrink-0" size={13} />
                            <span className="text-gray-400 font-body text-base leading-relaxed">{item}</span>
                        </li>
                    ))}
                </ul>
            );
        case "ol":
            return (
                <ol className="space-y-4 mb-8 ml-2">
                    {block.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-4">
                            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-secondary/10 border border-secondary/30 text-secondary font-contrax text-xs flex items-center justify-center mt-0.5">
                                {i + 1}
                            </span>
                            <span className="text-gray-400 font-body text-base leading-relaxed">{item}</span>
                        </li>
                    ))}
                </ol>
            );
        case "table":
            return (
                <div className="overflow-x-auto mb-10 rounded-2xl border border-white/10">
                    <table className="w-full text-sm font-body">
                        <thead>
                            <tr className="bg-[#252525] border-b border-white/10">
                                {block.headers.map((h, i) => (
                                    <th key={i} className="text-left px-5 py-4 text-secondary font-contrax text-xs tracking-wider uppercase">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {block.rows.map((row, ri) => (
                                <tr key={ri} className={`border-b border-white/5 ${ri % 2 === 0 ? "bg-[#1a1a1a]" : "bg-[#1e1e1e]"}`}>
                                    {row.map((cell, ci) => (
                                        <td key={ci} className={`px-5 py-4 leading-snug ${ci === 0 ? "text-white font-medium" : "text-gray-400"}`}>
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        case "cta":
            return (
                <div className="my-12 bg-[#191919] border border-secondary/20 rounded-2xl p-8 md:p-10">
                    <h3 className="text-xl md:text-2xl font-contrax text-white uppercase mb-3">{block.title}</h3>
                    <p className="text-gray-400 font-body text-base mb-6 leading-relaxed">{block.text}</p>
                    <Link href={href(block.link)}>
                        <m.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="bg-secondary text-primary font-contrax py-3 px-8 rounded-full hover:bg-white transition-all duration-300 text-sm inline-flex items-center gap-2"
                        >
                            {block.linkText} <BiRightArrowAlt size={16} />
                        </m.button>
                    </Link>
                </div>
            );
        case "image":
            return (
                <figure className="my-10">
                    <Image
                        src={block.src}
                        alt={block.alt}
                        width={block.width}
                        height={block.height}
                        sizes="(min-width: 1024px) 896px, 100vw"
                        className="w-full h-auto rounded-2xl"
                    />
                    <figcaption className="mt-3 text-sm text-gray-400 font-body leading-relaxed">
                        {block.caption}
                        <span className="block text-gray-500">
                            {block.creditUrl ? (
                                <a href={block.creditUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-secondary">
                                    {block.credit}
                                </a>
                            ) : block.credit}
                        </span>
                    </figcaption>
                </figure>
            );
        case "tip":
            return (
                <div className="my-8 flex items-start gap-4 bg-secondary/5 border border-secondary/20 rounded-2xl p-6">
                    <FaLightbulb className="text-secondary flex-shrink-0 mt-1" size={18} />
                    <p className="text-gray-300 font-body text-base leading-relaxed">{block.text}</p>
                </div>
            );
        default:
            return null;
    }
}

export default function BlogPostContent({ post, posts }) {
    const { t, lang, href } = useI18n();
    const b = t.blogPost;
    const others = posts.filter((p) => p.slug !== post.slug);
    const picked = (post.relatedPosts ?? []).map((slug) => others.find((p) => p.slug === slug)).filter(Boolean);
    const relatedPosts = [...picked, ...others.filter((p) => !picked.includes(p))].slice(0, 3);

    return (
        <div className="bg-primary min-h-screen overflow-hidden">

            {/* Hero */}
            <section className="pt-44 pb-0 relative z-10">
                <div className="container mx-auto px-6 lg:px-16 max-w-4xl">
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <Link
                            href={href("/blog")}
                            className="inline-flex items-center gap-2 text-secondary font-contrax text-xs tracking-widest mb-8 hover:gap-4 transition-all"
                        >
                            <span className="rotate-180 inline-block"><BiRightArrowAlt size={16} /></span>
                            {b.allArticles}
                        </Link>

                        <div className="flex items-center gap-3 mb-6">
                            <span className={`text-xs font-contrax tracking-wider px-3 py-1.5 rounded-full ${CATEGORY_COLORS[post.categoryId] || "bg-white/5 text-gray-400"}`}>
                                {post.category}
                            </span>
                            <span className="text-gray-500 font-body text-sm flex items-center gap-1.5">
                                <FaClock size={12} /> {post.readTime}
                            </span>
                            <span className="text-gray-600 font-body text-sm">{formatDate(post.publishDate, lang)}</span>
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-contrax text-white mb-8 uppercase tracking-wide leading-tight">
                            {post.title}
                        </h1>

                        <p className="text-lg text-gray-400 font-body leading-relaxed mb-10 max-w-3xl">
                            {post.excerpt}
                        </p>
                    </m.div>
                </div>
            </section>

            {/* Hero Image */}
            <section className="relative h-72 md:h-[480px] mb-0">
                <Image
                    src={post.image}
                    alt={post.imgAlt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
            </section>

            {/* Article Body */}
            <section className="py-16">
                <div className="container mx-auto px-6 lg:px-16 max-w-4xl">
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {post.content.map((block, i) => (
                            <ContentBlock key={i} block={block} />
                        ))}
                    </m.div>

                    {/* References */}
                    {(post.references?.length > 0 || post.usesCompanyData || post.regulatory) && (
                        <aside className="mt-16 pt-10 border-t border-white/10" aria-labelledby="post-references">
                            <h2 id="post-references" className="text-xl font-contrax text-white uppercase tracking-wide mb-5">
                                {b.references}
                            </h2>
                            {post.references?.length > 0 && (
                                <ol className="list-decimal pl-6 space-y-2 text-sm text-gray-400 font-body leading-relaxed">
                                    {post.references.map((ref) => (
                                        <li key={ref.url}>
                                            <a href={ref.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-secondary break-words">
                                                {ref.name}
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            )}
                            <div className="mt-5 space-y-2 text-sm text-gray-500 font-body leading-relaxed">
                                {post.reviewed && <p>{b.verifiedOn} {formatDate(post.reviewed, lang)}</p>}
                                {post.usesCompanyData && <p>{b.companyData}</p>}
                                {post.regulatory && <p>{b.legalNote}</p>}
                            </div>
                        </aside>
                    )}

                    {/* Author Footer */}
                    <div className="mt-16 pt-10 border-t border-white/10 flex items-start gap-5">
                        <div className="w-14 h-14 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-secondary font-contrax text-lg">M</span>
                        </div>
                        <div>
                            <p className="text-white font-contrax text-sm uppercase tracking-wider mb-1">MAS Contractors LLC</p>
                            <p className="text-gray-500 font-body text-sm leading-relaxed">
                                {b.authorBio}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Articles */}
            <section className="bg-[#191919] py-24">
                <div className="container mx-auto px-6 lg:px-16">
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12"
                    >
                        <h2 className="text-2xl md:text-4xl font-contrax text-white uppercase">
                            {b.moreA}<span className="text-secondary">{b.moreB}</span>
                        </h2>
                    </m.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {relatedPosts.map((p, i) => (
                            <m.article
                                key={p.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-[#252525] rounded-2xl overflow-hidden border border-white/5 hover:border-secondary/30 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(159,227,0,0.08)] transition-all duration-500"
                            >
                                <div className="relative h-44 overflow-hidden">
                                    <Image
                                        src={p.image}
                                        alt={p.imgAlt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover transition-all duration-700 group-hover:brightness-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#252525] via-[#252525]/20 to-transparent" />
                                </div>
                                <div className="p-6">
                                    <span className="text-gray-500 font-body text-xs flex items-center gap-1 mb-3">
                                        <FaClock size={10} /> {p.readTime}
                                    </span>
                                    <h3 className="text-base font-contrax text-white uppercase leading-snug mb-4 group-hover:text-secondary transition-colors">
                                        {p.title}
                                    </h3>
                                    <Link
                                        href={href(`/blog/${p.slug}`)}
                                        className="inline-flex items-center gap-2 text-secondary font-contrax text-xs tracking-widest hover:gap-4 transition-all"
                                    >
                                        {b.read} <BiRightArrowAlt size={14} />
                                    </Link>
                                </div>
                            </m.article>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link href={href("/blog")} className="inline-flex items-center gap-2 text-gray-400 font-body hover:text-secondary transition-colors text-sm">
                            {b.viewAll} <BiRightArrowAlt size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="px-6 py-24 lg:px-16">
                <div className="container mx-auto max-w-4xl">
                    <m.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: EASE }}
                    >
                        <GlowCard>
                            <div className="px-8 py-16 text-center md:px-16 md:py-20">
                                <h2 className="mb-6 font-contrax text-3xl uppercase leading-tight text-white md:text-5xl">
                                    {b.ctaA}<span className="text-secondary">{b.ctaB}</span>{b.ctaC}
                                </h2>
                                <p className="mb-10 font-body text-lg text-gray-300">
                                    {b.ctaText}
                                </p>
                                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                    <PrimaryCta href={href("/contact")} className="md:px-10 md:py-5 md:text-lg">
                                        {b.ctaButton}
                                    </PrimaryCta>
                                    <a
                                        href={BUSINESS.phoneHref}
                                        className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 font-contrax text-white transition-all duration-300 hover:border-secondary hover:text-secondary md:px-10 md:py-5 md:text-lg"
                                    >
                                        {BUSINESS.phone}
                                    </a>
                                </div>
                            </div>
                        </GlowCard>
                    </m.div>
                </div>
            </section>
        </div>
    );
}
