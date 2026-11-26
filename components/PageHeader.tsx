export default function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
        {title}
      </h1>
      {intro ? (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">{intro}</p>
      ) : null}
    </div>
  );
}
