import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { localePath } from "@/i18n/config";
import { Blueprint, BuildScene, PhotoStrip, TiltPhotos, SpecNum } from "./fx";

// Commercial construction landing page (server component, no client JS).
// Facts only from verified sources: DPOR license lookup (Class A, CBC + RBC
// specialties, checked 2026-12-18) and Code of Virginia § 54.1-1100. The trade
// list is the one the site already publishes (footer "Commercial Services"),
// minus plumbing: MAS's license shows no plumbing specialty. Photos are
// placeholders from the library until Raúl sends confirmed commercial jobs.
export default function CommercialContent({ lang, t, strip }) {
    const href = (path) => localePath(lang, path);
    const withLicense = (s) => s.replace("{license}", BUSINESS.license.number);
    const cta =
        "cta-glow inline-block text-center bg-secondary text-primary font-contrax py-4 px-10 rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(159,227,0,0.3)]";

    return (
        <div className="bg-primary min-h-screen overflow-hidden">
            {/* Hero: copy + isometric building */}
            <section className="relative pt-40 pb-16 md:pt-44">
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
                        <h1 className="mb-7 font-contrax text-[min(2.4rem,calc((100vw_-_40px)/10.5))] uppercase leading-[1.05] tracking-wide text-white md:text-6xl xl:text-7xl">
                            {t.h1}
                        </h1>
                        <p className="mb-10 max-w-2xl font-body text-lg leading-relaxed text-gray-300">{t.lead}</p>
                        <div className="flex flex-col flex-wrap gap-4 sm:flex-row">
                            <Link href={href("/contact#email")} className={cta}>{t.ctaEstimate}</Link>
                            <a href={BUSINESS.phoneHref} className="inline-block whitespace-nowrap rounded-full border border-white/20 px-8 py-4 text-center font-contrax text-white transition-colors hover:border-secondary hover:text-secondary">
                                {t.ctaCall} {BUSINESS.phone}
                            </a>
                        </div>
                    </div>
                    <div className="relative -my-14 scale-[0.75] sm:my-0 sm:scale-90 xl:scale-100">
                        <BuildScene steps={t.buildSteps} pauseLabel={t.pauseAnimation} />
                    </div>
                </div>

                {/* Spec strip */}
                <div className="container relative mx-auto mt-14 px-6 lg:px-16">
                    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
                        {t.specs.map((s) => (
                            <div key={s.label} className="flex flex-col-reverse bg-[#161616] p-6 md:p-8">
                                <dt className="mt-2 font-body text-sm text-gray-400">{s.label}</dt>
                                <dd className="font-contrax text-2xl text-white md:text-3xl">{s.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-4 font-body text-xs text-gray-500">
                        {t.specsNote}{" "}
                        <a href={BUSINESS.license.lookupUrl} target="_blank" rel="noopener noreferrer" className="text-secondary underline underline-offset-4 hover:text-white">{t.verifyLicense}</a>
                    </p>
                </div>
            </section>

            <PhotoStrip strip={strip} galleryHref={href("/gallery")} />

            {/* What we build: spec-sheet cards */}
            <section className="relative py-24">
                <div className="container mx-auto px-6 lg:px-16">
                    <div className="fx-rise mb-14 max-w-2xl">
                        <h2 className="mb-4 font-contrax text-3xl uppercase text-white md:text-5xl">{t.buildTitle}</h2>
                        <p className="font-body text-lg text-gray-400">{t.buildText}</p>
                    </div>
                    <div className="grid gap-6 lg:grid-cols-3">
                        {t.groups.map((g, i) => (
                            <article key={g.code} className="fx-rise group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1c1c1c] to-[#141414] p-8 transition-colors hover:border-secondary/60">
                                <SpecNum className="pointer-events-none absolute -right-2 -top-4 text-8xl opacity-60 transition-opacity group-hover:opacity-100">{`0${i + 1}`}</SpecNum>
                                <span className="mb-6 inline-block rounded-md border border-secondary/40 px-2 py-1 font-contrax text-[11px] tracking-[0.2em] text-secondary">{g.code}</span>
                                <h3 className="mb-6 font-contrax text-xl uppercase text-white">{g.title}</h3>
                                <ul className="space-y-3 font-body text-white/85">
                                    {g.items.map((it) => (
                                        <li key={it} className="flex items-center gap-3 border-b border-white/5 pb-3">
                                            <span className="h-1.5 w-1.5 rotate-45 bg-secondary" />
                                            {it}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Photos in 3D */}
            <section className="relative bg-[#121212] py-24">
                <Blueprint className="opacity-50" />
                <div className="container relative mx-auto px-6 lg:px-16">
                    <h2 className="fx-rise mb-14 text-center font-contrax text-3xl uppercase text-white md:text-5xl">{t.photosTitle}</h2>
                    <TiltPhotos photos={t.photos} />
                </div>
            </section>

            {/* License classes (sourced) */}
            <section className="py-24">
                <div className="container mx-auto max-w-5xl px-6 lg:px-16">
                    <h2 className="fx-rise mb-6 font-contrax text-3xl uppercase text-white md:text-4xl">{t.licenseTitle}</h2>
                    <p className="mb-8 font-body text-lg leading-relaxed text-white/90">{t.licenseLead}</p>
                    <div className="fx-rise overflow-x-auto rounded-2xl border border-white/10">
                        <table className="w-full text-left font-body">
                            <thead className="bg-[#1e1e1e] text-sm uppercase tracking-wide text-gray-400">
                                <tr>
                                    <th scope="col" className="px-5 py-4">{t.licenseHead.cls}</th>
                                    <th scope="col" className="px-5 py-4">{t.licenseHead.single}</th>
                                    <th scope="col" className="px-5 py-4">{t.licenseHead.year}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {t.licenseRows.map((r, i) => (
                                    <tr key={r.cls} className={`border-t border-white/5 ${i === 0 ? "bg-secondary/10" : ""}`}>
                                        <th scope="row" className={`px-5 py-4 font-contrax ${i === 0 ? "text-secondary" : "text-white"}`}>{r.cls}</th>
                                        <td className="px-5 py-4 text-white/90">{r.single}</td>
                                        <td className="px-5 py-4 text-white/90">{r.year}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-6 font-body text-white/85">{t.licenseNote}</p>
                    <p className="mt-4 font-body text-sm text-gray-500">
                        {t.licenseSource}{" "}
                        <a href={t.sources.classes} target="_blank" rel="noopener noreferrer" className="underline hover:text-secondary">law.lis.virginia.gov</a>
                    </p>
                </div>
            </section>

            {/* Process timeline */}
            <section className="relative bg-[#151515] py-24">
                <div className="container mx-auto px-6 lg:px-16">
                    <h2 className="fx-rise mb-16 text-center font-contrax text-3xl uppercase text-white md:text-5xl">{t.processTitle}</h2>
                    <ol className="relative grid gap-10 md:grid-cols-4">
                        <span aria-hidden="true" className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-secondary/60 to-transparent md:block" />
                        {t.steps.map((s, i) => (
                            <li key={s.title} className="fx-rise relative text-center">
                                <span className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-secondary/50 bg-[#1a1a1a] font-contrax text-xl text-secondary shadow-[0_0_30px_rgba(159,227,0,0.15)]">
                                    {`0${i + 1}`}
                                </span>
                                <h3 className="mb-3 font-contrax text-lg uppercase text-white">{s.title}</h3>
                                <p className="font-body text-white/80">{s.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* FAQ, always visible */}
            <section className="py-24">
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
                    <Link href={href("/contact#email")} className={cta}>{t.ctaEstimate}</Link>
                </div>
            </section>
        </div>
    );
}
