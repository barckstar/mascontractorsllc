import Image from "next/image";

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
function box({ x, y, z, w, d, h, dz, step, cls, top = true }) {
    const at = (zz) => `translateZ(${zz}px)`;
    const face = (key, style, axis, to, from) => (
        <div key={key} className={`fx-face ${axis} ${cls} fx-s${step}`} style={{ ...style, "--to": to, "--from": from }} />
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
        <div className="fx-build flex flex-col items-center">
            <div aria-hidden="true" className="fx-iso flex items-center justify-center" style={{ height: 400 }}>
                <div className="fx-iso-stage">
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
                </div>
            </div>
            <ol aria-hidden="true" className="mt-1 flex flex-wrap justify-center gap-x-5 gap-y-2 font-contrax text-[11px] uppercase tracking-[0.2em] text-white/70">
                {steps.map((label, i) => (
                    <li key={label} className="flex items-center gap-2">
                        <span className={`fx-dot fx-s${i + 1}`} style={{ "--to": "none", "--from": "none" }} />
                        {label}
                    </li>
                ))}
            </ol>
            <input type="checkbox" id="fx-build-pause" className="fx-pause sr-only" />
            <label htmlFor="fx-build-pause" className="fx-pause-ctl mt-4 cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-body text-xs text-white/70 transition-colors hover:border-secondary hover:text-secondary">
                <span aria-hidden="true" className="fx-icon-pause">❚❚</span>
                <span aria-hidden="true" className="fx-icon-play">▶</span>
                {pauseLabel}
            </label>
        </div>
    );
}

// Tilted 3D map tile with a pin and pulse rings.
export function MapPin3D({ tile = 280 }) {
    return (
        <div aria-hidden="true" className="fx-map relative flex items-center justify-center" style={{ height: tile + 120 }}>
            <div className="fx-map-tile" style={{ "--tile": `${tile}px` }}>
                <span className="fx-map-ring" />
                <span className="fx-map-ring" />
            </div>
            {/* Outside the tilted tile so it stands upright; the tile turns around
                its center, so the center of this box is the tile's center. */}
            <span className="fx-map-pin">
                <svg viewBox="0 0 64 86" fill="none">
                    <path d="M32 84C32 84 60 52 60 30C60 14.5 47.5 2 32 2C16.5 2 4 14.5 4 30C4 52 32 84 32 84Z" fill="#9fe300" />
                    <circle cx="32" cy="30" r="11" fill="#141414" />
                </svg>
            </span>
        </div>
    );
}

// Words strip that slides sideways with the scroll (static where unsupported).
export function Ticker({ items }) {
    const row = [...items, ...items];
    return (
        <div aria-hidden="true" className="fx-ticker border-y border-white/10 bg-[#121212] py-6">
            <div className="fx-ticker-track">
                {row.map((item, i) => (
                    <span key={i} className="flex items-center gap-12 font-contrax text-2xl uppercase tracking-widest text-white/80 md:text-4xl">
                        {item}
                        <span className="text-secondary">✦</span>
                    </span>
                ))}
            </div>
        </div>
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
