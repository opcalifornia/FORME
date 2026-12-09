import { BreathableIcon, FeatherIcon, FlexIcon, ShieldIcon } from "@/components/Icons";

const features = [
  { Icon: FeatherIcon, label: "Lightweight" },
  { Icon: BreathableIcon, label: "Breathable" },
  { Icon: FlexIcon, label: "Flexible" },
  { Icon: ShieldIcon, label: "Durable" },
];

export function FeatureStrip() {
  return (
    <section aria-label="Fabric benefits" className="border-y border-white/5 bg-ink">
      <ul className="mx-auto grid max-w-4xl grid-cols-4 divide-x divide-white/10 py-10 sm:py-14">
        {features.map(({ Icon, label }) => (
          <li key={label} className="flex flex-col items-center gap-3 px-2 text-silver">
            <Icon width={26} height={26} strokeWidth={1.1} />
            <span className="eyebrow text-[0.5rem] sm:text-[0.6rem]">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
