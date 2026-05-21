"use client";

type Props = {
  index: string;
  title: string;
  className?: string;
};

export default function SectionLabel({ index, title, className = "" }: Props) {
  return (
    <div
      className={`flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-fg/55 ${className}`}
    >
      <span className="text-accent">{index}</span>
      <span className="h-px w-8 bg-fg/25" />
      <span>{title}</span>
    </div>
  );
}
