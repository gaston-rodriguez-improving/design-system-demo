"use client";

import { ThemeProvider } from "@mui/material/styles";
import React from "react";
import { createDsTheme, type CreateDsThemeOptions } from "./theme";

/**
 * Wrap the app once, near the root. Supplies the MUI theme built from the
 * design tokens. Pass `linkComponent={NextLink}` in Next.js apps so button
 * `href`s use client-side navigation.
 */
export function DesignSystemProvider({
  children,
  linkComponent,
}: React.PropsWithChildren<CreateDsThemeOptions>) {
  const theme = React.useMemo(
    () => createDsTheme({ linkComponent }),
    [linkComponent],
  );
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
