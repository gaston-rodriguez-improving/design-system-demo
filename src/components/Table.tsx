"use client";

import MuiTable from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import React from "react";
import { tokens } from "../theme/tokens";

export type TableColumn<T> = {
  header?: string;
  accesor: (row: T, index: number, arr: T[]) => React.ReactNode;
  align?: "LEFT" | "CENTER" | "RIGHT";
  width?: string;
  bold?: boolean;
  slim?: boolean;
  /** Hidden below the `lg` breakpoint (1024px). */
  hideInMobile?: boolean;
};

export interface TableProps<T> {
  className?: string;
  columns: TableColumn<T>[];
  data: T[];
  stripped?: boolean;
  /** Dark-navy header with top-rounded corners. */
  dark?: boolean;
  onRowClick?: (row: T) => void;
  clickable?: boolean | ((row: T) => boolean);
}

const align = { LEFT: "left", CENTER: "center", RIGHT: "right" } as const;
const hideBelowLg = { display: { xs: "none", lg: "table-cell" } } as const;

export function Table<T>({
  className,
  columns,
  data,
  stripped,
  dark,
  onRowClick,
  clickable,
}: TableProps<T>) {
  const hasHeaders = columns.some((c) => c.header);
  const isClickable = (row: T) =>
    !!clickable && (typeof clickable === "boolean" || clickable(row));
  const last = columns.length - 1;
  const { color, surface } = tokens;

  return (
    <MuiTable className={className} sx={{ width: "100%", borderCollapse: "collapse" }}>
      {hasHeaders && (
        <TableHead sx={{ bgcolor: dark ? undefined : surface.tableHeaderBg }}>
          <TableRow
            sx={dark ? { bgcolor: color.darkNavy } : undefined}
          >
            {columns.map((col, i) => (
              <TableCell
                key={i}
                component="th"
                scope="col"
                align={col.align ? align[col.align] : "left"}
                sx={{
                  width: col.width,
                  border: 0,
                  fontSize: { xs: 14, sm: 20 },
                  fontWeight: dark || col.bold ? 700 : 600,
                  color: dark ? color.white : color.darkNavy,
                  whiteSpace: dark ? "nowrap" : undefined,
                  ...(dark
                    ? { px: { xs: "8px", sm: "16px" }, py: "10px" }
                    : { height: 55, px: "12px", py: "6px" }),
                  ...(dark && i === 0 ? { borderTopLeftRadius: 8 } : {}),
                  ...(dark && i === last ? { borderTopRightRadius: 8 } : {}),
                  ...(col.hideInMobile ? hideBelowLg : {}),
                }}
              >
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
      )}
      <TableBody>
        {data.map((row, index, arr) => {
          const rowClickable = isClickable(row);
          const stripe = dark
            ? stripped && index % 2 === 1
              ? surface.tableStripeStrong
              : undefined
            : stripped && index % 2 === 0
              ? surface.tableStripe
              : undefined;
          return (
            <TableRow
              key={index}
              hover={rowClickable}
              tabIndex={rowClickable ? 0 : undefined}
              role={rowClickable ? "button" : undefined}
              onClick={() => rowClickable && onRowClick?.(row)}
              onKeyDown={(e) => {
                if (!rowClickable) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onRowClick?.(row);
                }
              }}
              sx={{
                height: dark ? undefined : 55,
                bgcolor: stripe,
                ...(rowClickable
                  ? { cursor: "pointer", "&:hover": { bgcolor: surface.tableStripe } }
                  : {}),
              }}
            >
              {columns.map((col, c) => (
                <TableCell
                  key={c}
                  align={col.align ? align[col.align] : "left"}
                  sx={{
                    border: 0,
                    color: color.darkNavy,
                    fontSize: { xs: 14, sm: 20 },
                    fontWeight: col.bold ? 700 : undefined,
                    ...(dark
                      ? { px: { xs: "8px", sm: "16px" }, py: "12px" }
                      : { px: "12px", py: "6px" }),
                    ...(col.hideInMobile ? hideBelowLg : {}),
                  }}
                >
                  {col.accesor(row, index, arr)}
                </TableCell>
              ))}
            </TableRow>
          );
        })}
      </TableBody>
    </MuiTable>
  );
}
