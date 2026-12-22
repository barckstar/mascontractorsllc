import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { localePath } from "@/i18n/config";
import { Blueprint, HouseScene, PhotoStrip, TiltPhotos, SpecNum } from "./fx";

// Chesterfield County landing page. A server component on purpose: it is all
// text, links and three photos, so it ships no JavaScript of its own and the
// whole answer is in the HTML that search engines and AI assistants read.
//
// Only verified facts: permits from chesterfield.gov (re-read 2026-12-18), the
// DPOR license and BBB accreditation. Project case studies wait for Raúl's
// confirmed Chesterfield jobs (docs/preguntas-raul.md): the gallery's place
// names are SEO labels, so photos here say what was built, never where.
export default function ChesterfieldContent({ lang, t, services, strip, area }) {
    const href = (path) => localePath(lang, path);
    const withLicense = (s) => s.replace("{license}", BUSINESS.license.number);
    const ctaClass =
        "cta-glow inline-block text-center bg-secondary text-primary font-contrax py-4 px-10 rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(159,227,0,0.3)]";

    return (
        <div className="bg-primary min-h-screen overflow-hidden">
            {/* Hero: copy + 3D map tile with the office pin */}
            <section className="relative z-10 pt-40 pb-16 md:pt-44">
                <Blueprint />
                <div aria-hidden="true" className="absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#9fe300]/10 blur-[120px]" />
                <div className="container relative mx-auto grid items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-16">
                    <div className="hero-rise">
                        <nav aria-label="Breadcrumb" className="mb-6 font-body text-sm text-gray-500">
                            <Link href={href("/")} className="hover:text-secondary">{t.breadcrumbHome}</Link>
                            <span className="mx-2">/</span>
                            <span className="text-gray-300">{t.breadcrumb}</span>
                        </nav>
                        <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-2 font-contrax text-[11px] uppercase tracking-[0.25em] text-secondary">
                            <span className="h-2 w-2 rounded-full bg-secondary" />
                            {t.eyebrow}
                        </span>
                        <h1 className="mb-7 font-contrax text-[min(2.25rem,calc((100vw_-_40px)/11.5))] uppercase leading-[1.05] tracking-wide text-white md:text-6xl">
                            {t.h1}
                        </h1>
                        <p className="mb-10 max-w-2xl font-body text-lg leading-relaxed text-gray-300">{t.lead}</p>
                        <div className="flex flex-col flex-wrap gap-4 sm:flex-row">
                            <Link href={href("/contact#email")} className={ctaClass}>{t.ctaEstimate}</Link>
                            <a href={BUSINESS.phoneHref} className="inline-block whitespace-nowrap rounded-full border border-white/20 px-8 py-4 text-center font-contrax text-white transition-colors hover:border-secondary hover:text-secondary">
                                {t.ctaCall} {BUSINESS.phone}
                            </a>
                        </div>
                    </div>
                    <div className="relative -my-10 scale-[0.85] sm:my-0 sm:scale-90 xl:scale-100">
                        <HouseScene steps={t.buildSteps} pauseLabel={t.pauseAnimation} />
                    </div>
                </div>
            </section>

            <PhotoStrip strip={strip} galleryHref={href("/gallery")} />

            {/* Why us: verified facts only */}
            <section className="bg-[#151515] py-20">
                <div className="container mx-auto px-6 lg:px-16">
                    <h2 className="fx-rise mb-12 text-center font-contrax text-3xl uppercase text-white md:text-5xl">{t.factsTitle}</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {t.facts.map((f, i) => (
                            <div key={f.title} className="fx-rise group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1c1c1c] to-[#141414] p-7 transition-colors hover:border-secondary/60">
                                <SpecNum className="pointer-events-none absolute -right-1 -top-3 text-7xl opacity-50 transition-opacity group-hover:opacity-100">{`0${i + 1}`}</SpecNum>
                                <h3 className="relative mb-3 font-contrax text-lg uppercase text-secondary">{f.title}</h3>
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
                    <h2 className="fx-rise mb-4 text-center font-contrax text-3xl uppercase text-white md:text-5xl">{t.servicesTitle}</h2>
                    <p className="mx-auto mb-12 max-w-2xl text-center font-body text-gray-400">{t.servicesText}</p>
                    {/* One card per service: what we do in this area and the county permit
                        rule for it, so "deck builder Midlothian" finds a direct answer. */}
                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((s, i) => (
                            <li key={s.slug} className="fx-rise">
                                <Link
                                    href={href(`/services/${s.slug}`)}
                                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#1e1e1e] p-6 transition-colors hover:border-secondary"
                                >
                                    <span aria-hidden="true" className="mb-3 font-contrax text-xs tracking-[0.2em] text-secondary/70">{`MAS-${String(i + 1).padStart(2, "0")}`}</span>
                                    <h3 className="mb-3 font-contrax text-lg uppercase text-white transition-colors group-hover:text-secondary">
                                        {s.shortTitle} {area.inArea} {t.areaName}
                                    </h3>
                                    <p className="mb-5 flex-1 font-body text-sm leading-relaxed text-white/75">{area.notes[s.slug]}</p>
                                    <span className="font-body text-sm text-secondary">{area.cta} →</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-center font-body text-sm text-gray-500">{area.permitNote}</p>
                </div>
            </section>

            {/* Permits */}
            <section className="bg-[#151515] py-20">
                <div className="container mx-auto max-w-5xl px-6 lg:px-16">
                    <h2 className="fx-rise mb-6 font-contrax text-3xl uppercase text-white md:text-4xl">{t.permitsTitle}</h2>
                    <p className="mb-8 font-body text-lg leading-relaxed text-white/90">{t.permitsLead}</p>
                    <div className="fx-rise overflow-x-auto rounded-2xl border border-white/10">
                        <table className="w-full text-left font-body">
                            <thead className="bg-[#1e1e1e] text-sm uppercase tracking-wide text-gray-400">
                                <tr>
                                    <th scope="col" className="px-5 py-4">{t.permitsHead.work}</th>
                                    <th scope="col" className="px-5 py-4 text-center">{t.permitsHead.permit}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {t.permitRows.map((r) => (
                                    <tr key={r.work} className="border-t border-white/5 transition-colors hover:bg-white/[0.03]">
                                        <td className="px-5 py-4 text-white/90">{r.work}</td>
                                        <td className="px-5 py-4 text-center">
                                            <span className={`inline-block min-w-14 rounded-full px-3 py-1 font-contrax text-xs uppercase tracking-wider ${r.permit ? "bg-secondary text-primary" : "border border-white/20 text-gray-400"}`}>
                                                {r.permit ? t.yes : t.no}
                                            </span>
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
            <section className="relative bg-[#121212] py-24">
                <Blueprint className="opacity-50" />
                <div className="container relative mx-auto px-6 lg:px-16">
                    <h2 className="fx-rise mb-14 text-center font-contrax text-3xl uppercase text-white md:text-5xl">{t.photosTitle}</h2>
                    <TiltPhotos photos={t.photos} />
                    <p className="mt-12 text-center font-body">
                        <Link href={href("/gallery")} className="text-secondary underline underline-offset-4 hover:text-white">{t.seeGallery}</Link>
                    </p>
                </div>
            </section>

            {/* FAQ: always visible, so the answers are in the HTML as plain text */}
            <section className="bg-[#151515] py-20">
                <div className="container mx-auto max-w-4xl px-6 lg:px-16">
                    <h2 className="fx-rise mb-12 text-center font-contrax text-3xl uppercase text-white md:text-5xl">{t.faqTitle}</h2>
                    <div className="space-y-6">
                        {t.faq.map((f, i) => (
                            <div key={f.q} className="fx-rise grid gap-4 rounded-2xl border border-white/10 bg-[#181818] p-7 md:grid-cols-[auto_1fr]">
                                <SpecNum className="text-4xl">{`0${i + 1}`}</SpecNum>
                                <div>
                                    <h3 className="mb-3 font-contrax text-lg uppercase text-secondary">{f.q}</h3>
                                    <p className="font-body leading-relaxed text-white/90">{withLicense(f.a)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative overflow-hidden py-28 text-center">
                <Blueprint />
                <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9fe300]/10 blur-[110px]" />
                <div className="container relative mx-auto max-w-3xl px-6">
                    <h2 className="mb-6 font-contrax text-3xl uppercase text-white md:text-5xl">{t.ctaTitle}</h2>
                    <p className="mb-10 font-body text-lg text-gray-300">{t.ctaText}</p>
                    <Link href={href("/contact#email")} className={ctaClass}>{t.ctaEstimate}</Link>
                </div>
            </section>
        </div>
    );
}
