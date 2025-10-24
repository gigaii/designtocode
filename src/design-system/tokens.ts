export const colors = {
  primary: "#705BFF",
  onPrimary: "#FFFFFF",
  primaryContainer: "#C7C9E9",
  onPrimaryContainer: "#1C1E47",
  surface: "#FFFFFF",
  onSurface: "#1A1A1A",
  surfaceVariant: "#F5F6FA",
  outline: "#DADCE0",
  error: "#D93025",
  onError: "#FFFFFF",
  success: "#1E8E3E",
};

export const radii = { sm: 8, md: 12, lg: 16, pill: 999 };

export const spacing = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24 };

export const typography = {
  label:  { fontSize: 16, fontWeight: "600" as const, letterSpacing: 0.2 },
  body:   { fontSize: 15, fontWeight: "400" as const, lineHeight: 20 },
  title:  { fontSize: 20, fontWeight: "700" as const, letterSpacing: 0.3 },
  caption:{ fontSize: 12, fontWeight: "500" as const, letterSpacing: 0.2 },
};

export const elevation = {
  level1: { shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  level2: { shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
};
