/**
 * Design tokens. Values mirror the Prode app's existing Tailwind theme
 * (src/styles/globals.css) so swapping the primitives for the MUI versions
 * does not change the look of the app.
 */
export const tokens = {
  color: {
    brandBlue: "#005596",
    brandLightBlue: "#4597D3",
    brandGreen: "#5BC2A7",
    accentYellow: "#FFCA30",
    accentCta: "#F5BB41",
    darkNavy: "#00192C",
    neutralGray: "#A7A8A9",
    danger: "#E02045",
    toggleOff: "#CD5367",
    white: "#FFFFFF",
  },
  surface: {
    cardBody: "#FFFFFF",
    tableHeaderBg: "#E8F4F1",
    sectionTitleBg: "#E8F4F1",
    warningBg: "#F6F5F5",
    modalOverlay: "rgba(0, 25, 44, 0.5)",
    tableStripe: "rgba(0, 0, 0, 0.04)",
    tableStripeStrong: "rgba(0, 0, 0, 0.09)",
    formLegend: "rgba(0, 25, 44, 0.6)",
  },
  /** Gameplay semantics: never change these in a rebrand. */
  semantic: {
    correct: "#309E3A",
    winner: "#0093DD",
    wrong: "#F9AA51",
  },
  radius: { card: 8, input: 8, button: 8 },
  shadow: { card: "0px 9px 28px rgba(0, 0, 0, 0.05)" },
  /** Same breakpoints as the app's Tailwind setup (sm 640, md 768, lg 1024, xl 1280). */
  breakpoints: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 },
  zIndex: { modal: 999999 },
  fontFamily: 'var(--font-poppins), "Poppins", system-ui, sans-serif',
} as const;

export type Tokens = typeof tokens;
