"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import React from "react";
import { tokens } from "../theme/tokens";

export interface SegmentedOption<V extends string> {
  value: V;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps<V extends string> {
  options: SegmentedOption<V>[];
  value: V;
  onChange: (value: V) => void;
  className?: string;
}

/** Pill group where exactly one option is selected (e.g. List / Stats). */
export function SegmentedControl<V extends string>({
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<V>) {
  return (
    <Box
      role="group"
      className={className}
      sx={{
        display: "inline-flex",
        p: "4px",
        borderRadius: `${tokens.radius.button}px`,
        bgcolor: "rgba(255,255,255,0.8)",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}
    >
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <ButtonBase
            key={o.value}
            disabled={o.disabled}
            aria-pressed={selected}
            onClick={() => onChange(o.value)}
            sx={{
              px: "16px",
              py: "8px",
              borderRadius: `${tokens.radius.button}px`,
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 600,
              transition: "all 150ms",
              bgcolor: selected ? tokens.color.darkNavy : "transparent",
              color: selected ? tokens.color.white : tokens.color.darkNavy,
              "&:hover": { bgcolor: selected ? tokens.color.darkNavy : "rgba(0,25,44,0.05)" },
            }}
          >
            {o.label}
          </ButtonBase>
        );
      })}
    </Box>
  );
}
