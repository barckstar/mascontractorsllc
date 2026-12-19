import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/content/business";
import { localePath } from "@/i18n/config";

// Chesterfield County landing page. A server component on purpose: it is all
// text, links and three photos, so it ships no JavaScript of its own and the
// whole answer is in the HTML that search engines and AI assistants read.
//
// Only verified facts: permits from chesterfield.gov (re-read 2026-12-18), the
// DPOR license and BBB accreditation. Project case studies wait for Raúl's
// confirmed Chesterfield jobs (docs/preguntas-raul.md): the gallery's place
// names are SEO labels, so photos here say what was built, never where.
export default function ChesterfieldContent({ lang, t, services }) {
    const href = (path) => localePath(lang, path);
    const withLicense = (s) => s.replace("{license}", BUSINESS.license.number);
    const ctaClass =
        "cta-glow inline-block bg-secondary text-primary font-contrax py-4 px-10 rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(159,227,0,0.3)]";

    return (
        <div className="bg-primary min-h-screen overflow-hidden">
            {/* Hero */}
            <section className="relative pt-44 pb-20 z-10">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(159,227,0,0.10),transparent_60%)]" />
                <div className="container relative mx-auto px-6 lg:px-16">
                    <nav aria-label="Breadcrumb" className="mb-8 text-center font-body text-sm text-gray-500">
                        <Link href={href("/")} className="hover:text-secondary">{t.breadcrumbHome}</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-300">{t.breadcrumb}</span>
                    </nav>
                    <div className="hero-rise mx-auto max-w-4xl text-center">
                        <span className="mb-6 block font-contrax text-xs uppercase tracking-[0.3em] text-secondary">{t.eyebrow}</span>
                        <h1 className="mb-8 font-contrax text-[min(2.25rem,calc((100vw_-_40px)/11.5))] uppercase leading-tight tracking-wider text-white md:text-6xl">
                            {t.h1}
                        </h1>
                        <p className="mx-auto mb-10 max-w-3xl font-body text-lg leading-relaxed text-gray-300 md:text-xl">{t.lead}</p>
                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <Link href={href("/contact#email")} className={ctaClass}>{t.ctaEstimate}</Link>
                            <a href={BUSINESS.phoneHref} className="inline-block rounded-full border border-white/20 px-10 py-4 font-contrax text-white transition-colors hover:border-secondary hover:text-secondary">
                                {t.ctaCall} {BUSINESS.phone}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why us: verified facts only */}
            <section className="bg-[#151515] py-20">
                <div className="container mx-auto px-6 lg:px-16">
                    <h2 className="mb-12 text-center font-contrax text-3xl uppercase text-white md:text-4xl">{t.factsTitle}</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {t.facts.map((f) => (
                            <div key={f.title} className="rounded-2xl border border-white/10 bg-[#1e1e1e] p-7">
                                <h3 className="mb-3 font-contrax text-lg uppercase text-secondary">{f.title}</h3>
                                <p className="font-body leading-relaxed text-white/85">{withLicense(f.text)}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-8 text-center font-body">
                        <a href={BUSINESS.license.lookupUrl} target="_blank" rel="noopener noreferrer" className="text-secondary underline underline-offset-4 hover:text-white">
                            {t.verifyLicense}
                        </a>
                    </p>
                </div>
            </section>

            {/* Services */}
            <section className="py-20">
                <div className="container mx-auto px-6 lg:px-16">
                    <h2 className="mb-4 text-center font-contrax text-3xl uppercase text-white md:text-4xl">{t.servicesTitle}</h2>
                    <p className="mx-auto mb-12 max-w-2xl text-center font-body text-gray-400">{t.servicesText}</p>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((s) => (
                            <li key={s.slug}>
                                <Link
                                    href={href(`/services/${s.slug}`)}
                                    className="flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#1e1e1e] px-6 py-5 font-body text-white transition-colors hover:border-secondary hover:text-secondary"
                                >
                                    <span>{s.title}</span>
                                    <span aria-hidden="true" className="text-secondary">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Permits */}
            <section className="bg-[#151515] py-20">
                <div className="container mx-auto max-w-5xl px-6 lg:px-16">
                    <h2 className="mb-6 font-contrax text-3xl uppercase text-white md:text-4xl">{t.permitsTitle}</h2>
                    <p className="mb-8 font-body text-lg leading-relaxed text-white/90">{t.permitsLead}</p>
                    <div className="overflow-x-auto rounded-2xl border border-white/10">
                        <table className="w-full text-left font-body">
                            <thead className="bg-[#1e1e1e] text-sm uppercase tracking-wide text-gray-400">
                                <tr>
                                    <th scope="col" className="px-5 py-4">{t.permitsHead.work}</th>
                                    <th scope="col" className="px-5 py-4 text-center">{t.permitsHead.permit}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {t.permitRows.map((r) => (
                                    <tr key={r.work} className="border-t border-white/5">
                                        <td className="px-5 py-4 text-white/90">{r.work}</td>
                                        <td className={`px-5 py-4 text-center font-bold ${r.permit ? "text-secondary" : "text-gray-400"}`}>
                                            {r.permit ? t.yes : t.no}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <ul className="mt-8 list-disc space-y-3 pl-5 font-body text-white/85">
                        {t.permitsNotes.map((n) => <li key={n}>{n}</li>)}
                    </ul>
                    <p className="mt-6 font-body text-sm text-gray-500">
                        {t.permitsSource}{" "}
                        <a href={t.sources.permits} target="_blank" rel="noopener noreferrer" className="underline hover:text-secondary">chesterfield.gov/4030</a>
                        {" · "}
                        <a href={t.sources.residential} target="_blank" rel="noopener noreferrer" className="underline hover:text-secondary">chesterfield.gov/4361</a>
                    </p>

                    <h3 className="mb-5 mt-14 font-contrax text-xl uppercase text-white">{t.guidesTitle}</h3>
                    <ul className="grid gap-4 md:grid-cols-3">
                        {t.guides.map((g) => (
                            <li key={g.slug}>
                                <Link href={href(`/blog/${g.slug}`)} className="block h-full rounded-2xl border border-white/10 bg-[#1e1e1e] p-6 transition-colors hover:border-secondary">
                                    <span className="mb-3 block font-body text-white">{g.title}</span>
                                    <span className="font-body text-sm text-secondary">{t.readGuide} →</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Photos */}
            <section className="py-20">
                <div className="container mx-auto px-6 lg:px-16">
                    <h2 className="mb-10 text-center font-contrax text-3xl uppercase text-white md:text-4xl">{t.photosTitle}</h2>
                    <div className="grid gap-6 md:grid-cols-3">
                        {t.photos.map((p) => (
                            <div key={p.src} className="relative h-72 overflow-hidden rounded-2xl border border-white/10">
                                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 33vw" quality={60} className="object-cover" />
                            </div>
                        ))}
                    </div>
                    <p className="mt-8 text-center font-body">
                        <Link href={href("/gallery")} className="text-secondary underline underline-offset-4 hover:text-white">{t.seeGallery}</Link>
                    </p>
                </div>
            </section>

            {/* FAQ: always visible, so the answers are in the HTML as plain text */}
            <section className="bg-[#151515] py-20">
                <div className="container mx-auto max-w-4xl px-6 lg:px-16">
                    <h2 className="mb-10 text-center font-contrax text-3xl uppercase text-white md:text-4xl">{t.faqTitle}</h2>
                    <div className="space-y-8">
                        {t.faq.map((f) => (
                            <div key={f.q}>
                                <h3 className="mb-3 font-contrax text-lg uppercase text-secondary">{f.q}</h3>
                                <p className="font-body leading-relaxed text-white/90">{withLicense(f.a)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center">
                <div className="container mx-auto max-w-3xl px-6">
                    <h2 className="mb-6 font-contrax text-3xl uppercase text-white md:text-5xl">{t.ctaTitle}</h2>
                    <p className="mb-10 font-body text-lg text-gray-300">{t.ctaText}</p>
                    <Link href={href("/contact#email")} className={ctaClass}>{t.ctaEstimate}</Link>
                </div>
            </section>
        </div>
    );
}
