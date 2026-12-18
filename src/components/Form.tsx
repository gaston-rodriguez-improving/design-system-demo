"use client";

import Box from "@mui/material/Box";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import React from "react";
import { tokens } from "../theme/tokens";
import { Toggle } from "./Toggle";

type WithClass = { className?: string };

export function Form({ className, children }: React.PropsWithChildren<WithClass>) {
  return (
    <Box className={className} sx={{ display: "flex", flexWrap: "wrap" }}>
      {children}
    </Box>
  );
}

/** Half-width column on `lg`+, full width below. */
export function FormSection({ className, children }: React.PropsWithChildren<WithClass>) {
  return (
    <Box
      className={className}
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignContent: "flex-start",
        flex: { xs: "100%", lg: "50%" },
        width: { xs: "100%", lg: "50%" },
      }}
    >
      {children}
    </Box>
  );
}

export function FormSectionTitle({ className, children }: React.PropsWithChildren<WithClass>) {
  return (
    <Box
      className={className}
      sx={{
        width: "100%",
        flex: "100%",
        py: "0.2em",
        textAlign: "center",
        fontSize: 20,
        bgcolor: tokens.surface.sectionTitleBg,
      }}
    >
      {children}
    </Box>
  );
}

export function FormSectionContent({ className, children }: React.PropsWithChildren<WithClass>) {
  return (
    <Box className={className} sx={{ width: "100%", p: "12px 16px" }}>
      {children}
    </Box>
  );
}

export function FormFooter({ className, children }: React.PropsWithChildren<WithClass>) {
  return (
    <Box
      className={className}
      sx={{
        display: "flex",
        width: "100%",
        flex: "100%",
        p: 2,
        alignItems: "center",
        justifyContent: "flex-end",
        textAlign: "right",
      }}
    >
      {children}
    </Box>
  );
}

export function FormError({ className, children }: React.PropsWithChildren<WithClass>) {
  return (
    <Box className={className} sx={{ px: 3, textAlign: "right", color: tokens.color.danger }}>
      {children}
    </Box>
  );
}

export type FormInputProps = WithClass & {
  label?: string;
  legend?: React.ReactNode;
  inline?: boolean;
  error?: string;
} & (
    | { type: "number"; value?: number; onChange?: (value: number) => void }
    | {
        type: "string";
        value?: string;
        placeholder?: string;
        inputType?: string;
        onChange?: (value: string) => void;
      }
    | { type: "boolean"; value?: boolean; onChange?: (value: boolean) => void }
  );

const inputSx = {
  width: "100%",
  bgcolor: tokens.color.white,
  color: tokens.color.darkNavy,
  fontSize: 15,
  borderRadius: `${tokens.radius.input}px`,
  "& .MuiOutlinedInput-input": { boxSizing: "border-box", height: "auto", px: "10px", py: "8px" },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: tokens.color.neutralGray },
  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: tokens.color.neutralGray },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: tokens.color.brandBlue,
    borderWidth: 1,
  },
  "&.Mui-error .MuiOutlinedInput-notchedOutline": { borderColor: tokens.color.danger },
} as const;

export function FormInput(props: React.PropsWithChildren<FormInputProps>) {
  const inputId = React.useId();
  const errorId = props.error ? `${inputId}-error` : undefined;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    if (props.type === "string") props.onChange?.(value);
    else if (props.type === "number") props.onChange?.(value ? parseInt(value, 10) : 0);
  };

  const a11y = { "aria-invalid": !!props.error, "aria-describedby": errorId };

  return (
    <Box
      className={props.className}
      sx={{
        position: "relative",
        width: "100%",
        mb: "2.5em",
        ...(props.inline ? { display: "flex", flexWrap: "wrap" } : {}),
      }}
    >
      {props.label && (
        <FormLabel
          htmlFor={inputId}
          sx={{
            display: "flex",
            mb: props.inline ? 0 : "6px",
            alignItems: props.inline ? "center" : undefined,
            fontSize: 18,
            color: tokens.color.brandBlue,
            "&.Mui-focused": { color: tokens.color.brandBlue },
          }}
        >
          {props.label}
        </FormLabel>
      )}
      <Box
        sx={{
          width: "100%",
          ...(props.inline ? { width: "max-content", ml: "auto", display: "flex" } : {}),
        }}
      >
        {props.type === "boolean" && (
          <Toggle
            id={inputId}
            ariaLabel={props.label}
            value={props.value}
            onChange={props.onChange}
          />
        )}
        {props.type === "string" && (
          <OutlinedInput
            id={inputId}
            type={props.inputType ?? "text"}
            placeholder={props.placeholder}
            value={props.value}
            onChange={handleChange}
            error={!!props.error}
            inputProps={a11y}
            sx={inputSx}
          />
        )}
        {props.type === "number" && (
          <OutlinedInput
            id={inputId}
            type="number"
            value={props.value}
            onChange={handleChange}
            error={!!props.error}
            inputProps={a11y}
            sx={{
              ...inputSx,
              width: "auto",
              maxWidth: 60,
              "& .MuiOutlinedInput-input": { boxSizing: "border-box", height: "auto", px: "10px", py: "8px", textAlign: "right" },
            }}
          />
        )}
        {props.error && (
          <FormHelperText
            id={errorId}
            role="alert"
            sx={{ position: "absolute", top: "100%", m: 0, fontSize: 12, color: tokens.color.danger }}
          >
            {props.error}
          </FormHelperText>
        )}
      </Box>
      {props.legend && (
        <Box
          sx={{
            flex: "100%",
            width: "80%",
            fontSize: 14,
            color: tokens.surface.formLegend,
            position: { xs: "static", lg: "absolute" },
            top: { lg: "90%" },
          }}
        >
          {props.legend}
        </Box>
      )}
    </Box>
  );
}
