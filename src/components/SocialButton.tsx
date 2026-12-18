"use client";

import ButtonBase from "@mui/material/ButtonBase";
import React from "react";
import type { PassThrough } from "./common";

export interface SocialButtonProps extends PassThrough {
  /** Provider logo (an svg). */
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  /** `large` fills its container (login page); `small` is a compact bordered button. */
  size?: "large" | "small";
  /** Colour for monochrome icons in the `small` size. */
  iconColor?: string;
}

/** White "Sign in with …" provider button. */
export function SocialButton({
  icon,
  children,
  onClick,
  disabled,
  className,
  size = "large",
  iconColor,
  ...rest
}: React.PropsWithChildren<SocialButtonProps>) {
  const large = size === "large";
  return (
    <ButtonBase
      className={className}
      onClick={onClick}
      disabled={disabled}
      {...rest}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#fff",
        fontFamily: "inherit",
        color: iconColor,
        ...(large
          ? {
              width: "100%",
              height: 58,
              px: "24px",
              gap: "12px",
              borderRadius: "10px",
              boxShadow: "0px 0px 1.5px rgba(0,0,0,0.08), 0px 2px 1.5px rgba(0,0,0,0.17)",
              transition: "all 150ms",
              "&:hover": { bgcolor: "#f8f9fa", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" },
              "&:active": { transform: "scale(0.98)" },
              "& svg": { width: 24, height: 24 },
            }
          : {
              minWidth: 220,
              py: "0.5em",
              px: "1.5em",
              gap: "0.5em",
              borderRadius: "4px",
              border: "1px solid #dadce0",
              "&:hover": { bgcolor: "#f8f9fa" },
            }),
      }}
    >
      <span style={{ display: "flex", alignItems: "center" }}>{icon}</span>
      <span
        style={{
          fontWeight: 500,
          fontSize: large ? 20 : 15,
          color: large ? "rgba(0,0,0,0.54)" : undefined,
        }}
      >
        {children}
      </span>
    </ButtonBase>
  );
}
