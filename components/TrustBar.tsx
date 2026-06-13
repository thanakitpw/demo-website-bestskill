const LOGOS = [
  "ROASTERS GUILD",
  "Bangkok Post",
  "WALLPAPER*",
  "SCA THAILAND",
  "Monocle",
  "TIME OUT",
];

export default function TrustBar() {
  return (
    <section
      aria-label="ได้รับการกล่าวถึงใน"
      className="border-y border-line bg-surface"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:gap-8 sm:px-8">
        <p className="shrink-0 text-sm text-muted">
          เป็นที่ไว้วางใจ &amp; ได้รับการกล่าวถึงใน
        </p>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 pr-12">
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-lg font-medium tracking-wide text-ink/55"
              >
                {name}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface to-transparent" />
        </div>
      </div>
    </section>
  );
}
