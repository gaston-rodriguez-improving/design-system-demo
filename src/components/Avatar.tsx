"use client";

import Box from "@mui/material/Box";
import React from "react";
import { tokens } from "../theme/tokens";

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  size?: "small" | "medium" | "large";
  className?: string;
  onClick?: () => void;
  /** Shown if `src` fails to load. */
  fallbackSrc?: string;
  /** Adds a hover overlay (with `editIcon`) that opens a file picker. */
  editable?: boolean;
  editIcon?: React.ReactNode;
  onFileSelect?: (file: File) => void;
}

const sizes = { small: 35, medium: 64, large: 112 } as const;

/** Round user picture, optionally replaceable by picking a file. */
export function Avatar({
  src,
  alt,
  size = "medium",
  className,
  onClick,
  fallbackSrc,
  editable,
  editIcon,
  onFileSelect,
}: AvatarProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const px = sizes[size];

  return (
    <Box
      className={className}
      onClick={onClick}
      sx={{
        position: "relative",
        display: "flex",
        flexShrink: 0,
        width: px,
        height: px,
        borderRadius: "50%",
        bgcolor: tokens.color.brandBlue,
        cursor: "pointer",
        "&:hover .ds-avatar-edit": { opacity: 1 },
      }}
    >
      <Box
        component="img"
        src={src || undefined}
        alt={alt ?? ""}
        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
          if (fallbackSrc) e.currentTarget.src = fallbackSrc;
        }}
        sx={{ m: "auto", width: px, height: px, borderRadius: "50%", border: 0, outline: 0, objectFit: "cover" }}
      />
      {editable && (
        <>
          <input
            ref={fileRef}
            type="file"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onFileSelect?.(file);
            }}
          />
          <Box
            className="ds-avatar-edit"
            onClick={() => fileRef.current?.click()}
            sx={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "calc(100% - 4px)",
              height: "calc(100% - 4px)",
              borderRadius: "50%",
              bgcolor: "rgba(0,0,0,0.31)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0,
              transition: "opacity 100ms ease-in-out",
            }}
          >
            {editIcon}
          </Box>
        </>
      )}
    </Box>
  );
}
