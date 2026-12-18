"use client";

import InfoOutlined from "@mui/icons-material/InfoOutlined";
import Alert from "@mui/material/Alert";
import React from "react";
import { tokens } from "../theme/tokens";

export interface WarningProps {
  offset?: boolean;
  className?: string;
  iconClassName?: string;
}

export function Warning({
  className,
  iconClassName,
  children,
}: React.PropsWithChildren<WarningProps>) {
  return (
    <Alert
      severity="info"
      variant="standard"
      className={className}
      icon={<InfoOutlined className={iconClassName} fontSize="small" />}
      sx={{
        m: 0,
        p: "12px",
        borderRadius: 0,
        bgcolor: tokens.surface.warningBg,
        color: tokens.color.darkNavy,
        fontSize: "inherit",
        "& .MuiAlert-icon": { mr: "12px", p: 0, color: "#03203E", alignItems: "center" },
        "& .MuiAlert-message": { p: 0 },
        "& a": { color: tokens.color.darkNavy, textDecoration: "underline" },
      }}
    >
      {children}
    </Alert>
  );
}
