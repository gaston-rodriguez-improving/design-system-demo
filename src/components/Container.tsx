"use client";

import Box from "@mui/material/Box";
import React from "react";

export interface ContainerProps {
  className?: string;
  direction?: "COL" | "ROW";
  /** Full width, no minimum inset. */
  full?: boolean;
  noPadding?: boolean;
  /** Single narrow column (max 560px). */
  narrow?: boolean;
}

export function Container({
  className,
  direction,
  full,
  noPadding,
  narrow,
  children,
}: React.PropsWithChildren<ContainerProps>) {
  return (
    <Box
      component="section"
      className={className}
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignContent: "flex-start",
        flex: 1,
        width: "90%",
        minWidth: "80%",
        mx: "auto",
        mt: 0,
        px: noPadding ? 0 : "12px",
        py: 0,
        "@media (min-width:600px)": {
          px: noPadding ? 0 : "16px",
          py: noPadding ? 0 : "16px",
        },
        "& > *": { mx: "auto" },
        ...(direction === "COL" ? { flexDirection: "column" } : {}),
        ...(full ? { minWidth: "100%", width: "100%" } : {}),
        ...(narrow ? { width: "100%", minWidth: 0, maxWidth: 560 } : {}),
      }}
    >
      {children}
    </Box>
  );
}
