"use client";

import CloseIcon from "@mui/icons-material/Close";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import React from "react";
import { tokens } from "../theme/tokens";

export interface ModalProps {
  /** Class for the body area. */
  className?: string;
  /** Class for the title bar. */
  headerClassName?: string;
  title: string;
  /**
   * Closes the modal (close button, Escape, backdrop click). When omitted the
   * modal can only be dismissed by the app unmounting it.
   */
  onClose?: () => void;
}

/** Always open; mount/unmount it to show/hide. */
export function Modal({
  className,
  headerClassName,
  title,
  onClose,
  children,
}: React.PropsWithChildren<ModalProps>) {
  return (
    <Dialog
      open
      onClose={onClose ? () => onClose() : undefined}
      maxWidth={false}
      sx={{ zIndex: tokens.zIndex.modal, "& .MuiBackdrop-root": { bgcolor: tokens.surface.modalOverlay } }}
      slotProps={{
        paper: {
          sx: {
            m: 0,
            maxHeight: "100dvh",
            width: "calc(100vw - 32px)",
            maxWidth: "100%",
            overflow: "hidden",
            "@media (min-width:400px)": { width: "auto", minWidth: 400 },
          },
        },
      }}
    >
      <DialogTitle
        component="div"
        className={headerClassName}
        sx={{
          position: "relative",
          flexShrink: 0,
          px: "12px",
          py: "6px",
          bgcolor: tokens.color.darkNavy,
          color: tokens.color.white,
          fontSize: 20,
          fontWeight: 700,
          lineHeight: "normal",
        }}
      >
        <h2 style={{ margin: 0, font: "inherit" }}>{title}</h2>
        {onClose && (
          <IconButton
            aria-label="Close"
            onClick={onClose}
            sx={{ position: "absolute", right: 0, top: 0, width: 40, height: 40, color: "inherit" }}
          >
            <CloseIcon sx={{ width: 20, height: 20 }} />
          </IconButton>
        )}
      </DialogTitle>
      <DialogContent
        className={className}
        sx={{ p: 0, minHeight: 200, flex: "auto", overflowY: "auto", bgcolor: tokens.surface.cardBody }}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
