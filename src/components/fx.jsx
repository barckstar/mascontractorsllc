import Image from "next/image";
import Link from "next/link";

// Premium "personality" kit shared by landing pages. Server components only:
// pure HTML + the fx-* CSS in globals.css (no client JS, no WebGL). Decorative
// scenes are aria-hidden; the page's real content never depends on them.

// Blueprint grid laid behind a section.
export function Blueprint({ className = "" }) {
    return <div aria-hidden="true" className={`fx-blueprint pointer-events-none absolute inset-0 ${className}`} />;
}

// Commercial building that assembles in five stages and comes apart in
// reverse, in a loop (CSS in globals.css, "Commercial building" block).
// Geometry is in px on a 280x280 ground; z goes up.
function box({ x, y, z, w, d, h, dz, step, st, cls, top = true }) {
    const stage = st || `fx-s${step}`;
    const at = (zz) => `translateZ(${zz}px)`;
    const face = (key, style, axis, to, from) => (
        <div key={key} className={`fx-face ${axis} ${cls} ${stage}`} style={{ ...style, "--to": to, "--from": from }} />
    );
    const faces = [
        face("f", { left: x, top: y + d, width: w, height: h }, "fx-face-x", `${at(z)} rotateX(90deg)`, `${at(z + dz)} rotateX(90deg)`),
        face("b", { left: x, top: y, width: w, height: h }, "fx-face-x", `${at(z)} rotateX(90deg)`, `${at(z + dz)} rotateX(90deg)`),
        face("l", { left: x, top: y, width: h, height: d }, "fx-face-y", `${at(z)} rotateY(-90deg)`, `${at(z + dz)} rotateY(-90deg)`),
        face("r", { left: x + w, top: y, width: h, height: d }, "fx-face-y", `${at(z)} rotateY(-90deg)`, `${at(z + dz)} rotateY(-90deg)`),
    ];
    if (top) faces.push(face("t", { left: x, top: y, width: w, height: d }, "", at(z + h), at(z + h + dz)));
    return faces;
}

// Tilt-up walls: each one starts lying flat and swings up into place.
function wall(key, style, axis, z, children) {
    const rot = axis === "fx-face-x" ? "rotateX" : "rotateY";
    const up = axis === "fx-face-x" ? "90deg" : "-90deg";
    return (
        <div key={key} className={`fx-face ${axis} fx-wall fx-s3`} style={{ ...style, "--to": `translateZ(${z}px) ${rot}(${up})`, "--from": `translateZ(${z}px) ${rot}(0deg)` }}>
            {children}
        </div>
    );
}

// Windows and doors appear on the walls in stage 5. On a front/back wall the
// "top" offset is the height above the slab; on a side wall "left" is.
const glass = (key, style, vertical) => (
    <span key={key} className={`fx-win ${vertical ? "fx-win-v" : ""} fx-s5`} style={{ ...style, "--to": "none", "--from": "none" }} />
);

export function BuildScene({ steps, pauseLabel }) {
    const W = { x: 60, y: 70, w: 160, d: 140, z: 12, h: 96 };
    const frontBack = (door) => [
        glass("g1", { left: 10, top: 8, width: 140, height: 34 }),
        glass("g2", { left: 10, top: 56, width: 140, height: 24 }),
        door && <span key="door" className="fx-door fx-s5" style={{ left: 64, top: 0, width: 32, height: 40, "--to": "none", "--from": "none" }} />,
    ];
    const side = [glass("s1", { left: 12, top: 12, width: 30, height: 116 }, true), glass("s2", { left: 56, top: 12, width: 24, height: 116 }, true)];
    return (
        <SceneFrame steps={steps} stageClass="fx-s" pauseLabel={pauseLabel} id="fx-build-pause">
            {/* 1 ground */}
            <div className="fx-face fx-ground fx-s1" style={{ inset: 0, "--to": "translateZ(0px)", "--from": "translateZ(0px) scale(0.8)" }} />
            {/* 2 foundation slab rises out of the ground */}
            {box({ x: 52, y: 62, w: 176, d: 156, z: 0, h: 12, dz: -40, step: 2, cls: "fx-slab" })}
            {/* 3 walls tilt up */}
            {wall("wf", { left: W.x, top: W.y + W.d, width: W.w, height: W.h }, "fx-face-x", W.z, frontBack(true))}
            {wall("wb", { left: W.x, top: W.y, width: W.w, height: W.h }, "fx-face-x", W.z, frontBack(false))}
            {wall("wl", { left: W.x, top: W.y, width: W.h, height: W.d }, "fx-face-y", W.z, side)}
            {wall("wr", { left: W.x + W.w, top: W.y, width: W.h, height: W.d }, "fx-face-y", W.z, side)}
            {/* 4 roof slab and a rooftop unit drop in */}
            {box({ x: 54, y: 64, w: 172, d: 152, z: W.z + W.h, h: 6, dz: 90, step: 4, cls: "fx-roof" })}
            {box({ x: 150, y: 96, w: 40, d: 30, z: W.z + W.h + 6, h: 14, dz: 140, step: 4, cls: "fx-unit" })}
        </SceneFrame>
    );
}

