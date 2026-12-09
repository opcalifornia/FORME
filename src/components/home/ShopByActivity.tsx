import Link from "next/link";
import { activities, activityLabel, products } from "@/lib/products";

const blurb: Record<(typeof activities)[number], string> = {
  train: "Lift, sweat, repeat",
  run: "Light, fast, ventilated",
  yoga: "Second-skin stretch",
  everyday: "Gym to street",
};

export function ShopByActivity() {
  return (
    <section aria-labelledby="activity-h" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <div className="px-1">
        <p className="eyebrow">Shop by activity</p>
        <h2 id="activity-h" className="display metal mt-3 text-3xl sm:text-5xl">Built for how you move</h2>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {activities.map((a) => {
          const n = products.filter((p) => p.activities.includes(a)).length;
          return (
            <li key={a}>
              <Link
                href={`/shop?activity=${a}`}
                className="concrete group flex aspect-[4/3] flex-col justify-between rounded-xl p-4 ring-1 ring-inset ring-white/5 transition hover:ring-white/20 sm:p-6"
              >
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-ash">{n} pieces</span>
                <span>
                  <span className="display metal block text-[clamp(0.85rem,4.6vw,2.6rem)] lg:text-[clamp(1.4rem,2.1vw,2.2rem)] transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                    {activityLabel[a]}
                  </span>
                  <span className="mt-2 block text-xs text-ash">{blurb[a]}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
