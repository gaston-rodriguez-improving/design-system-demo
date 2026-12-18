import type React from "react";

/** Attributes every interactive DS component forwards to its DOM element. */
export type PassThrough = React.AriaAttributes & {
  id?: string;
  title?: string;
  tabIndex?: number;
  role?: string;
  [dataAttr: `data-${string}`]: string | number | boolean | undefined;
};
