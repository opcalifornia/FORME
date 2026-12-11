/** Shared article styling for help pages. */
export function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article>
      <h1 className="display metal text-3xl sm:text-5xl">{title}</h1>
      <div className="mt-8 max-w-2xl space-y-5 text-sm leading-relaxed text-ash [&_h2]:mt-10 [&_h2]:text-base [&_h2]:font-medium [&_h2]:text-chrome [&_li]:ml-4 [&_li]:list-disc [&_strong]:font-medium [&_strong]:text-chrome [&_ul]:space-y-2 [&_a]:text-chrome [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </article>
  );
}
