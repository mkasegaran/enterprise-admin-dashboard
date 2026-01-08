"use client";

import { Button } from "../ui/button";
import { useDirection } from "../../providers/DirectionProvider";
import { useTheme } from "../../providers/ThemeProvider";

export function HeaderActions() {
  const { direction, toggleDirection } = useDirection();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={toggleDirection}>
        {direction === "rtl" ? "LTR" : "RTL"}
      </Button>

      <Button variant="outline" size="sm" onClick={toggleTheme}>
        {theme === "light" ? "Dark" : "Light"}
      </Button>
    </div>
  );
}
