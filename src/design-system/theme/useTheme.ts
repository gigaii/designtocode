import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";

// This hook lets you access all tokens (colors, spacing, typography, etc.)
export const useTheme = () => {
  return useContext(ThemeContext);
};
