import { createTheme, type Theme } from "@mui/material/styles";
import type { ElementType } from "react";
import { tokens, type Tokens } from "./tokens";

declare module "@mui/material/styles" {
  interface Theme {
    ds: Tokens;
  }
  interface ThemeOptions {
    ds?: Tokens;
  }
}

export interface CreateDsThemeOptions {
  /**
   * Component used for `href` navigation in buttons (e.g. `next/link`).
   * Defaults to a plain `<a>`.
   */
  linkComponent?: ElementType;
}

export function createDsTheme(options: CreateDsThemeOptions = {}): Theme {
  const { color, surface, radius, shadow } = tokens;

  return createTheme({
    ds: tokens,
    breakpoints: { values: { ...tokens.breakpoints } },
    palette: {
      primary: { main: color.accentYellow, contrastText: color.darkNavy },
      secondary: { main: color.brandLightBlue, contrastText: color.white },
      error: { main: color.danger, contrastText: color.darkNavy },
      success: { main: color.brandGreen, contrastText: color.darkNavy },
      info: { main: color.brandBlue, contrastText: color.white },
      text: { primary: color.darkNavy },
      background: { default: color.brandBlue, paper: surface.cardBody },
    },
    shape: { borderRadius: radius.card },
    typography: {
      fontFamily: tokens.fontFamily,
      button: { textTransform: "none", fontWeight: 700, fontSize: 20 },
    },
    components: {
      ...(options.linkComponent
        ? { MuiButtonBase: { defaultProps: { LinkComponent: options.linkComponent } } }
        : {}),
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
      MuiDialog: {
        styleOverrides: {
          paper: { borderRadius: radius.card, boxShadow: shadow.card },
        },
      },
    },
  });
}
