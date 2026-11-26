import { ChevronDownIcon } from "@heroicons/react/24/outline";

export default function Disclosure({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group mt-5">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700 transition-colors hover:text-clay-900 [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDownIcon className="size-3.5 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}
