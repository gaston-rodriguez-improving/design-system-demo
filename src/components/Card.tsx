"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import React from "react";
import { tokens } from "../theme/tokens";
import type { PassThrough } from "./common";

export interface CardProps extends Omit<PassThrough, "title"> {
  /** Classes for the title bar. */
  titleClassName?: string;
  className?: string;
  /** Renders the green title bar when set. */
  title?: React.ReactNode;
  /** CSS grid-area, for named-area page grids. */
  gridArea?: string;
}

export function Card({
  className,
  title,
  gridArea,
  titleClassName,
  children,
  ...rest
}: React.PropsWithChildren<CardProps>) {
  return (
    <Paper
      component="section"
      className={className}
      elevation={0}
      {...rest}
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        bgcolor: tokens.surface.cardBody,
        color: tokens.color.darkNavy,
        borderRadius: `${tokens.radius.card}px`,
        boxShadow: tokens.shadow.card,
        gridArea,
      }}
    >
      {title && (
        <Box
          className={titleClassName}
          sx={{
            position: "relative",
            display: "flex",
            width: "100%",
            minHeight: 40,
            py: "6px",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontSize: 25,
            fontWeight: 700,
            color: tokens.color.darkNavy,
            bgcolor: tokens.color.brandGreen,
            borderRadius: "8px 8px 0 0",
          }}
        >
          {title}
        </Box>
      )}
      {children}
    </Paper>
  );
}

export function CardContent({
  className,
  children,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <Box className={className} sx={{ display: "flex", flexDirection: "column", overflow: "visible" }}>
      {children}
    </Box>
  );
}

export function CardFooter({
  className,
  children,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <Box className={className} sx={{ display: "flex", justifyContent: "center", p: 2 }}>
      {children}
    </Box>
  );
}
