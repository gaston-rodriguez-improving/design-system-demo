"use client";

import Box from "@mui/material/Box";
import React from "react";
import { tokens } from "../theme/tokens";

export interface WelcomeBarProps {
  /** Logo (usually an image wrapped in a link). */
  logo?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Right-aligned content (user menu, indicators…). */
  children?: React.ReactNode;
  className?: string;
}

/** Page top bar: logo, two-line greeting and an actions area. */
export function WelcomeBar({ logo, title, subtitle, children, className }: WelcomeBarProps) {
  return (
    <Box
      className={className}
      sx={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexWrap: "nowrap",
        alignItems: "center",
        gap: { xs: "8px", sm: "12px" },
        px: { xs: "14px", sm: "26px" },
        pt: "12px",
        pb: { xs: "36px", sm: "14px" },
        bgcolor: "#005596",
        borderBottom: `1px solid ${tokens.color.brandLightBlue}`,
      }}
    >
      {logo && <Box sx={{ flexShrink: 0 }}>{logo}</Box>}
      <Box sx={{ display: "flex", minWidth: 0, flexDirection: "column", gap: "2px" }}>
        <Box
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            fontSize: { xs: 17, sm: 22 },
            fontWeight: 700,
            lineHeight: 1.2,
            color: tokens.color.white,
          }}
        >
          {title}
        </Box>
        <Box
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            fontSize: { xs: 12, sm: 15 },
            color: tokens.color.white,
            opacity: 0.96,
          }}
        >
          {subtitle}
        </Box>
      </Box>
      {children && <Box sx={{ ml: "auto", flexShrink: 0 }}>{children}</Box>}
    </Box>
  );
}
