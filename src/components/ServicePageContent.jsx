"use client";
import { BUSINESS } from "@/content/business";
import React, { useState } from "react";
import CtaGlow from "@/components/CtaGlow";
import { m, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaPlus, FaMinus, FaPhoneAlt, FaClock, FaDollarSign, FaExclamationTriangle, FaLightbulb, FaShieldAlt } from "react-icons/fa";
import BeforeAfter from "@/components/BeforeAfter";
import { BiRightArrowAlt } from "react-icons/bi";
import { useI18n } from "@/i18n/I18nProvider";
import { EASE, PrimaryCta, GlowCard } from "./ui";
import CountUp from "./CountUp";
import { formatDate } from "./BlogContent";

export default function ServicePageContent({ service, services: relatedServices, posts = [] }) {
    const [activeIndex, setActiveIndex] = useState(null);
    const { t, href, lang } = useI18n();
    const s = t.serviceDetail;

    return (
        <div className="bg-primary min-h-screen overflow-hidden">

            {/* ── Hero — the service's own real photo, faint behind the copy ── */}
            <section className="relative pt-44 pb-24 z-10 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src={service.img} alt={service.imgAlt} fill sizes="100vw" quality={50} priority className="object-cover opacity-[0.12]" />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/95 to-primary" />
                </div>
                <div className="container relative mx-auto px-6 lg:px-16">
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-center"
                    >
                        <Link
                            href={href("/services")}
                            className="inline-flex items-center gap-2 text-secondary font-contrax text-xs tracking-widest mb-8 hover:gap-4 transition-all"
                        >
                            <span className="rotate-180 inline-block"><BiRightArrowAlt size={16} /></span>
                            {s.allServices}
                        </Link>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-contrax text-white mb-6 uppercase tracking-wider leading-tight">
                            {service.title.includes(", VA")
                                ? <>{service.title.split(", VA")[0]}, <span className="text-secondary">VA</span></>
                                : service.title
                            }
                        </h1>
                        <p className="text-lg md:text-xl text-gray-400 font-body max-w-2xl mx-auto leading-relaxed mb-10">
                            {service.heroText}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href={href("/contact")}>
                                <m.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="cta-glow bg-secondary text-primary font-contrax py-4 px-10 rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(159,227,0,0.3)]"
                                >
                                    <CtaGlow />
                                    {s.heroButton}
                                </m.button>
                            </Link>
                            <a href={BUSINESS.phoneHref}>
                                <m.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-3 border border-secondary/50 text-secondary font-contrax py-4 px-10 rounded-full hover:border-secondary transition-all duration-300"
                                >
                                    <FaPhoneAlt size={14} />
                                    {BUSINESS.phone}
                                </m.button>
                            </a>
                        </div>
                    </m.div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-secondary/5 blur-[120px] rounded-full -z-10" />
            </section>

            {/* ── Image + Description + Benefits ─────────────────── */}
            <section className="bg-[#191919] py-24">
                <div className="container mx-auto px-6 lg:px-16">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <m.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="w-full lg:w-1/2"
                        >
                            <div className="relative h-[320px] md:h-[480px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5">
                                <Image
                                    src={service.img}
                                    alt={service.imgAlt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                    />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            </div>
                        </m.div>

                        <m.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="w-full lg:w-1/2"
                        >
                            <span className="text-secondary font-contrax tracking-[0.3em] uppercase text-xs mb-4 block">
                                {s.whyEyebrow}
                            </span>
                            <h2 className="text-2xl md:text-4xl font-contrax text-white mb-6 uppercase leading-tight">
                                {s.whyTitle}
                            </h2>
                            <p className="text-gray-400 font-body text-lg mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <p className="text-gray-400 font-body text-lg mb-10 leading-relaxed">
                                {service.description2}
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {service.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" size={14} />
                                        <span className="text-gray-300 font-body text-sm leading-snug">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </m.div>
                    </div>
                </div>
            </section>

            {/* ── Our Process ────────────────────────────────────── */}
            {service.process && (
                <section className="py-24">
                    <div className="container mx-auto px-6 lg:px-16">
                        <m.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <span className="text-secondary font-contrax tracking-[0.3em] uppercase text-xs mb-4 block">
                                {s.processEyebrow}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-contrax text-white uppercase tracking-wide">
                                {s.processA}<span className="text-secondary">{s.processB}</span>
                            </h2>
                        </m.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {service.process.map((item, i) => (
                                <m.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="relative bg-[#252525] rounded-2xl p-8 border border-white/5 hover:border-secondary/30 transition-colors duration-300"
                                >
                                    <span className="text-6xl font-contrax text-secondary/15 mb-4 block leading-none">
                                        {item.step}
                                    </span>
                                    <h3 className="text-white font-contrax uppercase text-sm tracking-wider mb-3">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-400 font-body text-sm leading-relaxed">
                                        {item.desc}
                                    </p>
                                    {i < service.process.length - 1 && (
                                        <div className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-secondary/25" />
                                    )}
                                </m.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── Trust Bar ──────────────────────────────────────── */}
            <section className="bg-[#0f0f0f] py-16">
                <div className="container mx-auto px-6 lg:px-16">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: s.statYears, value: "11+" },
                            { label: s.statProjects, value: "500+" },
                            { label: s.statSatisfaction, value: "100%" },
                            { label: s.statEstimate, value: s.statEstimateValue },
                        ].map((stat, i) => (
                            <m.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <p className="text-4xl md:text-5xl font-contrax text-secondary mb-2 tabular-nums"><CountUp value={stat.value} /></p>
                                <p className="text-gray-400 font-body text-sm uppercase tracking-wider">{stat.label}</p>
                            </m.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Cost & Timeline Guide ───────────────────────────── */}
            {service.costGuide && (
                <section className="bg-[#191919] py-24">
                    <div className="container mx-auto px-6 lg:px-16">
                        <m.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <span className="text-secondary font-contrax tracking-[0.3em] uppercase text-xs mb-4 block">
                                {s.costEyebrow}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-contrax text-white uppercase tracking-wide">
                                {s.costA}<span className="text-secondary">{s.costB}</span>{s.costC}
                            </h2>
                        </m.div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                            {/* Numbers */}
                            <m.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="space-y-5"
                            >
                                <div className="bg-[#252525] rounded-2xl p-8 border border-white/5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                                            <FaDollarSign className="text-secondary" size={14} />
                                        </div>
                                        <span className="text-gray-400 font-contrax text-xs tracking-widest uppercase">
                                            {s.estimateLabel}
                                        </span>
                                    </div>
                                    <p className="text-3xl md:text-4xl font-contrax text-white mb-2">
                                        {s.estimateValue}
                                    </p>
                                    <p className="text-gray-500 font-body text-sm">
                                        {s.estimateText}
                                    </p>
                                </div>
                                <div className="bg-[#252525] rounded-2xl p-8 border border-white/5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                                            <FaClock className="text-secondary" size={13} />
                                        </div>
                                        <span className="text-gray-400 font-contrax text-xs tracking-widest uppercase">
                                            {s.typicalTimeline}
                                        </span>
                                    </div>
                                    <p className="text-3xl md:text-4xl font-contrax text-white mb-2">
                                        {service.costGuide.timeline}
                                    </p>
                                    <p className="text-gray-500 font-body text-sm">
                                        {s.permitNote}
                                    </p>
                                </div>
                            </m.div>

                            {/* Factors */}
                            <m.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="text-white font-contrax uppercase tracking-wider mb-6 text-base">
                                    {s.factorsTitle}
                                </h3>
                                <ul className="space-y-4 mb-8">
                                    {service.costGuide.factors.map((factor, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" size={13} />
                                            <span className="text-gray-300 font-body text-sm leading-snug">
                                                {factor}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="border-t border-white/5 pt-6">
                                    <p className="text-gray-500 font-body text-sm leading-relaxed mb-6">
                                        {s.rangesNote}
                                    </p>
                                    <Link href={href("/contact")}>
                                        <m.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="cta-glow bg-secondary text-primary font-contrax py-3 px-8 rounded-full hover:bg-white transition-all duration-300 text-sm"
                                        >
                                            <CtaGlow />
                                            {s.costButton}
                                        </m.button>
                                    </Link>
                                </div>
                            </m.div>
                        </div>
                    </div>
                </section>
            )}

            {/* ── Before you hire: sourced local guide ────────────── */}
            {service.guide && (
                <section className="py-24" aria-labelledby="service-guide">
                    <div className="container mx-auto max-w-5xl px-6 lg:px-16">
                        <div className="mb-12 text-center">
                            <span className="text-secondary font-contrax tracking-[0.3em] uppercase text-xs mb-4 block">
                                {s.guideEyebrow}
                            </span>
                            <h2 id="service-guide" className="text-2xl md:text-4xl font-contrax text-white uppercase tracking-wide">
                                {service.guide.title}
                            </h2>
                            <p className="mt-6 text-gray-400 font-body text-lg leading-relaxed max-w-3xl mx-auto">
                                {service.guide.intro}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {service.guide.items.map((item) => (
                                <div key={item.title} className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5">
                                    <h3 className="text-white font-contrax text-sm uppercase tracking-wider mb-3">{item.title}</h3>
                                    <p className="text-gray-400 font-body text-sm leading-relaxed">{item.text}</p>
                                </div>
                            ))}
                        </div>
                        {service.guide.references?.length > 0 && (
                            <aside className="mt-12 pt-8 border-t border-white/10" aria-labelledby="service-references">
                                <h3 id="service-references" className="text-base font-contrax text-white uppercase tracking-wide mb-4">
                                    {s.references}
                                </h3>
                                <ol className="list-decimal pl-6 space-y-2 text-sm text-gray-400 font-body leading-relaxed">
                                    {service.guide.references.map((ref) => (
                                        <li key={ref.url}>
                                            <a href={ref.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-secondary break-words">
                                                {ref.name}
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                                <div className="mt-4 space-y-1 text-sm text-gray-500 font-body leading-relaxed">
                                    {service.guide.reviewed && <p>{s.verifiedOn} {formatDate(service.guide.reviewed, lang)}</p>}
                                    <p>{s.legalNote}</p>
                                </div>
                            </aside>
                        )}
                    </div>
                </section>
            )}

            {/* ── Expert Insights ─────────────────────────────────── */}
            {(service.challenges?.length > 0 || service.proTips?.length > 0) && (
                <section className="bg-[#0f0f0f] py-24">
                    <div className="container mx-auto px-6 lg:px-16">
                        <m.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <span className="text-secondary font-contrax tracking-[0.3em] uppercase text-xs mb-4 block">
                                {s.insightsEyebrow}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-contrax text-white uppercase tracking-wide">
                                {s.insightsA}<span className="text-secondary">{s.insightsB}</span>
                            </h2>
                        </m.div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                            {/* Challenges */}
                            {service.challenges?.length > 0 && (
                                <m.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                                            <FaExclamationTriangle className="text-orange-400" size={13} />
                                        </div>
                                        <h3 className="text-white font-contrax uppercase tracking-wider text-xs">{s.challenges}</h3>
                                    </div>
                                    <div className="space-y-4">
                                        {service.challenges.map((c, i) => (
                                            <div key={i} className="bg-[#1a1a1a] rounded-2xl p-6 border border-orange-500/10">
                                                <p className="text-orange-400 font-contrax text-xs tracking-wider uppercase mb-2">{c.title}</p>
                                                <p className="text-gray-400 font-body text-sm leading-relaxed">{c.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </m.div>
                            )}

                            {/* Pro Tips */}
                            {service.proTips?.length > 0 && (
                                <m.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                            <FaLightbulb className="text-secondary" size={13} />
                                        </div>
                                        <h3 className="text-white font-contrax uppercase tracking-wider text-xs">{s.proTips}</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {service.proTips.map((tip, i) => (
                                            <div key={i} className="flex items-start gap-4 bg-[#1a1a1a] rounded-2xl p-5 border border-secondary/10">
                                                <span className="text-secondary font-contrax text-xs mt-0.5 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                                                <p className="text-gray-300 font-body text-sm leading-relaxed">{tip}</p>
                                            </div>
                                        ))}
                                    </div>
                                </m.div>
                            )}
                        </div>

                        {/* Safety Gear */}
                        {service.safetyGear?.length > 0 && (
                            <m.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/5"
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                        <FaShieldAlt className="text-secondary" size={13} />
                                    </div>
                                    <h3 className="text-white font-contrax uppercase tracking-wider text-xs">{s.safety}</h3>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {service.safetyGear.map((item, i) => (
                                        <span key={i} className="bg-[#252525] text-gray-300 font-body text-sm px-4 py-2 rounded-full border border-white/5">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </m.div>
                        )}
                    </div>
                </section>
            )}

            {/* ── Before & After ─────────────────────────────────── */}
            {service.beforeAfter?.length > 0 && (
                <section className="py-24">
                    <div className="container mx-auto px-6 lg:px-16">
                        <m.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-14"
                        >
                            <span className="text-secondary font-contrax tracking-[0.3em] uppercase text-xs mb-4 block">
                                {s.baEyebrow}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-contrax text-white mb-4 uppercase tracking-wide">
                                {s.baA}<span className="text-secondary">{s.baB}</span>
                            </h2>
                            <p className="text-gray-400 font-body text-lg max-w-xl mx-auto">
                                {s.baText}
                            </p>
                        </m.div>
                        <div className="space-y-12">
                            {service.beforeAfter.map((item, i) => (
                                <m.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <BeforeAfter
                                        before={item.before}
                                        after={item.after}
                                        label={item.label}
                                    />
                                </m.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── FAQ ────────────────────────────────────────────── */}
            <section className="py-24">
                <div className="container mx-auto px-6 lg:px-16 max-w-5xl">
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <span className="text-secondary font-contrax tracking-[0.3em] uppercase text-xs mb-4 block">
                            {s.faqEyebrow}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-contrax text-white mb-4 uppercase tracking-wide">
                            {s.faqA}<span className="text-secondary">{s.faqB}</span>
                        </h2>
                        <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
                    </m.div>

                    <div className="space-y-4">
                        {service.faq.map((item, index) => (
                            <m.div
                                key={index}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.07 }}
                                className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                                    activeIndex === index
                                        ? "border-secondary/50 bg-[#252525]"
                                        : "border-white/10 bg-[#1e1e1e]"
                                }`}
                            >
                                <button
                                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                    className="w-full flex items-center justify-between p-6 md:p-7 text-left focus:outline-none"
                                    aria-expanded={activeIndex === index}
                                >
                                    <h3 className={`text-base md:text-lg font-contrax uppercase pr-4 transition-colors ${
                                        activeIndex === index ? "text-white" : "text-gray-300"
                                    }`}>
                                        {item.question}
                                    </h3>
                                    <div className={`p-3 rounded-full flex-shrink-0 transition-all ${
                                        activeIndex === index
                                            ? "bg-secondary text-primary"
                                            : "bg-white/5 text-secondary"
                                    }`}>
                                        {activeIndex === index ? <FaMinus size={11} /> : <FaPlus size={11} />}
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {activeIndex === index && (
                                        <m.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className="px-6 md:px-7 pb-7">
                                                <p className="text-gray-400 font-body text-base leading-relaxed border-t border-white/5 pt-5">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        </m.div>
                                    )}
                                </AnimatePresence>
                            </m.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Planning guides from the blog ──────────────────── */}
            {posts.length > 0 && (
                <section className="px-6 py-24 lg:px-16">
                    <div className="container mx-auto">
                        <h2 className="mb-12 text-center text-2xl font-contrax uppercase text-white md:text-4xl">
                            {s.guidesA}<span className="text-secondary">{s.guidesB}</span>
                        </h2>
                        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {posts.map((post) => (
                                <li key={post.slug}>
                                    <Link
                                        href={href(`/blog/${post.slug}`)}
                                        className="group flex h-full flex-col rounded-2xl border border-white/5 bg-[#252525] p-6 transition-colors duration-300 hover:border-secondary/50"
                                    >
                                        <h3 className="mb-3 font-body text-lg font-semibold leading-snug text-white transition-colors group-hover:text-secondary">
                                            {post.title}
                                        </h3>
                                        <p className="mb-5 line-clamp-3 font-body text-sm leading-relaxed text-gray-400">{post.excerpt}</p>
                                        <span className="mt-auto inline-flex items-center gap-2 font-contrax text-xs tracking-widest text-secondary transition-all group-hover:gap-4">
                                            {s.readGuide} <BiRightArrowAlt size={16} />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* ── Related Services ───────────────────────────────── */}
            <section className="bg-[#191919] py-24">
                <div className="container mx-auto px-6 lg:px-16">
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-2xl md:text-4xl font-contrax text-white uppercase">
                            {s.otherA}<span className="text-secondary">{s.otherB}</span>
                        </h2>
                    </m.div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {relatedServices.map((rel, i) => (
                            <m.div
                                key={rel.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-[#252525] rounded-2xl overflow-hidden border border-white/5 hover:border-secondary/50 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(159,227,0,0.1)] transition-all duration-500"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={rel.img}
                                        alt={rel.imgAlt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover transition-all duration-700 group-hover:brightness-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#252525] via-[#252525]/20 to-transparent" />
                                    <h3 className="absolute bottom-4 left-6 text-lg font-contrax text-white uppercase group-hover:text-secondary transition-colors">
                                        {rel.shortTitle}
                                    </h3>
                                </div>
                                <div className="p-6">
                                    <Link
                                        href={href(`/services/${rel.slug}`)}
                                        className="inline-flex items-center gap-2 text-secondary font-contrax text-xs tracking-widest hover:gap-4 transition-all"
                                    >
                                        {s.learnMore} <BiRightArrowAlt size={16} />
                                    </Link>
                                </div>
                            </m.div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Link href={href("/services")} className="inline-flex items-center gap-2 text-gray-400 font-body hover:text-secondary transition-colors text-sm">
                            {s.viewAll} <BiRightArrowAlt size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Final CTA ──────────────────────────────────────── */}
            <section className="px-6 py-24 lg:px-16">
                <div className="container mx-auto">
                    <m.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: EASE }}
                    >
                        <GlowCard>
                            <div className="relative overflow-hidden">
                                <div className="absolute inset-0">
                                    <Image src={service.img} alt={service.imgAlt} fill sizes="100vw" quality={50} className="object-cover opacity-20" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#252525]/95 to-[#1a1a1a]/95" />
                                </div>
                                <div className="relative z-10 mx-auto max-w-3xl px-8 py-16 text-center md:px-16 md:py-20">
                                    <h2 className="mb-6 font-contrax text-3xl uppercase leading-tight text-white md:text-5xl">
                                        {s.ctaA}<span className="text-secondary">{s.ctaB}</span>{s.ctaC}
                                    </h2>
                                    <p className="mx-auto mb-10 max-w-xl font-body text-lg text-gray-300">
                                        {s.ctaText}
                                    </p>
                                    <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                        <PrimaryCta href={href("/contact")} className="md:px-10 md:py-5 md:text-lg">
                                            {s.ctaButton}
                                        </PrimaryCta>
                                        <a
                                            href={BUSINESS.phoneHref}
                                            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 font-contrax text-white transition-all duration-300 hover:border-secondary hover:text-secondary md:px-10 md:py-5 md:text-lg"
                                        >
                                            <FaPhoneAlt size={16} />
                                            {BUSINESS.phone}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </GlowCard>
                    </m.div>
                </div>
            </section>
        </div>
    );
}
