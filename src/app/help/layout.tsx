import Link from "next/link";
import { HelpNav } from "./HelpNav";

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-xs text-ash">
        <Link href="/" className="hover:text-chrome">Home</Link> <span aria-hidden>/</span> <Link href="/help" className="hover:text-chrome">Help</Link>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <HelpNav />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
