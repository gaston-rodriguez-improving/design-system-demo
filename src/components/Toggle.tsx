"use client";

import Switch from "@mui/material/Switch";
import React from "react";
import { tokens } from "../theme/tokens";

export interface ToggleProps {
  id?: string;
  className?: string;
  value?: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
  ariaLabel?: string;
}

export function Toggle({
  id,
  className,
  value,
  onChange,
  disabled,
  ariaLabel,
}: ToggleProps) {
  return (
    <Switch
      id={id}
      className={className}
      checked={!!value}
      disabled={disabled}
      onChange={(_, checked) => onChange?.(checked)}
      slotProps={{ input: { "aria-label": ariaLabel } }}
      sx={{
        width: 44,
        height: 24,
        minWidth: 44,
        p: 0,
        borderRadius: "15px",
        overflow: "hidden",
        opacity: disabled ? 0.6 : 1,
        "& .MuiSwitch-switchBase": {
          p: "2px",
          "&.Mui-checked": {
            transform: "translateX(20px)",
            color: tokens.color.white,
            "& + .MuiSwitch-track": {
              backgroundColor: tokens.color.brandGreen,
              opacity: 1,
            },
          },
        },
        "& .MuiSwitch-thumb": {
          width: 20,
          height: 20,
          boxShadow: "none",
          backgroundColor: tokens.color.white,
        },
        "& .MuiSwitch-track": {
          borderRadius: "15px",
          backgroundColor: tokens.color.toggleOff,
          opacity: 1,
        },
        "&:has(:focus-visible)": {
          outline: `2px solid ${tokens.color.brandBlue}`,
          outlineOffset: 2,
        },
      }}
    />
  );
}
