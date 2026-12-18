"use client";

import MuiButton from "@mui/material/Button";
import type { SxProps, Theme } from "@mui/material/styles";
import React from "react";
import { tokens } from "../theme/tokens";

export interface ButtonProps {
  /** Renders a link. Uses the theme's `linkComponent` (e.g. next/link) when set. */
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  disabled?: boolean;
  /** Default (undefined) looks like `primary`. */
  variant?: "primary" | "secondary" | "transparent" | "outline" | "danger";
  /** Transparent background with a coloured outline, for dark surfaces. */
  invert?: boolean;
}

interface Look {
  bg: string;
  color: string;
  border: string;
  borderWidth?: number;
  hoverBg?: string;
}

const { color } = tokens;

function look(variant: ButtonProps["variant"], invert?: boolean): Look {
  if (invert) {
    const outline = (c: string): Look => ({ bg: "transparent", color: c, border: c });
    if (variant === "primary") return outline(color.accentYellow);
    if (variant === "secondary") return outline(color.brandBlue);
    if (variant === "danger") return outline(color.danger);
    return { ...outline(color.white), hoverBg: "rgba(255,255,255,0.15)" };
  }
  switch (variant) {
    case "secondary":
      return { bg: color.brandLightBlue, color: color.white, border: "transparent" };
    case "danger":
      return { bg: color.danger, color: color.darkNavy, border: color.danger };
    case "transparent":
      return { bg: "transparent", color: color.white, border: color.white, hoverBg: "rgba(255,255,255,0.15)" };
    case "outline":
      return { bg: color.white, color: color.brandLightBlue, border: color.brandLightBlue, borderWidth: 1.5 };
    default:
      return { bg: color.accentYellow, color: color.darkNavy, border: color.darkNavy };
  }
}

const Root = MuiButton as React.ElementType;

export function Button({
  href,
  onClick,
  className,
  disabled,
  variant,
  invert,
  children,
}: React.PropsWithChildren<ButtonProps>) {
  const l = look(variant, invert);
  const painted = { bgcolor: l.bg, color: l.color, borderColor: l.border };

  const sx: SxProps<Theme> = {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    width: "max-content",
    height: "100%",
    px: "20px",
    py: "10px",
    minWidth: 0,
    textAlign: "center",
    fontSize: 20,
    lineHeight: "28px",
    fontWeight: 700,
    borderRadius: `${tokens.radius.button}px`,
    borderStyle: "solid",
    borderWidth: l.borderWidth ?? 1,
    userSelect: "none",
    transition: "all 150ms",
    ...painted,
    "&:hover": { ...painted, bgcolor: l.hoverBg ?? l.bg },
    "&:hover:not(.Mui-disabled)": {
      bgcolor: l.hoverBg ?? l.bg,
      filter: l.hoverBg ? undefined : "brightness(1.05)",
      boxShadow: l.hoverBg ? undefined : "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)",
    },
    "&:active:not(.Mui-disabled)": { transform: "scale(0.97)" },
    "&.Mui-disabled": { ...painted, opacity: 0.7, cursor: "default", pointerEvents: "none" },
    ...(variant === "danger" && !invert
      ? { "& > svg": { stroke: color.darkNavy, mr: "5px" } }
      : {}),
  };

  // A disabled link keeps rendering as an <a> but without an href.
  const linkProps = href ? (disabled ? { component: "a" } : { href }) : {};

  return (
    <Root
      variant="contained"
      className={className}
      onClick={onClick}
      disabled={disabled}
      sx={sx}
      {...linkProps}
    >
      {children}
    </Root>
  );
}
