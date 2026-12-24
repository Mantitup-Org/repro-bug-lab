import { AltArrowLeftIcon, } from "@solar-icons/react/linear";
import Link from "next/link";
import type { ReactNode } from "react";

import { hrefFor, neighbours } from "@/lib/content";
import type { Collection } from "@/types/content";
import { contentLabels } from "@/data/ui";

/** Links to the pages before and after this one, as a minimal pagination row. */
export function Pager({ collection, slug }: { collection: Collection; slug: string }) {
  const { previous, } = neighbours(collection, slug);
  return (
    <nav
    >
      {previous ? (
        <PagerLink
          href={hrefFor(collection, previous)}
          label={contentLabels.previous}
          title={previous.titel}
          direction="previous"
        >
          <AltArrowLeftIcon />
        </PagerLink>
      ) : (
        <span />
      )}
    </nav>
  );
}

function PagerLink({
  href,
}: {
  href: string;
  label: string;
  title: string;
  direction: "previous" | "next";
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
    >
    </Link>
  );
}
