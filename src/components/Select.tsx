"use client";

import MenuItem from "@mui/material/MenuItem";
import MuiSelect from "@mui/material/Select";
import React from "react";
import { tokens } from "../theme/tokens";

export interface SelectOption {
  value: string;
  label: React.ReactNode;
}

export interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
  disabled?: boolean;
  "aria-label"?: string;
  "data-testid"?: string;
}

/** Compact dropdown. `label` can be any node (e.g. a flag plus a name). */
export function Select({
  value,
  onChange,
  options,
  className,
  disabled,
  "aria-label": ariaLabel,
  "data-testid": testId,
}: SelectProps) {
  return (
    <MuiSelect
      value={options.some((o) => o.value === value) ? value : ""}
      onChange={(e) => onChange(String(e.target.value))}
      className={className}
      disabled={disabled}
      displayEmpty
      renderValue={(v) => options.find((o) => o.value === v)?.label}
      inputProps={{ "aria-label": ariaLabel, "data-testid": testId }}
      MenuProps={{
        sx: { zIndex: tokens.zIndex.modal + 1 },
        slotProps: {
          paper: {
            sx: {
              maxHeight: 300,
              bgcolor: "rgba(246,245,245,0.9)",
              borderRadius: `${tokens.radius.card}px`,
              boxShadow: tokens.shadow.card,
            },
          },
        },
      }}
      sx={{
        width: "100%",
        height: 34,
        fontSize: 14,
        color: tokens.color.darkNavy,
        bgcolor: tokens.surface.cardBody,
        borderRadius: `${tokens.radius.input}px`,
        "& .MuiSelect-select": { display: "flex", alignItems: "center", gap: "4px", py: 0, pl: "2px", minHeight: 0 },
        "& .MuiOutlinedInput-notchedOutline": { borderColor: "#233042" },
        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#233042" },
        "& .MuiSelect-icon": { display: "none" },
      }}
    >
      {options.map((o) => (
        <MenuItem key={o.value} value={o.value} sx={{ fontSize: 14, gap: "4px", py: "2px", px: "2px", minHeight: 0 }}>
          {o.label}
        </MenuItem>
      ))}
    </MuiSelect>
  );
}
