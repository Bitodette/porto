export default function PageHeader({
  title,
  intro,
  eyebrow,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-7 pb-10 pt-12 sm:pt-16">
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="mt-3 font-serif text-5xl font-medium tracking-tight text-sand-900 sm:text-6xl">
        {title}
      </h1>
      {intro ? (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-600">{intro}</p>
      ) : null}
    </div>
  );
}
