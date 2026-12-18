"use client";

import Dialog from "@mui/material/Dialog";
import React from "react";
import { tokens } from "../theme/tokens";

export interface FullScreenDialogProps {
  open?: boolean;
  onClose?: () => void;
  /** Accessible name (not displayed). */
  label: string;
  className?: string;
}

/** Full-viewport blue overlay, used for the mobile menu. */
export function FullScreenDialog({
  open = true,
  onClose,
  label,
  className,
  children,
}: React.PropsWithChildren<FullScreenDialogProps>) {
  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose ? () => onClose() : undefined}
      aria-label={label}
      sx={{ zIndex: 999 }}
      slotProps={{
        paper: {
          className,
          sx: { bgcolor: tokens.color.brandBlue, color: tokens.color.white, p: "12px", backgroundImage: "none" },
        },
      }}
    >
      {children}
    </Dialog>
  );
}
