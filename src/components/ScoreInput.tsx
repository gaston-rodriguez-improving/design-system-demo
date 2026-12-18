"use client";

import InputBase from "@mui/material/InputBase";
import React from "react";
import { tokens } from "../theme/tokens";

export type ScoreInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "className" | "type" | "size"
> & {
  /** Sizing and colours for the box (e.g. `w-[34px] h-[34px] bg-correct`). */
  className?: string;
  [dataAttr: `data-${string}`]: string | number | boolean | undefined;
};

/** Small centered numeric box for match scores. No spinner arrows. */
export const ScoreInput = React.forwardRef<HTMLInputElement, ScoreInputProps>(function ScoreInput(
  { className, ...input },
  ref,
) {
  return (
    <InputBase
      className={className}
      inputRef={ref}
      inputProps={{ type: "number", inputMode: "decimal", ...input }}
      sx={{
        display: "inline-flex",
        boxSizing: "border-box",
        width: 34,
        height: 34,
        fontSize: 17,
        color: tokens.color.darkNavy,
        border: `1px solid ${tokens.color.neutralGray}`,
        borderRadius: "6px",
        "&.Mui-disabled": { opacity: 0.8, WebkitTextFillColor: "currentcolor" },
        "& input": {
          p: 0,
          height: "100%",
          textAlign: "center",
          font: "inherit",
          color: "inherit",
          MozAppearance: "textfield",
          "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
            WebkitAppearance: "none",
            margin: 0,
          },
        },
      }}
    />
  );
});
