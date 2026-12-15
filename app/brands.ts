// Every brand Kirstie has made content for. Logos live in /public/logos and
// are shown as one-colour silhouettes so the row looks consistent. A brand
// without a logo file yet falls back to its name in the display font.
// size overrides the default logo height, for very wide or very tall marks.
export const brands: { name: string; logo?: string; size?: string }[] = [
  {
    // Biggest brand so far: wide version of the logo, shown larger and first.
    name: "Cobra Puma Golf",
    logo: "/logos/cobra-puma-golf-wide.png",
    size: "h-9 md:h-11 max-w-[360px]",
  },
  {
    name: "Shot Scope",
    logo: "/logos/shot-scope.png",
    size: "h-[14px] md:h-4 max-w-[180px]",
  },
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
