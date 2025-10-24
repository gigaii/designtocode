import React, { createContext } from "react";
import { colors, radii, spacing, typography, elevation } from "../tokens";

export type Theme = {
  colors: typeof colors;
  radii: typeof radii;
  spacing: typeof spacing;
  typography: typeof typography;
  elevation: typeof elevation;
  mode: "light" | "dark";
};

export const ThemeContext = createContext<Theme>({
  colors, radii, spacing, typography, elevation, mode: "light",
});

export const ThemeProvider: React.FC<React.PropsWithChildren<{ mode?: "light" | "dark" }>> = ({
  children,
  mode = "light",
}) => {
  return (
    <ThemeContext.Provider value={{ colors, radii, spacing, typography, elevation, mode }}>
      {children}
    </ThemeContext.Provider>
  );
};
