import { siteBrand } from "@zonos/site-content/brand";

export const metadata = {
  title: `Section divider studies · ${siteBrand.name}`,
  robots: { index: false, follow: false },
};

const studies = [
  {
    name: "Scarf joint",
    deep: true,
    id: "scarf",
    layers: [
      [
        "#fafafa",
        "M0 0H1000V16H953L817 65H745L840 30H756L668 55H332L244 30H160L255 65H183L47 16H0Z",
      ],
    ],
  },
  {
    name: "Terraced edge",
    id: "terrace",
    layers: [
      ["#414448", "M0 0H1000V55H840V43H698V31H302V43H160V55H0Z"],
      ["#96999a", "M0 0H1000V47H832V35H690V23H310V35H168V47H0Z"],
      ["#fafafa", "M0 0H1000V39H824V27H682V15H318V27H176V39H0Z"],
    ],
  },
  {
    name: "Folded seam",
    id: "fold",
    layers: [
      ["#fafafa", "M0 0H1000V12L500 65L0 12Z"],
      ["#d2d3d3", "M0 12L500 38V65Z"],
      ["#b0b3b4", "M1000 12L500 38V65Z"],
    ],
  },
  {
    name: "Paired cuts",
    id: "paired-cuts",
    layers: [
      [
        "#fafafa",
        "M0 0H1000V42H810L782 18H768L796 42H204L232 18H218L190 42H0Z",
      ],
    ],
  },
  {
    name: "Shoulder fold",
    id: "shoulder-fold",
    layers: [
      ["#fafafa", "M0 0H1000V12H918L684 50H316L82 12H0Z"],
      ["#d6d7d7", "M82 12L378 42L316 50Z"],
      ["#bfc1c1", "M918 12L622 42L684 50Z"],
    ],
  },
  {
    name: "Shear line",
    id: "shear-line",
    layers: [["#fafafa", "M0 0H1000V16H775L225 48H0Z"]],
  },
] as const;

export default function DividerStudy() {
  return (
    <main className="bg-[#fafafa] px-0 pt-32 pb-0 text-[#19191b]">
      <header className="mx-auto max-w-[1280px] px-[6vw] pb-12">
        <h1 className="text-[length:clamp(32px,5vw,64px)] leading-[1.04] font-[550] tracking-[-0.055em]">Section divider studies</h1>
        <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Jump to a divider">
          {studies.map(({ id, name }) => (
            <a className="text-[14px] text-[#434747] underline underline-offset-4" key={id} href={`#${id}`}>
              {name}
            </a>
          ))}
        </nav>
      </header>
      {studies.map((study, i) => (
        <section key={study.id} id={study.id} className="scroll-mt-[75px] bg-[radial-gradient(ellipse_at_50%_0,#262629,#101011_85%)]">
          <header className="bg-[#fafafa] px-[6vw] pt-[clamp(44px,6vw,84px)] pb-[26px]">
            <span className="block text-[10px] font-[650] tracking-[0.15em] uppercase text-[#596061]">Study {String(i + 2).padStart(2, "0")}</span>
            <h2 className="mx-0 mt-[9px] mb-0 text-[length:clamp(24px,3.2vw,46px)] leading-[1.12] font-medium tracking-[-0.045em]">{study.name}</h2>
          </header>
          <svg
            className="-mt-px block h-[clamp(42px,6vw,82px)] w-full data-[deep]:h-[clamp(84px,10vw,148px)]"
            data-deep={"deep" in study ? "" : undefined}
            viewBox="0 0 1000 72"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {study.layers.map(([fill, d]) => (
              <path key={d} fill={fill} d={d} />
            ))}
          </svg>
          <div className="px-[6vw] pt-[clamp(38px,5vw,80px)] pb-[clamp(55px,7vw,100px)] text-center text-[#f5f5f5]">
            <span className="block text-[10px] font-[650] tracking-[0.15em] uppercase text-[#94dec2]">The blueprint</span>
            <p className="mx-0 mt-[9px] mb-0 text-[length:clamp(24px,3.2vw,46px)] leading-[1.12] font-medium tracking-[-0.045em]">Agents with a nervous system</p>
          </div>
        </section>
      ))}
    </main>
  );
}
