import Reveal from "./Reveal";

// Every brand Kirstie has made content for. Logos live in /public/logos and
// are shown as one-colour silhouettes so the row looks consistent. A brand
// without a logo file yet falls back to its name in the display font.
// size overrides the default logo height, for very wide or very tall marks.
const brands: { name: string; logo?: string; size?: string }[] = [
  {
    name: "Shot Scope",
    logo: "/logos/shot-scope.png",
    size: "h-[14px] md:h-4 max-w-[180px]",
  },
  { name: "Puma Golf", logo: "/logos/cobra-puma-golf.png" },
  { name: "Soneven", logo: "/logos/soneven.png" },
  { name: "Benchmark Golf" },
  { name: "Trust Golf" },
  { name: "Gray + Haast" },
  { name: "Peter Dore" },
  { name: "Fairway Angel" },
  { name: "Take a Drop Apparel" },
  { name: "Alskar Golf" },
];

export default function BrandStrip() {
  return (
    <section
      aria-label="Brands I've created for"
      className="py-10 px-6 bg-white border-y border-warm-grey/50"
    >
      <Reveal className="max-w-5xl mx-auto flex flex-col items-center gap-5">
        <p className="overline">Brands I&apos;ve created for</p>
        <ul className="flex flex-wrap justify-center items-center gap-x-10 gap-y-3">
          {brands.map((b) =>
            b.logo ? (
              <li key={b.name} className="flex items-center h-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={b.logo}
                  alt={b.name}
                  className={`${b.size ?? "h-7 md:h-8 max-w-[140px]"} w-auto object-contain [filter:brightness(0)] opacity-75`}
                />
              </li>
            ) : (
              <li
                key={b.name}
                className="flex items-center h-10 font-display text-lg md:text-xl text-forest/85 whitespace-nowrap"
              >
                {b.name}
              </li>
            ),
          )}
        </ul>
      </Reveal>
    </section>
  );
}
