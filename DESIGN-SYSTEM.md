# @demo/design-system

Material UI based design system for the Prode app. Every component keeps the
**name and prop API of the app primitive it replaces**, so adopting it is a
re-export, not a rewrite. Visual values (colors, radii, sizes, breakpoints)
come from the app's existing theme, so the UI looks the same.

## Rules for anyone (human or agent) building UI

1. Import only from `@demo/design-system`. Never import `@mui/material` directly in app code.
2. Use a component below before writing custom markup. Only if none fits, compose from these or ask.
3. Colors, radii and shadows come from `tokens` (or the theme). No raw hex in app code.
4. Every component accepts `className`, so Tailwind utilities for layout (margin, width, grid) still work.
   MUI styles live in a CSS layer below Tailwind's `utilities`, so utilities win.
5. Gameplay colors (`tokens.semantic.*`: correct / winner / wrong) must never change.

## Setup

```tsx
// client component, once near the root
import NextLink from "next/link";
import { DesignSystemProvider } from "@demo/design-system";

<DesignSystemProvider linkComponent={NextLink}>{children}</DesignSystemProvider>
```

Tailwind v4 + MUI need layer ordering. In `globals.css`, before `@import "tailwindcss"`:

```css
@layer theme, base, mui, components, utilities;
```

and in Next.js wrap the tree with `<AppRouterCacheProvider options={{ enableCssLayer: true }}>`
from `@mui/material-nextjs/v15-appRouter` (use the `v16-appRouter` entry on Next 16).

## Tokens

| Group | Token | Value |
|---|---|---|
| color | `brandBlue` | `#005596` (info, labels) |
| color | `brandLightBlue` | `#4597D3` (secondary buttons) |
| color | `brandGreen` | `#5BC2A7` (card header, toggle on) |
| color | `accentYellow` | `#FFCA30` (primary buttons) |
| color | `accentCta` | `#F5BB41` |
| color | `darkNavy` | `#00192C` (text, modal header) |
| color | `neutralGray` | `#A7A8A9` (input border) |
| color | `danger` | `#E02045` |
| color | `toggleOff` | `#CD5367` |
| surface | `cardBody` / `tableHeaderBg` / `sectionTitleBg` / `warningBg` | `#FFF` / `#E8F4F1` / `#E8F4F1` / `#F6F5F5` |
| semantic | `correct` / `winner` / `wrong` | `#309E3A` / `#0093DD` / `#F9AA51` |
| radius | `card` / `input` / `button` | 8px |
| breakpoints | `sm` `md` `lg` `xl` | 640 / 768 / 1024 / 1280 (same as Tailwind) |
| font | `fontFamily` | Poppins via `--font-poppins` |

## Components

Machine-readable version: [`components.json`](./components.json).

### Actions
- **Button** `{ href?, onClick?, disabled?, variant?: "primary"|"secondary"|"transparent"|"outline"|"danger", invert?, className? }`
  Default look is yellow/navy. `invert` = transparent with colored outline for dark backgrounds. With `href` it renders a link (client navigation when `linkComponent` is set).
- **ButtonIcon** `{ onClick?, big?, className? }` Round 40px (60px `big`) icon holder; interactive only when `onClick` is set.

- **PlainButton** `{ onClick?, href?, ariaLabel?, className? }` Unstyled but accessible button/link wrapper. Use around avatars, icons or text (needs `ariaLabel` when icon-only). Style via `className`.
- **SegmentedControl** `{ options: {value,label}[], value, onChange }` pill group with one selected option (List / Stats).
- **SocialButton** `{ icon, size?: "large"|"small", onClick }` white "Sign in with …" provider button.
- `Button` also takes `size="small"` (13px toolbar button; with `invert` on dark bars), `variant="light"` (white with navy border) and passes `data-*` / `aria-*` / `type` through.

### Inputs and forms
- **TextInput** `{ value, onChange, placeholder, type, className, invalid, …native input props }` standalone single-line field. `className` styles the bordered wrapper; `data-testid` and other attributes reach the `<input>`.
- **ScoreInput** `{ value|defaultValue, onChange, onBlur, min, max, disabled, tabIndex, className }` small centered number box for match scores (no spinner arrows). Size and status colours come from `className`.
- **Select** `{ value, onChange(value), options: {value, label: ReactNode}[] }` compact dropdown; labels can contain flags etc.
- **Form** > **FormSection** (half width on `lg`+) > **FormSectionTitle** + **FormSectionContent** > **FormInput**; **FormFooter** for actions; **FormError** for form-level errors.
- **FormInput** discriminated by `type`:
  - `"string"` `{ value, onChange(string), placeholder?, inputType? }`
  - `"number"` `{ value, onChange(number) }` (narrow, right aligned)
  - `"boolean"` `{ value, onChange(boolean) }` (renders Toggle)
  - common: `label?`, `legend?` (helper text), `inline?` (label and control on one row), `error?` (message, announced with `role="alert"`).
- **Toggle** `{ value, onChange(boolean), disabled?, ariaLabel?, id? }`

### Page shell
- **PageLayout** `{ dark?, backgroundImage? }` full-height gradient page (marked `data-page-layout`); **PageHeader** translucent top bar; **PageFooter** `{ dark? }` gradient bottom bar.
- **WelcomeBar** `{ logo?, title, subtitle?, children? }` top greeting bar with a right-hand actions area.
- **SectionHeader** `{ title, variant?, sticky?, gridArea?, noMarginTop?, noMarginBottom? }` title bar whose children are the actions on the right.
- **FullScreenDialog** `{ open?, onClose?, label }` full-viewport blue overlay (mobile menu).
- **Avatar** `{ src, size?: "small"|"medium"|"large", fallbackSrc?, editable?, editIcon?, onFileSelect?(File) }` round user picture, optionally replaceable.

### Containers and layout
- **Card** `{ title?, gridArea?, className? }` white surface, 8px radius, green title bar when `title` is set. Compose with **CardContent** and **CardFooter**.
- **Container** `{ direction?: "COL"|"ROW", full?, narrow?, noPadding? }` centered page section (90% wide; `narrow` = max 560px).
- **Collapsable** `{ title }` accordion row (children mount on first open); wrap several in **CollapsableContainer**.

### Data display and feedback
- **Table<T>** `{ columns, data, stripped?, dark?, fixed?, clickable?, onRowClick?, rowProps?, rowClassName? }`
  column: `{ header?: ReactNode, accesor(row, index, arr), align?: "LEFT"|"CENTER"|"RIGHT", width?, bold?, hideInMobile?, ellipsis?, headerClassName?, cellClassName? }`.
  `fixed` = fixed table layout (use with `ellipsis` and header widths); `rowProps` adds attributes such as `data-testid` to a row.
  `dark` = navy header with rounded top corners. Clickable rows are keyboard accessible.
- **Warning** `{ iconClassName? }` info banner (grey surface, info icon).
- **Modal** `{ title, onClose?, className?, headerClassName? }` always open; mount to show, unmount to hide. Without `onClose` it cannot be dismissed by the user.

## Not in the design system (stay in the app)
Domain composition (which buttons the header shows, match cards, ranking rows, share buttons, i18n copy) and the SVG icon set. The app builds those from the components above; they contain no raw `<button>`, `<input>` or `<table>`.

Server components cannot pass functions (like `Table` `accesor`) to DS components. Put such tables in a small `'use client'` component.

## Adding a component
1. Create `src/components/<Name>.tsx` (`"use client"`, MUI + `tokens` only, accept `className`).
2. Export it from `src/index.ts`.
3. Document it here and in `components.json`.
