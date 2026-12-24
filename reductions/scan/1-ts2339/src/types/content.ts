/** One page of docs or guides. Its slug names its MDX file. */
export interface ContentItem {
}

export interface ContentGroup {
}

/** A collection of MDX pages under one URL, such as `/docs`. */
export interface Collection {
  groups: ContentGroup[];
  load: () => Promise<{ }>;
}
