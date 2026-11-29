"use client";
// "Before you hire" reading blocks for a service page. The guide is split into
// chapters that sit between the sales sections, and each chapter closes with
// an invitation to ask for an estimate. The middle chapter carries LayerStack:
// the roof (or wall) taken apart in 3D as you scroll, so the reader sees what
// "a roof is a system" means. Pure CSS 3D + Framer Motion, no WebGL.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { BUSINESS } from "@/content/business";
import { useI18n } from "@/i18n/I18nProvider";
import { PrimaryCta } from "./ui";
import { formatDate } from "./BlogContent";

// Surface of each slab, drawn with gradients so nothing has to be downloaded.
const SURFACE = {
    shingle:
        "repeating-linear-gradient(0deg, #25282d 0 3px, transparent 3px 22px), repeating-linear-gradient(90deg, rgba(0,0,0,.35) 0 2px, transparent 2px 38px), linear-gradient(135deg, #4b5057, #33363b)",
    lap: "repeating-linear-gradient(0deg, #eef0ec 0 20px, #b9beb7 20px 23px)",
    wrap: "repeating-linear-gradient(90deg, rgba(159,227,0,.28) 0 2px, transparent 2px 26px), repeating-linear-gradient(0deg, rgba(0,0,0,.06) 0 1px, transparent 1px 9px), #dfe3e7",
    membrane: "linear-gradient(135deg, #2a2d31 0%, #121316 45%, #2a2d31 100%)",
    flash: "linear-gradient(90deg, #8d969e, #e6eaed 45%, #a1aab1 70%, #e6eaed)",
    osb: "repeating-linear-gradient(32deg, rgba(110,70,25,.35) 0 7px, transparent 7px 15px), repeating-linear-gradient(-28deg, rgba(150,105,45,.3) 0 5px, transparent 5px 19px), #c99b5c",
    studs: "repeating-linear-gradient(90deg, #a87a43 0 16px, transparent 16px 62px)",
    tile: "repeating-linear-gradient(0deg, #8fa3ad 0 3px, transparent 3px 40px), repeating-linear-gradient(90deg, #8fa3ad 0 3px, transparent 3px 40px), linear-gradient(135deg, #e9eef0, #cfd8dc)",
    thinset: "repeating-linear-gradient(45deg, rgba(0,0,0,.08) 0 2px, transparent 2px 9px), #b9b3a8",
    board: "repeating-linear-gradient(0deg, rgba(0,0,0,.07) 0 1px, transparent 1px 7px), linear-gradient(135deg, #9aa09a, #7f857f)",
    stone: "radial-gradient(circle at 30% 40%, rgba(255,255,255,.18) 0 18%, transparent 19%), repeating-radial-gradient(circle at 70% 30%, rgba(60,60,60,.12) 0 2px, transparent 2px 11px), repeating-linear-gradient(120deg, rgba(255,255,255,.07) 0 3px, transparent 3px 23px), linear-gradient(135deg, #e6e2dc, #b8b2a8)",
    cabinet: "repeating-linear-gradient(90deg, rgba(40,25,10,.45) 0 3px, transparent 3px 70px), repeating-linear-gradient(0deg, rgba(0,0,0,.05) 0 1px, transparent 1px 9px), linear-gradient(135deg, #f1ede6, #d6cfc3)",
    block: "repeating-linear-gradient(0deg, #8d8a84 0 2px, transparent 2px 22px), repeating-linear-gradient(90deg, #8d8a84 0 2px, transparent 2px 44px), linear-gradient(135deg, #b9b5ad, #a7a299)",
    decking: "repeating-linear-gradient(90deg, #8a6a4a 0 22px, #5a4330 22px 25px), linear-gradient(180deg, rgba(255,255,255,.06), rgba(0,0,0,.12))",
    concrete: "radial-gradient(circle at 20% 30%, rgba(0,0,0,.12) 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, rgba(255,255,255,.10) 0 2px, transparent 3px), radial-gradient(circle at 45% 80%, rgba(0,0,0,.10) 0 1.5px, transparent 2.5px), linear-gradient(180deg, #b8b6b0, #9d9b95)",
    glass: "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0.25) 55%, rgba(255,255,255,0) 70%), linear-gradient(90deg, #f2f2f2 0 6%, transparent 6% 47%, #f2f2f2 47% 53%, transparent 53% 94%, #f2f2f2 94% 100%), linear-gradient(0deg, #f2f2f2 0 6%, transparent 6% 47%, #f2f2f2 47% 53%, transparent 53% 94%, #f2f2f2 94% 100%), linear-gradient(160deg, #9cc7e0 0%, #6fa3c4 60%, #4f86ab 100%)",
    door: "linear-gradient(90deg, transparent 0 12%, rgba(0,0,0,0.18) 12% 13%, transparent 13% 87%, rgba(0,0,0,0.18) 87% 88%, transparent 88%), linear-gradient(0deg, transparent 0 10%, rgba(0,0,0,0.18) 10% 11%, transparent 11% 48%, rgba(0,0,0,0.18) 48% 49%, transparent 49% 89%, rgba(0,0,0,0.18) 89% 90%, transparent 90%), repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 3px, rgba(0,0,0,0.05) 3px 7px), linear-gradient(180deg, #8a5a33 0%, #6e4526 100%)",
};

