import Reveal from "./Reveal";

// Every brand Kirstie has made content for. Typeset names rather than logos
// so the row stays one consistent style.
const brands = [
  "Shot Scope",
  "Puma Golf",
  "Soneven",
  "Benchmark Golf",
  "Trust Golf",
  "Gray + Haast",
  "Peter Dore",
  "Fairway Angel",
  "Take a Drop Apparel",
  "Alskar Golf",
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
          {brands.map((b) => (
            <li
              key={b}
              className="font-display text-lg md:text-xl text-forest/85 whitespace-nowrap"
            >
              {b}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
