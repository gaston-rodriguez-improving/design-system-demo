"use client";

import ChevronRight from "@mui/icons-material/ChevronRight";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import React from "react";

export interface CollapsableProps {
  className?: string;
  title: string;
}

/** Accordion row. Children mount lazily, only once opened. */
export function Collapsable({
  className,
  title,
  children,
}: React.PropsWithChildren<CollapsableProps>) {
  const [open, setOpen] = React.useState(false);

  return (
    <Box
      className={className}
      sx={{ "& + &": { borderTop: "1px solid rgba(31,39,64,0.31)" } }}
    >
      <ButtonBase
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        sx={{
          display: "flex",
          width: "100%",
          height: 44,
          justifyContent: "space-between",
          fontSize: 18,
          fontWeight: 700,
          textAlign: "left",
          fontFamily: "inherit",
        }}
      >
        {title}
        {open ? <ExpandMore /> : <ChevronRight />}
      </ButtonBase>
      {open && <Box sx={{ mb: "12px" }}>{children}</Box>}
    </Box>
  );
}

export function CollapsableContainer({ children }: React.PropsWithChildren) {
  return <div>{children}</div>;
}
