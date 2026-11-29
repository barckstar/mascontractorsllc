"use client";
// Home section for the three specialties (room additions, tile, finish carpentry).
// A triangular prism, one real photo per face, turns 120° to the selected specialty.
// Pure CSS 3D (transform + transition, no WebGL, no Framer Motion) so it costs no
// main-thread time; it advances on its own until the visitor picks a tab.
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BiRightArrowAlt } from "react-icons/bi";
import { FaCheckCircle } from "react-icons/fa";
import { useI18n, fill } from "@/i18n/I18nProvider";
import { Eyebrow, PrimaryCta } from "./ui";

// Portrait photos for the faces (the dictionary's `image` is landscape for some).
const FACE_IMG = {
    commercial_cabinetry: "/gallery/CustomRoomAdditions1.png",
    tile: "/gallery/Tile.png",
    finish_trim_carpentry: "/gallery/FinishCarpentryGalery1.png",
};

const AUTO_MS = 5200;

export default function SpecialtiesPrism({ index = "03" }) {
    const { t, href } = useI18n();
    const h = t.home;
    const specs = t.site.specialties;
    const [active, setActive] = useState(0);
    const [auto, setAuto] = useState(true);
    // Cumulative angle so the prism always turns the short way and never spins back 240°.
    const [turn, setTurn] = useState(0);

    const go = (next, byUser) => {
        const n = specs.length;
        const target = ((next % n) + n) % n;
        let delta = target - active;
        if (delta > n / 2) delta -= n;
        if (delta < -n / 2) delta += n;
        setTurn((v) => v + delta);
        setActive(target);
        if (byUser) setAuto(false);
    };

    useEffect(() => {
        if (!auto) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const id = setTimeout(() => go(active + 1, false), AUTO_MS);
        return () => clearTimeout(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [auto, active]);

    const spec = specs[active];
    const step = 360 / specs.length;

    return (
        <section className="relative overflow-hidden py-24 md:py-32" aria-labelledby="specialties-title">
            {/* Blueprint grid + glow, same language as the service guides */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#9fe300_1px,transparent_1px),linear-gradient(90deg,#9fe300_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-[#9fe300]/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-6 md:px-16">
                <div className="mb-14 max-w-3xl">
                    <Eyebrow index={index}>{h.specialEyebrow}</Eyebrow>
                    {/* Fluid size: "CRAFTSMANSHIP"/"ESPECIALIZADO" is ~12.5× the font size wide in Conthrax */}
                    <h2
                        id="specialties-title"
                        className="font-contrax uppercase text-white text-[min(1.875rem,calc((100vw_-_48px)/12.5))] md:text-[min(3.75rem,calc((100vw_-_128px)/12.5))]"
                    >
                        {h.specialA}<span className="text-[#9fe300]">{h.specialB}</span>
                    </h2>
                    <p className="mt-5 font-body text-lg text-gray-400">{h.specialText}</p>
                </div>

                <div className="grid items-center gap-14 lg:grid-cols-2">
                    {/* The prism */}
                    <div aria-hidden="true" className="relative mx-auto h-[380px] w-full max-w-[460px] md:h-[480px]">
                        <div className="absolute bottom-6 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[50%] bg-[#9fe300]/25 blur-2xl" />
                        <div className="absolute inset-0 flex items-center justify-center [perspective:1300px]">
                            <div className="prism-sway [transform-style:preserve-3d]">
                                <div
                                    className="relative h-[300px] w-[210px] [transform-style:preserve-3d] transition-transform duration-[1100ms] [transition-timing-function:cubic-bezier(.22,1,.36,1)] md:h-[380px] md:w-[266px]"
                                    style={{ transform: `rotateY(${-turn * step}deg)` }}
                                >
                                    {specs.map((sp, i) => (
                                        <div
                                            key={sp.slug}
                                            className="prism-face absolute inset-0 overflow-hidden rounded-[22px] border border-[#9fe300]/30 bg-[#161616] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] [backface-visibility:hidden]"
                                            style={{ transform: `rotateY(${i * step}deg) translateZ(var(--prism-z))` }}
                                        >
                                            <Image
                                                src={FACE_IMG[sp.slug] ?? sp.image}
                                                alt=""
                                                fill
                                                sizes="(max-width: 768px) 210px, 266px"
                                                className="object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/30 to-transparent" />
                                            <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 font-contrax text-[11px] text-[#9fe300] backdrop-blur">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <span className="absolute inset-x-4 bottom-4 font-contrax text-sm uppercase leading-tight text-white md:text-base">
                                                {sp.title}
                                            </span>
                                            {/* Glass sheen that slides across each face */}
                                            <span className="prism-sheen absolute inset-0" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Selected specialty */}
                    <div>
                        <div role="tablist" aria-label={h.specialEyebrow} className="mb-8 flex flex-wrap gap-3">
                            {specs.map((sp, i) => (
                                <button
                                    key={sp.slug}
                                    role="tab"
                                    id={`specialty-tab-${i}`}
                                    aria-selected={i === active}
                                    aria-controls="specialty-panel"
                                    onClick={() => go(i, true)}
                                    className={`relative overflow-hidden rounded-full border px-4 py-2 font-contrax text-[11px] uppercase tracking-widest transition-colors md:text-xs ${
                                        i === active
                                            ? "border-[#9fe300] bg-[#9fe300] text-[#1e1e1e]"
                                            : "border-white/15 text-gray-300 hover:border-[#9fe300]/60 hover:text-[#9fe300]"
                                    }`}
                                >
                                    {String(i + 1).padStart(2, "0")} · {sp.title}
                                    {/* Progress of the automatic turn */}
                                    {auto && i === active && (
                                        <span key={turn} aria-hidden="true" className="prism-progress absolute bottom-0 left-0 h-[3px] bg-[#1e1e1e]/40" />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div id="specialty-panel" role="tabpanel" aria-labelledby={`specialty-tab-${active}`} key={spec.slug} className="specialty-fade">
                            <h3 className="font-contrax text-2xl uppercase text-white md:text-4xl">{spec.title}</h3>
                            <p className="mt-4 font-body text-lg leading-relaxed text-gray-400">{spec.description}</p>
                            {spec.list.length > 0 && (
                                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {spec.list.slice(0, 6).map((item) => (
                                        <li key={item.item} className="flex items-start gap-3 font-body text-gray-300">
                                            <FaCheckCircle className="mt-1 flex-shrink-0 text-[#9fe300]" aria-hidden="true" />
                                            {item.item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div className="mt-9 flex flex-wrap items-center gap-5">
                                <PrimaryCta href={href("/contact")}>{h.getQuote}</PrimaryCta>
                                {spec.servicePage && (
                                    <Link
                                        href={href(`/services/${spec.servicePage}`)}
                                        className="group inline-flex items-center gap-2 font-contrax text-sm uppercase tracking-widest text-[#9fe300] transition-all hover:gap-4"
                                    >
                                        {fill(h.specialLink, { name: spec.title })}
                                        <BiRightArrowAlt size={18} aria-hidden="true" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
