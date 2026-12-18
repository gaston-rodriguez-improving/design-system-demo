"use client";

import ButtonBase from "@mui/material/ButtonBase";
import React from "react";
import type { PassThrough } from "./common";

export interface PlainButtonProps extends PassThrough {
  /** Renders a link (client navigation when the theme has a `linkComponent`). */
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  /** Accessible name; required when the content is only an icon or image. */
  ariaLabel?: string;
}

/**
 * Unstyled clickable wrapper (no border, background or padding). Use it around
 * avatars, icons or text that should be a real, keyboard-accessible button.
 * Style it with `className`.
 */
export function PlainButton({
  ariaLabel,
  children,
  type,
  ...rest
}: React.PropsWithChildren<PlainButtonProps>) {
  return (
    <ButtonBase
      type={type ?? "button"}
      aria-label={ariaLabel}
      disableRipple
      sx={{ font: "inherit", color: "inherit", textAlign: "inherit", background: "none", border: 0, p: 0 }}
      {...rest}
    >
      {children}
    </ButtonBase>
  );
}
