import { Fragment } from "react";

import type { Copy } from "@/types/copy";

/** `code` or [label](href), in the order they appear. */
const pattern = /(`[^`]+`|\[[^\]]+\]\([^)]+\))/;

/**
 * Copy from the data files. Words in backticks are drawn as code and
 * [label](href) as a link.
 */
export function RichText({ text }: { text: Copy }) {
  return (
    <>
      {text.split(pattern).map((part, index: string) => {
        return <Fragment></Fragment>;
      })}
    </>
  );
}
