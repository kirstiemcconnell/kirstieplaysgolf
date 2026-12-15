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
  {
    name: "Benchmark Golf",
    logo: "/logos/benchmark-golf.png",
    size: "h-5 md:h-6 max-w-[180px]",
  },
  {
    name: "Trust Golf",
    logo: "/logos/trust-golf.png",
    size: "h-9 md:h-10 max-w-[110px]",
  },
  {
    name: "Gray + Haast",
    logo: "/logos/gray-haast.png",
    size: "h-4 md:h-[18px] max-w-[160px]",
  },
  {
    name: "Peter Dore",
    logo: "/logos/peter-dore.png",
    size: "h-12 md:h-14 max-w-[80px]",
  },
  {
    name: "Fairway Angel",
    logo: "/logos/fairway-angel.png",
    size: "h-6 md:h-7 max-w-[170px]",
  },
  {
    name: "Take a Drop Apparel",
    logo: "/logos/take-a-drop.png",
    size: "h-12 md:h-14 max-w-[80px]",
  },
  {
    name: "Alskar Golf",
    logo: "/logos/alskar-golf.png",
    size: "h-4 md:h-5 max-w-[140px]",
  },
  {
    name: "X Control",
    logo: "/logos/x-control.png",
    size: "h-6 md:h-7 max-w-[120px]",
  },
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
              <li key={b.name} className="flex items-center h-14">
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
                className="flex items-center h-14 font-display text-lg md:text-xl text-forest/85 whitespace-nowrap"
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
