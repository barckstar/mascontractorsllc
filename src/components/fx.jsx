import Image from "next/image";

// Premium "personality" kit shared by landing pages. Server components only:
// pure HTML + the fx-* CSS in globals.css (no client JS, no WebGL). Decorative
// scenes are aria-hidden; the page's real content never depends on them.

// Blueprint grid laid behind a section.
export function Blueprint({ className = "" }) {
    return <div aria-hidden="true" className={`fx-blueprint pointer-events-none absolute inset-0 ${className}`} />;
}

// Isometric building: one plate per floor, bottom to top, joined by corner
// columns, with a flat legend underneath (labels stay readable, never clipped).
export function IsoBuilding({ floors, plate = 220, gap = 46 }) {
    const height = (floors.length - 1) * gap;
    return (
        <div aria-hidden="true" className="flex flex-col items-center">
            <div className="fx-iso flex items-center justify-center" style={{ height: plate + height + 40 }}>
                <div className="fx-iso-stage" style={{ "--plate": `${plate}px`, "--gap": `${gap}px` }}>
                    {floors.map((label, i) => (
                        <div key={label} className={`fx-floor ${i === floors.length - 1 ? "fx-floor-top" : ""}`} style={{ "--i": i }} />
                    ))}
                    {["0 0", "100% 0", "0 100%", "100% 100%"].map((pos) => {
                        const [x, y] = pos.split(" ");
                        return <span key={pos} className="fx-column" style={{ left: x, top: y, height }} />;
                    })}
                </div>
            </div>
            <ol className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-2 font-contrax text-[11px] uppercase tracking-[0.2em] text-white/70">
                {[...floors].reverse().map((label, i) => (
                    <li key={label} className="flex items-center gap-2">
                        <span className="text-secondary">{`0${floors.length - i}`}</span>
                        {label}
                    </li>
                ))}
            </ol>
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
