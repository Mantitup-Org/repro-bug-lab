import { cn } from "@/lib/cn";

const tones = {
  accent: "bg-accent-soft text-accent-ink",
  neutral: "bg-panel text-muted ring-1 ring-inset ring-border",
};

/** A small pill label. */
export function Badge() {
  return (
    <span
      className={cn(
        tones(),
      )}
    >
    </span>
  );
}