function Slab({ layer, index, count, spread, gap }) {
    // Top layer sits highest; the stack opens from 10px gaps to 70px gaps.
    const level = count - 1 - index;
    const z = useTransform(spread, (v) => level * (8 + v * gap));
    const transform = useTransform(z, (v) => `translateZ(${v}px)`);
    return (
        <m.div
            style={{ transform, background: SURFACE[layer.kind] ?? SURFACE.osb }}
            className={`absolute inset-0 rounded-[18px] ${layer.kind === "studs" ? "border-2 border-[#a87a43]/70" : ""} shadow-[0_0_0_1px_rgba(159,227,0,0.35),0_30px_60px_-20px_rgba(0,0,0,0.8)]`}
        >
            <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#1e1e1e]/85 font-contrax text-[11px] text-[#9fe300]">
                {String(index + 1).padStart(2, "0")}
            </span>
        </m.div>
    );
}

export function LayerStack({ layers, hint }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
    const scrolled = useTransform(scrollYProgress, [0.2, 1], [0, 1], { clamp: true });
    const still = useTransform(scrollYProgress, () => 1);
    const spread = reduce ? still : scrolled;
    // Narrow screens get a shorter opening so the top slab stays clear of the heading.
    const [gap, setGap] = useState(40);
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)");
        const set = () => setGap(mq.matches ? 60 : 34);
        set();
        mq.addEventListener("change", set);
        return () => mq.removeEventListener("change", set);
    }, []);

    return (
        <div ref={ref} className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="relative mx-auto mt-6 h-[300px] w-full max-w-[420px] md:mt-0 md:h-[440px]" aria-hidden="true">
                <div className="absolute inset-0 rounded-full bg-[#9fe300]/10 blur-[80px]" />
                <div className="absolute inset-0 flex items-center justify-center pt-12 [perspective:1400px] md:pt-0">
                    <div className="relative h-[160px] w-[160px] [transform:rotateX(58deg)_rotateZ(-42deg)] [transform-style:preserve-3d] md:h-[240px] md:w-[240px]">
                        {layers.map((layer, i) => (
                            <Slab key={layer.name} layer={layer} index={i} count={layers.length} spread={spread} gap={gap} />
                        ))}
                    </div>
                </div>
            </div>
            <div>
                <ol className="space-y-4">
                    {layers.map((layer, i) => (
                        <m.li
                            key={layer.name}
                            initial={{ opacity: 0, x: 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 backdrop-blur"
                        >
                            <span className="font-contrax text-sm text-[#9fe300]">{String(i + 1).padStart(2, "0")}</span>
                            <span>
                                <span className="block font-contrax text-sm uppercase tracking-wider text-white">{layer.name}</span>
                                <span className="mt-1 block font-body text-sm text-gray-400">{layer.note}</span>
                            </span>
                        </m.li>
                    ))}
                </ol>
                <p className="mt-4 font-body text-xs uppercase tracking-[0.25em] text-gray-500">{hint}</p>
            </div>
        </div>
    );
}

function FloatingPhoto({ src, alt }) {
    return (
        <div className="relative mx-auto mt-10 w-full max-w-md [perspective:1200px]">
            <div className="guide-float [transform-style:preserve-3d]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#9fe300]/25 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] [transform:rotateY(-10deg)_rotateX(5deg)]">
                    <Image src={src} alt={alt} fill sizes="(max-width: 768px) 90vw, 420px" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#1e1e1e]/40 via-transparent to-[#9fe300]/10" />
                </div>
            </div>
            <div className="mx-auto mt-6 h-4 w-3/4 rounded-full bg-black/60 blur-xl" />
        </div>
    );
}

export function GuideChapter({ guide, index, serviceName }) {
    const { t, href, lang } = useI18n();
    const s = t.serviceDetail;
    const chapter = guide.chapters[index];
    const total = guide.chapters.length;
    const flip = index % 2 === 1;
    const isLast = index === total - 1;
    const headingId = `guide-chapter-${index + 1}`;

    return (
        <section aria-labelledby={headingId} className="relative overflow-hidden py-24">
            {/* Faint blueprint grid + lime glow: gives the reading blocks their own look */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#9fe300_1px,transparent_1px),linear-gradient(90deg,#9fe300_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />
            <div aria-hidden="true" className={`pointer-events-none absolute top-10 h-72 w-72 rounded-full bg-[#9fe300]/10 blur-[110px] ${flip ? "right-0" : "left-0"}`} />

            <div className="container relative mx-auto px-6 lg:px-16">
                <div className={`grid grid-cols-1 gap-12 lg:grid-cols-12 ${flip ? "lg:[direction:rtl]" : ""}`}>
                    {/* Chapter header */}
                    <div className="lg:col-span-5 [direction:ltr]">
                        <div className="lg:sticky lg:top-32">
                            <p aria-hidden="true" className="font-contrax text-7xl leading-none text-transparent md:text-8xl [-webkit-text-stroke:1px_rgba(159,227,0,0.55)]">
                                {String(index + 1).padStart(2, "0")}
                            </p>
                            <p className="mt-4 font-contrax text-xs uppercase tracking-[0.3em] text-[#9fe300]">
                                {s.guideEyebrow} · {s.chapterLabel} {index + 1}/{total}
                            </p>
                            <h2 id={headingId} className="mt-3 font-contrax text-2xl uppercase tracking-wide text-white md:text-3xl">
                                {index === 0 ? guide.title : chapter.title}
                            </h2>
                            {index === 0 && (
                                <p className="mt-5 font-body text-base leading-relaxed text-gray-400 md:text-lg">{guide.intro}</p>
                            )}
                            {chapter.img && <FloatingPhoto src={chapter.img} alt={chapter.imgAlt} />}
                        </div>
                    </div>

                    {/* Reading */}
                    <div className="lg:col-span-7 [direction:ltr]">
                        {index === 1 && guide.layers?.length > 0 && (
                            <div className="mb-10">
                                <LayerStack layers={guide.layers} hint={s.layersHint} />
                            </div>
                        )}
                        <div className="space-y-5">
                            {chapter.items.map((item, i) => (
                                <m.article
                                    key={item.title}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-60px" }}
                                    transition={{ delay: i * 0.06 }}
                                    className="group relative rounded-3xl border border-white/5 bg-[#161616]/80 p-7 backdrop-blur transition-colors duration-300 hover:border-[#9fe300]/30"
                                >
                                    <span aria-hidden="true" className="absolute left-0 top-8 h-10 w-1 rounded-r-full bg-[#9fe300] opacity-60 transition-opacity group-hover:opacity-100" />
                                    <h3 className="font-contrax text-sm uppercase tracking-wider text-white md:text-base">{item.title}</h3>
                                    <p className="mt-3 font-body text-[15px] leading-relaxed text-gray-400">{item.text}</p>
                                </m.article>
                            ))}
                        </div>

                        {/* Invitation to hire between readings */}
                        <div className="mt-10 flex flex-col items-start gap-5 rounded-3xl border border-[#9fe300]/20 bg-gradient-to-r from-[#9fe300]/10 to-transparent p-7 md:flex-row md:items-center md:justify-between">
                            <p className="font-body text-base text-white md:max-w-sm">
                                {s.guideCtaText.replace("{service}", serviceName)}
                            </p>
                            <div className="flex flex-wrap items-center gap-4">
                                <PrimaryCta href={href("/contact")} className="!px-6 !py-3 !text-xs md:!text-sm">
                                    {s.guideCtaButton}
                                </PrimaryCta>
                                <a href={BUSINESS.phoneHref} className="font-body text-sm text-gray-300 underline-offset-4 hover:text-[#9fe300] hover:underline">
                                    {BUSINESS.phone}
                                </a>
                            </div>
                        </div>

                        {isLast && guide.references?.length > 0 && (
                            <aside className="mt-12 border-t border-white/10 pt-8" aria-labelledby="service-references">
                                <h3 id="service-references" className="mb-4 font-contrax text-base uppercase tracking-wide text-white">
                                    {s.references}
                                </h3>
                                <ol className="list-decimal space-y-2 pl-6 font-body text-sm leading-relaxed text-gray-400">
                                    {guide.references.map((ref) => (
                                        <li key={ref.url}>
                                            <a href={ref.url} target="_blank" rel="noopener noreferrer" className="break-words underline underline-offset-2 hover:text-[#9fe300]">
                                                {ref.name}
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                                <div className="mt-4 space-y-1 font-body text-sm leading-relaxed text-gray-500">
                                    {guide.reviewed && <p>{s.verifiedOn} {formatDate(guide.reviewed, lang)}</p>}
                                    <p>{s.legalNote}</p>
                                </div>
                            </aside>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
