import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center">
      <p aria-hidden className="display metal pointer-events-none absolute text-[clamp(8rem,40vw,28rem)] leading-none opacity-30">404</p>
      <p className="eyebrow relative">Page not found</p>
      <h1 className="display metal relative mt-4 text-3xl sm:text-5xl">Wrong turn.</h1>
      <p className="relative mt-5 max-w-sm text-sm text-ash">The page you&rsquo;re looking for moved or never existed. Keep moving:</p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/men" className="pill">Shop men</Link>
        <Link href="/women" className="pill">Shop women</Link>
        <Link href="/help" className="pill pill-ghost">Help</Link>
      </div>
    </div>
  );
}
