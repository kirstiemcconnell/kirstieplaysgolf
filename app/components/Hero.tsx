import { brands } from "../brands";
import { followersK, engagementRate } from "../followers";

/* Hero: cream background to match the rest of the site. Copy, headline
   stats and CTAs on the left; a large photo of Kirstie in an arch on the
   right, with a small phone that loops a scroll through her brand videos
   (public/hero/phone-reel.mp4, cut from the videos in /public/ugc;
   Shot Scope is left out on purpose). The
   logos of every brand she's worked with run along the bottom. */

const headlineStats = [
  { value: "1M", label: "views a month" },
  { value: followersK, label: "followers" },
  { value: `${engagementRate.toFixed(1)}%`, label: "engagement rate" },
];

function Logo({ b }: { b: (typeof brands)[number] }) {
  return b.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={b.logo}
      alt={b.name}
      className={`${b.size ?? "h-7 md:h-8 max-w-[140px]"} w-auto object-contain [filter:brightness(0)] opacity-60 shrink-0`}
    />
  ) : (
    <span className="font-display text-lg text-forest/60 whitespace-nowrap shrink-0">
      {b.name}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream min-h-svh flex flex-col pt-24">
      <div className="max-w-7xl w-full mx-auto px-6 md:px-10 flex-1 grid md:grid-cols-[1fr_minmax(0,540px)] gap-12 md:gap-16 items-center pb-10">
        {/* Copy */}
        <div className="flex flex-col gap-6">
          <p className="overline !text-[12px] tracking-[0.14em]">
            Women&apos;s golf &amp; lifestyle creator · Gold Coast
          </p>
          <h1 className="font-display text-[2.4rem] leading-[1.05] md:text-[3.6rem] lg:text-[clamp(3.4rem,7.4svh,4.25rem)] text-balance">
            Golf content from a beginner, for the golfers who are next.
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-forest/75 max-w-xl">
            I&apos;m Kirstie. I turned my first year of golf into a million
            views a month, and I make videos for brands that want to reach the
            people joining the game.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-full bg-blush text-forest font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Work with me
            </a>
            <a
              href="#ugc"
              className="px-5 py-3.5 text-forest font-semibold text-sm underline underline-offset-4 hover:opacity-70"
            >
              See my work
            </a>
          </div>
          <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-6 border-t border-warm-grey/70">
            {headlineStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl md:text-3xl">{s.value}</dd>
                <p className="text-xs md:text-sm text-muted mt-0.5">
                  {s.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        {/* Photo, phone and location card */}
        <div className="relative mx-auto w-full max-w-[420px] md:max-w-none h-[440px] sm:h-[520px] md:h-[min(600px,62svh)] lg:h-[min(640px,66svh)]">
          <div className="absolute right-0 top-0 w-[78%] h-[92%] rounded-t-full rounded-b-[1.75rem] overflow-hidden bg-sage/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about-slider/1.jpg"
              alt="Kirstie on the golf course"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Phone looping a scroll through her brand videos */}
          <div className="absolute left-0 bottom-0 w-[34%] max-w-[170px] rounded-[1.6rem] p-[5px] bg-black shadow-2xl">
            <div className="relative aspect-[9/16] rounded-[1.25rem] overflow-hidden bg-forest">
              <video
                className="absolute inset-0 w-full h-full object-cover"
                src="/hero/phone-reel.mp4"
                poster="/hero/phone-reel.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label="A scroll through Kirstie's brand videos"
              />
              <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-[34%] h-[7px] rounded-full bg-black z-10" />
            </div>
          </div>

          {/* Location card */}
          <div className="absolute right-3 bottom-0 md:right-6 rounded-2xl bg-white shadow-lg px-4 py-3">
            <p className="text-[11px] text-muted">
              <span aria-hidden="true">📍</span> Based in Australia
            </p>
            <p className="text-sm font-semibold text-forest">
              Reaching a global audience
            </p>
          </div>
        </div>
      </div>

      {/* Brand logos, scrolling. The negative delay starts the loop with the
          first logo (Cobra Puma Golf) just inside the left fade. When the
          device asks for reduced motion (iPhone: Settings > Accessibility >
          Motion > Reduce Motion) the row stops scrolling, so it switches to
          a static, wrapped list that still shows every logo. */}
      <div
        className="relative border-t border-warm-grey/60 py-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]"
        aria-label="Brands I've created for"
      >
        <div className="flex w-max animate-[logo-marquee_40s_linear_infinite] [animation-delay:-37s] motion-reduce:animate-none motion-reduce:w-full">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className={`flex items-center gap-14 pr-14 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-10 motion-reduce:gap-y-1 motion-reduce:w-full motion-reduce:px-6 ${
                copy === 1 ? "motion-reduce:hidden" : ""
              }`}
              aria-hidden={copy === 1}
            >
              {brands.map((b) => (
                <li key={b.name} className="flex items-center h-14">
                  <Logo b={b} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
