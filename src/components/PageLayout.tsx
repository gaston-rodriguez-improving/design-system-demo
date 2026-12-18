"use client";

import Box from "@mui/material/Box";
import React from "react";
import { tokens } from "../theme/tokens";

const appGradient = `linear-gradient(180deg, ${tokens.color.brandBlue} 0%, ${tokens.color.brandLightBlue} 100%)`;
const footerGradient = `linear-gradient(90deg, ${tokens.color.brandGreen} 0%, ${tokens.color.brandLightBlue} 100%)`;

export interface PageLayoutProps {
  className?: string;
  /** Solid blue page with a background image (set `backgroundImage`) and white text. */
  dark?: boolean;
  backgroundImage?: string;
}

/** Full-height page shell: gradient background, column flex. */
export function PageLayout({
  className,
  dark,
  backgroundImage,
  children,
}: React.PropsWithChildren<PageLayoutProps>) {
  return (
    <Box
      component="section"
      data-page-layout=""
      className={className}
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100dvh",
        color: dark ? tokens.color.white : tokens.color.darkNavy,
        ...(dark
          ? {
              position: "relative",
              isolation: "isolate",
              bgcolor: tokens.color.brandBlue,
              backgroundImage: backgroundImage ? `url('${backgroundImage}')` : undefined,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center 60%",
              backgroundSize: "cover",
              backgroundAttachment: "fixed",
            }
          : { backgroundImage: appGradient }),
      }}
    >
      {children}
    </Box>
  );
}

export interface PageFooterProps {
  className?: string;
  dark?: boolean;
}

/** Bottom bar with a gradient (or navy when `dark`). Children are right-aligned. */
export function PageFooter({ className, dark, children }: React.PropsWithChildren<PageFooterProps>) {
  return (
    <Box
      component="section"
      className={className}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        flexShrink: 0,
        width: "100%",
        m: 0,
        px: { xs: "8px", sm: "16px", lg: "42px" },
        py: { xs: "8px", sm: "16px" },
        ...(dark ? { bgcolor: tokens.color.darkNavy } : { backgroundImage: footerGradient }),
      }}
    >
      {children}
    </Box>
  );
}

export interface PageHeaderProps {
  className?: string;
}

/** Translucent top bar. */
export function PageHeader({ className, children }: React.PropsWithChildren<PageHeaderProps>) {
  return (
    <Box
      component="header"
      data-layout-header=""
      className={className}
      sx={{
        display: "flex",
        alignItems: "center",
        mx: 0,
        px: "42px",
        bgcolor: "#005596CC",
        borderBottom: `1px solid ${tokens.color.brandLightBlue}`,
      }}
    >
      {children}
    </Box>
  );
}
