"use client";

import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import React from "react";
import type { PassThrough } from "./common";

export interface ButtonIconProps extends PassThrough {
  className?: string;
  /** Without `onClick` the component is a plain, non-interactive icon holder. */
  onClick?: () => void;
  /** 60px instead of 40px. */
  big?: boolean;
}

export function ButtonIcon({
  className,
  onClick,
  big,
  children,
  ...rest
}: React.PropsWithChildren<ButtonIconProps>) {
  const size = big ? 60 : 40;
  const sx = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: size,
    height: size,
    maxWidth: size,
    maxHeight: size,
    p: "3px",
    borderRadius: "50%",
    color: "inherit",
    ...(big ? { "& > svg": { width: "80%", height: "80%" } } : {}),
  } as const;

  const shareAttrs = {
    "data-share": "device facebook twitter linkedin",
    "data-share-label": "Share on",
    "data-share-device": "Share using device sharing",
  };

  if (!onClick) {
    return (
      <Box className={className} sx={sx} {...shareAttrs} {...rest}>
        {children}
      </Box>
    );
  }

  return (
    <IconButton
      className={className}
      sx={{ ...sx, "&:hover": { bgcolor: "rgba(0,0,0,0.2)" } }}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        onClick();
      }}
      {...shareAttrs}
      {...rest}
    >
      {children}
    </IconButton>
  );
}
