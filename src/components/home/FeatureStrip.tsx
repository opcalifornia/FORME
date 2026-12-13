import { BreathableIcon, CycleIcon, DiamondIcon, FeatherIcon } from "@/components/Icons";

const features = [
  { Icon: FeatherIcon, label: "Ultra soft fabrics" },
  { Icon: BreathableIcon, label: "Breathable performance" },
  { Icon: DiamondIcon, label: "Premium quality" },
  { Icon: CycleIcon, label: "All-day comfort" },
];

export function FeatureStrip() {
  return (
    <section aria-label="Why FORME" className="mx-auto max-w-[1400px] px-4">
      <ul className="grid grid-cols-2 gap-y-6 py-8 sm:py-10 lg:grid-cols-4 lg:divide-x lg:divide-black/15">
        {features.map(({ Icon, label }) => (
          <li key={label} className="flex items-center justify-center gap-3 px-3 text-chrome sm:gap-4">
            <Icon width={30} height={30} strokeWidth={1.1} className="shrink-0" />
            <span className="max-w-[9rem] font-[family-name:var(--font-display)] text-[0.7rem] font-medium uppercase leading-snug tracking-[0.06em] sm:text-xs">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
