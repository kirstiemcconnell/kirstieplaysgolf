import Reveal from "./Reveal";
import PhoneSlot from "./PhoneSlot";

type Example = {
  brand: string;
  format: string; // short line under the brand name
  video: string; // mp4 in /public/ugc
  cover: string; // vertical 9:16 cover in /public/ugc
};

// Brand videos posted on Kirstie's account. No view counts here: this section
// is about the work, the partnership case studies further down cover results.
const brandVideos: Example[] = [
  {
    brand: "Shot Scope",
    format: "Launch monitor demo",
    video: "/ugc/shot-scope.mp4",
    cover: "/ugc/shot-scope.jpg",
  },
  {
    brand: "Puma Golf",
    format: "Unboxing haul",
    video: "/ugc/puma-golf.mp4",
    cover: "/ugc/puma-golf.jpg",
  },
  {
    brand: "Soneven",
    format: "Try-on haul",
    video: "/ugc/soneven.mp4",
    cover: "/ugc/soneven.jpg",
  },
  {
    brand: "Benchmark Golf",
    format: "App walkthrough",
    video: "/ugc/benchmark-golf.mp4",
    cover: "/ugc/benchmark-golf.jpg",
  },
];

// Raw clips filmed for brands to run as their own ads (not posted by Kirstie).
const ugcClips: Example[] = [
  {
    brand: "Take a Drop Apparel",
    format: "Polo and skirt, on course",
    video: "/ugc/take-a-drop.mp4",
    cover: "/ugc/take-a-drop.jpg",
  },
  {
    brand: "Alskar Golf",
    format: "Golf dress, on course",
    video: "/ugc/alskar-golf.mp4",
    cover: "/ugc/alskar-golf.jpg",
  },
];

const chips = [
  "Posted on @kirstieplaysgolf",
  "Scripted, voiced and edited by me",
  "Available as a partnership ad",
];

const ugcPoints = [
  {
    title: "Styled to your brand.",
    body: "Detail shots, movement and swing footage that show how the clothing fits and moves.",
  },
  {
    title: "No captions or voiceover.",
    body: "Your team adds its own copy, offer and music.",
  },
  {
    title: "4K, vertical.",
    body: "Ready for Reels, Stories and TikTok placements.",
  },
];

const offer = [
  {
    title: "Hooks that stop the scroll",
    body: "The openers behind a million views a month on my account.",
  },
  {
    title: "A real golfer's view",
    body: "Made by someone still learning, for beginners and improvers.",
  },
  {
    title: "Formats for every stage",
    body: "Hauls, demos, unboxings and on-course videos.",
  },
  {
    title: "4K at 60fps",
    body: "Pro audio, on-course gear and a designer's edit.",
  },
];

function Card({ item }: { item: Example }) {
  return (
    <figure className="flex flex-col items-center gap-3">
      <PhoneSlot
        video={item.video}
        cover={item.cover}
        aspect="aspect-[9/16]"
        className="w-full max-w-[220px]"
      />
      <figcaption className="text-center">
        <p className="font-display text-base text-forest">{item.brand}</p>
        <p className="text-xs text-muted mt-0.5">{item.format}</p>
      </figcaption>
    </figure>
  );
}

export default function UGCAds() {
  return (
    <section id="ugc" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-12 md:mb-14 max-w-2xl">
          <p className="overline mb-4">My work</p>
          <h2 className="font-display text-2xl md:text-4xl mb-4 text-balance">
            Golf content people actually watch
          </h2>
          <p className="text-[15px] leading-relaxed text-forest/80">
            Two ways to work with me: videos posted on my account to my
            audience, and clips filmed for your brand to run as your own ads.
          </p>
        </Reveal>

        {/* Brand videos */}
        <Reveal>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-4">
            <h3 className="font-display text-xl md:text-2xl">Brand videos</h3>
            <p className="text-sm text-forest/70">
              Posted on my account, to my audience
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 mb-8">
            {chips.map((c) => (
              <li
                key={c}
                className="px-3.5 py-1.5 rounded-full bg-white border border-warm-grey/70 text-xs text-forest"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal
          stagger
          className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-6"
        >
          {brandVideos.map((item) => (
            <Card key={item.brand} item={item} />
          ))}
        </Reveal>

        {/* UGC for ads */}
        <Reveal className="mt-16 md:mt-20 rounded-[2rem] bg-peach p-6 sm:p-10 md:p-12 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <p className="overline mb-3">UGC for ads</p>
            <h3 className="font-display text-xl md:text-3xl mb-4 text-balance">
              Ad-ready clips for your brand&apos;s own account
            </h3>
            <p className="text-[15px] leading-relaxed text-forest/80 mb-6">
              Filmed on course in your product, delivered as raw footage to run
              in your ads, on your product pages or on your own socials.
            </p>
            <ul className="space-y-4">
              {ugcPoints.map((p) => (
                <li key={p.title} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blush shrink-0" />
                  <p className="text-sm leading-relaxed text-forest">
                    <strong className="font-semibold">{p.title}</strong>{" "}
                    {p.body}
                  </p>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-block mt-8 px-7 py-3 rounded-full bg-blush text-forest font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Enquire about UGC
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {ugcClips.map((item) => (
              <Card key={item.brand} item={item} />
            ))}
          </div>
        </Reveal>

        {/* What you get */}
        <Reveal
          stagger
          className="mt-16 pt-10 border-t border-warm-grey/60 grid sm:grid-cols-2 md:grid-cols-4 gap-6"
        >
          {offer.map((o) => (
            <div key={o.title}>
              <p className="text-sm font-semibold text-forest">{o.title}</p>
              <p className="text-sm text-muted mt-1 leading-relaxed">
                {o.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
