"use client";

import Box from "@mui/material/Box";
import React from "react";
import { tokens } from "../theme/tokens";

export interface SectionHeaderProps {
  className?: string;
  title?: React.ReactNode;
  noMarginTop?: boolean;
  noMarginBottom?: boolean;
  variant?: "PRIMARY" | "SECONDARY";
  /** Sticks to the top below `lg`. */
  sticky?: boolean;
  gridArea?: string;
}

/** Title bar with actions on the right (wraps below `lg`). */
export function SectionHeader({
  className,
  title,
  noMarginTop,
  noMarginBottom,
  variant,
  sticky,
  gridArea,
  children,
}: React.PropsWithChildren<SectionHeaderProps>) {
  const secondary = variant === "SECONDARY";
  return (
    <Box
      className={className}
      sx={(theme) => ({
        display: "flex",
        width: "100%",
        mb: noMarginBottom ? 0 : 2,
        mt: noMarginTop ? 0 : undefined,
        gridArea,
        [theme.breakpoints.down("lg")]: {
          flexWrap: "wrap",
          mt: noMarginTop ? 0 : "-32px",
          top: 0,
          zIndex: 998,
          ...(sticky ? { position: "sticky" } : {}),
        },
      })}
    >
      <Box
        sx={(theme) => ({
          display: "flex",
          minWidth: 0,
          flex: 1,
          alignItems: "center",
          px: "12px",
          py: "7px",
          fontSize: 20,
          fontWeight: 700,
          color: tokens.color.white,
          bgcolor: secondary ? "#343f52" : tokens.color.brandBlue,
          textTransform: secondary ? "uppercase" : undefined,
          "&:has(+ *:not(:empty))": { [theme.breakpoints.up("lg")]: { mr: 2 } },
          [theme.breakpoints.down("lg")]: { m: 0 },
        })}
      >
        {title}
      </Box>
      <Box
        sx={(theme) => ({
          display: "flex",
          flexShrink: 0,
          "& > *:not(:first-of-type)": { ml: "5px" },
          [theme.breakpoints.down("lg")]: {
            ml: "auto",
            width: "100%",
            "& button": { width: "100%" },
          },
        })}
      >
        {children}
      </Box>
    </Box>
  );
}