// Scene shell shared by BuildScene and HouseScene: the 3D stage, a legend whose
// dots light up stage by stage, and the pause checkbox (only one scene per page).
function SceneFrame({ steps, stageClass, pauseLabel, id, children }) {
    return (
        <div className="fx-build flex flex-col items-center">
            <div aria-hidden="true" className="fx-iso flex items-center justify-center" style={{ height: 400 }}>
                <div className="fx-iso-stage">{children}</div>
            </div>
            <ol aria-hidden="true" className="mt-1 flex max-w-md flex-wrap justify-center gap-x-5 gap-y-2 font-contrax text-[11px] uppercase tracking-[0.2em] text-white/70">
                {steps.map((label, i) => (
                    <li key={label} className="flex items-center gap-2">
                        <span className={`fx-dot ${stageClass}${i + 1}`} style={{ "--to": "none", "--from": "none" }} />
                        {label}
                    </li>
                ))}
            </ol>
            <input type="checkbox" id={id} className="fx-pause sr-only" />
            <label htmlFor={id} className="fx-pause-ctl mt-4 cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-body text-xs text-white/70 transition-colors hover:border-secondary hover:text-secondary">
                <span aria-hidden="true" className="fx-icon-pause">❚❚</span>
                <span aria-hidden="true" className="fx-icon-play">▶</span>
                {pauseLabel}
            </label>
        </div>
    );
}

// House that builds itself room by room, open like a dollhouse: the two back
// walls are full height, the two walls facing the viewer stay low so every
// room shows. Plan (x right, y toward the viewer): kitchen back-left,
// bedroom back-right, living room front-left, bathroom front-right.
export function HouseScene({ steps, pauseLabel }) {
    const Z = 8; // top of the slab
    const H = 72; // full wall height
    const piece = (o) => box({ z: Z, dz: 70, ...o });
    const floor = (key, x, y, w, d, cls, st) => (
        <div key={key} className={`fx-face ${cls} ${st}`} style={{ left: x, top: y, width: w, height: d, "--to": `translateZ(${Z + 0.5}px)`, "--from": `translateZ(${Z + 0.5}px)` }} />
    );
    return (
        <SceneFrame steps={steps} stageClass="fx-hs" pauseLabel={pauseLabel} id="fx-house-pause">
            {/* 1 foundation */}
            <div className="fx-face fx-ground fx-hs1" style={{ inset: 0, "--to": "translateZ(0px)", "--from": "translateZ(0px) scale(0.8)" }} />
            {box({ x: 36, y: 46, w: 208, d: 188, z: 0, h: Z, dz: -30, st: "fx-hs1", cls: "fx-slab" })}

            {/* 2 walls: back and right full height, front and left low, partitions half height */}
            {piece({ x: 40, y: 50, w: 200, d: 4, h: H, st: "fx-hs2", cls: "fx-hwall" })}
            {piece({ x: 236, y: 54, w: 4, d: 176, h: H, st: "fx-hs2", cls: "fx-hwall" })}
            {piece({ x: 40, y: 54, w: 4, d: 176, h: 14, st: "fx-hs2", cls: "fx-hwall" })}
            {piece({ x: 44, y: 226, w: 192, d: 4, h: 14, st: "fx-hs2", cls: "fx-hwall" })}
            {piece({ x: 44, y: 138, w: 70, d: 4, h: 36, st: "fx-hs2", cls: "fx-hpart" })}
            {piece({ x: 166, y: 138, w: 70, d: 4, h: 36, st: "fx-hs2", cls: "fx-hpart" })}
            {piece({ x: 138, y: 54, w: 4, d: 84, h: 36, st: "fx-hs2", cls: "fx-hpart" })}
            {piece({ x: 150, y: 142, w: 4, d: 84, h: 36, st: "fx-hs2", cls: "fx-hpart" })}

            {/* 3 kitchen: tile floor, counter, fridge, island */}
            {floor("fk", 44, 54, 94, 84, "fx-fl-tile", "fx-hs3")}
            {piece({ x: 46, y: 56, w: 70, d: 12, h: 18, st: "fx-hs3", cls: "fx-furn" })}
            {piece({ x: 118, y: 56, w: 18, d: 16, h: 40, st: "fx-hs3", cls: "fx-furn" })}
            {piece({ x: 66, y: 96, w: 40, d: 18, h: 16, st: "fx-hs3", cls: "fx-soft" })}

            {/* 4 bedroom: wood floor, bed with pillow, nightstand, wardrobe */}
            {floor("fb", 142, 54, 94, 84, "fx-fl-wood", "fx-hs4")}
            {piece({ x: 172, y: 58, w: 54, d: 44, h: 10, st: "fx-hs4", cls: "fx-furn" })}
            {piece({ x: 174, y: 60, w: 50, d: 40, h: 4, z: Z + 10, st: "fx-hs4", cls: "fx-soft" })}
            {piece({ x: 176, y: 61, w: 42, d: 9, h: 5, z: Z + 14, st: "fx-hs4", cls: "fx-soft" })}
            {piece({ x: 160, y: 58, w: 10, d: 10, h: 12, st: "fx-hs4", cls: "fx-furn" })}
            {piece({ x: 146, y: 106, w: 14, d: 28, h: 42, st: "fx-hs4", cls: "fx-furn" })}

            {/* 5 bathroom: small tiles, tub, vanity, toilet */}
            {floor("ft", 154, 142, 82, 84, "fx-fl-bath", "fx-hs5")}
            {piece({ x: 200, y: 186, w: 34, d: 38, h: 14, st: "fx-hs5", cls: "fx-soft" })}
            {piece({ x: 206, y: 145, w: 28, d: 12, h: 18, st: "fx-hs5", cls: "fx-furn" })}
            {piece({ x: 160, y: 146, w: 12, d: 10, h: 10, st: "fx-hs5", cls: "fx-furn" })}
            {piece({ x: 160, y: 144, w: 12, d: 4, h: 18, st: "fx-hs5", cls: "fx-furn" })}

            {/* 6 living room: wood floor, rug, sofa, coffee table, armchair */}
            {floor("fl", 44, 142, 106, 84, "fx-fl-wood", "fx-hs6")}
            {floor("fr", 56, 158, 80, 60, "fx-rug", "fx-hs6")}
            {piece({ x: 58, y: 198, w: 70, d: 18, h: 10, st: "fx-hs6", cls: "fx-soft" })}
            {piece({ x: 58, y: 214, w: 70, d: 8, h: 22, st: "fx-hs6", cls: "fx-soft" })}
            {piece({ x: 76, y: 170, w: 34, d: 16, h: 8, st: "fx-hs6", cls: "fx-furn" })}
            {piece({ x: 124, y: 160, w: 18, d: 18, h: 12, st: "fx-hs6", cls: "fx-soft" })}
        </SceneFrame>
    );
}

