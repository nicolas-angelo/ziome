// A split, tapered engraving made only for the hero. The shared brand mark is unchanged.
export function HeroZonosSigil() {
  return (
    <g className="hero-zonos-sigil">
      <g
        className="hero-sigil-halo"
        fill="none"
        stroke="var(--rune-etch-shadow)"
        strokeWidth="8"
      >
        <path d="M-32-61C-8-66 12-52 32-62C10-50-26-25-19-1C-18 8-11 12-3 10" />
        <path d="M6 20C26 18 31 38 15 54C11 60 5 64 0 64" />
      </g>
      <g
        className="hero-sigil-etch"
        fill="var(--rune-etch-fill)"
        stroke="var(--rune-etch-edge)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      >
        <path d="M-35-64C-12-68 12-55 36-65C26-52 6-43-7-27C-18-13-21-1-12 8C-27 5-29-6-22-23C-15-40 1-50 16-56C-2-56-17-61-35-64Z" />
        <path d="M1 18C15 14 29 20 27 36C25 52 15 65 0 68L2 61C14 58 22 45 20 35C18 27 10 27 3 28C-5 27-11 23-16 17C-10 20-5 20 1 18Z" />
      </g>
      <g
        className="hero-sigil-highlight"
        fill="none"
        stroke="var(--rune-light)"
        strokeWidth=".65"
        strokeLinecap="round"
      >
        <path d="M-30-63C-9-65 12-54 30-62M-19-23C-24-10-24-2-17 4" />
        <path d="M6 20C22 18 28 31 22 44M13 58L3 64" />
      </g>
    </g>
  );
}
