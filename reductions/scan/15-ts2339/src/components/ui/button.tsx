import type { ComponentPropsWithoutRef, } from "react";

interface Common {
}

export function Button({
}: Common & Omit<ComponentPropsWithoutRef<"button">, keyof Common>) {
  return (
    <button>
    </button>
  );
}