// Two rows of job photos that slide in opposite directions as the page
// scrolls (scroll-driven CSS; a still, edge-faded row where unsupported or
// with reduced motion). No autoplay, so it needs no pause control.
export function PhotoStrip({ strip, galleryHref }) {
    return (
        <section className="relative overflow-hidden border-y border-white/10 bg-[#121212] py-12">
            <div className="container mx-auto mb-8 flex flex-wrap items-end justify-between gap-4 px-6 lg:px-16">
                <h2 className="font-contrax text-2xl uppercase text-white md:text-3xl">{strip.title}</h2>
                <Link href={galleryHref} className="font-body text-sm text-secondary underline underline-offset-4 hover:text-white">{strip.seeAll} →</Link>
            </div>
            <div className="fx-strip space-y-5">
                {strip.rows.map((row, r) => (
                    <ul key={r} className={`fx-strip-track ${r % 2 ? "fx-strip-rev" : ""}`}>
                        {row.map((p) => (
                            <li key={p.src} className="fx-strip-card group relative h-44 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/10 md:h-56 md:w-80">
                                <Image src={p.src} alt={p.alt} fill sizes="320px" quality={60} className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                                <span className="absolute bottom-3 left-4 right-4 font-contrax text-[11px] uppercase tracking-[0.2em] text-secondary">{p.caption}</span>
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    );
}

// Photos tilted toward the center in 3D; each straightens on hover.
const TILTS = [
    { "--ry": "16deg", "--ty": "18px" },
    { "--ry": "0deg", "--ty": "0px" },
    { "--ry": "-16deg", "--ty": "18px" },
];
export function TiltPhotos({ photos }) {
    return (
        <div className="fx-tilt-row grid gap-6 md:grid-cols-3">
            {photos.map((p, i) => (
                <figure key={p.src} className="fx-tilt relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.55)]" style={TILTS[i % 3]}>
                    <div className="relative h-80">
                        <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 33vw" quality={60} className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    </div>
                    {p.caption && (
                        <figcaption className="absolute bottom-0 left-0 right-0 p-5 font-contrax text-xs uppercase tracking-[0.25em] text-secondary">
                            {p.caption}
                        </figcaption>
                    )}
                </figure>
            ))}
        </div>
    );
}

// "01" style outlined spec number.
export function SpecNum({ children, className = "" }) {
    return <span aria-hidden="true" className={`fx-outline-num font-contrax ${className}`}>{children}</span>;
}
