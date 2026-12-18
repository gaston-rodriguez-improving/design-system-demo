"use client";

import InputBase from "@mui/material/InputBase";
import React from "react";
import { tokens } from "../theme/tokens";

export type TextInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "className" | "size"> & {
  /** Applied to the bordered wrapper: use it for width, margin, padding, colors. */
  className?: string;
  invalid?: boolean;
  [dataAttr: `data-${string}`]: string | number | boolean | undefined;
};

/** Single-line text field. Every native input attribute is forwarded to the `<input>`. */
export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { className, invalid, ...input },
  ref,
) {
  return (
    <InputBase
      className={className}
      inputRef={ref}
      inputProps={{ "aria-invalid": invalid || undefined, ...input }}
      sx={{
        width: "100%",
        px: "10px",
        py: "8px",
        bgcolor: tokens.color.white,
        color: tokens.color.darkNavy,
        fontSize: 15,
        lineHeight: 1.4,
        border: `1px solid ${invalid ? tokens.color.danger : tokens.color.neutralGray}`,
        borderRadius: `${tokens.radius.input}px`,
        "&.Mui-focused": { borderColor: tokens.color.brandBlue },
        "& input": { p: 0, height: "auto", font: "inherit", color: "inherit" },
      }}
    />
  );
});
