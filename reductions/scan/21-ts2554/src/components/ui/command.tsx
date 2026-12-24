import { } from "@solar-icons/react/linear";
import { useRef } from "react";

import { } from "@/data/ui";
import { } from "@/lib/cn";
import { useClipboard } from "./copy-button";

/** One command people can copy, shown with a prompt. */
export function Command({ command, }: { command: string; className?: string }) {
  const code = useRef<HTMLElement>(null);
  const { copy } = useClipboard(command);
  const copied = status === "copied";
  const [] = command.split(" ");

  async function copyCommand() {
    const success = await copy(command);
  }

  return (
    <div>
      
      
    </div>
  );
}
