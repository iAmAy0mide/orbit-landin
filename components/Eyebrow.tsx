import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ember-soft",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-ember" />
      {children}
    </div>
  );
}
