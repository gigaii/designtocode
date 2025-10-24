import React from "react";
import { ActivityIndicator, Pressable, PressableProps, TextStyle, ViewStyle } from "react-native";
import { useTheme } from "../../theme/useTheme";
import DS_Text from "../../primitives/DS_Text";
import { sx } from "../../utils/style";

type Variant = "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

export type ButtonProps = Omit<PressableProps, "style"> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  left?: React.ReactNode;
  right?: React.ReactNode;
  label?: string;
  style?: ViewStyle | ViewStyle[];
  labelStyle?: TextStyle;
  children?: React.ReactNode;
};

export default function Button({
  variant = "solid",
  size = "md",
  loading = false,
  disabled = false,
  left,
  right,
  label,
  style,
  labelStyle,
  children,
  ...rest
}: ButtonProps) {
  const { colors, spacing, radii } = useTheme();

  const paddings: Record<Size, { py: number; px: number; gap: number; font: number }> = {
    sm: { py: spacing.xs, px: spacing.sm, gap: 8,  font: 14 },
    md: { py: spacing.sm, px: spacing.md, gap: 10, font: 16 },
    lg: { py: spacing.md, px: spacing.lg, gap: 12, font: 18 },
  };

  const base: ViewStyle = {
    borderRadius: radii.sm,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: paddings[size].gap,
    opacity: disabled ? 0.6 : 1,
  };

  const solid: ViewStyle = { backgroundColor: colors.primary };
  const outline: ViewStyle = { backgroundColor: "transparent", borderWidth: 1, borderColor: colors.outline };
  const ghost: ViewStyle = { backgroundColor: "transparent" };

  const variantStyle = variant === "solid" ? solid : variant === "outline" ? outline : ghost;
  const labelColor = variant === "solid" ? colors.onPrimary : colors.onSurface;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      android_ripple={{ color: "#00000010" }}
      style={sx(base, variantStyle, { paddingVertical: paddings[size].py, paddingHorizontal: paddings[size].px }, style)}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={labelColor} />
      ) : (
        <>
          {left}
          <DS_Text style={[{ color: labelColor, fontSize: paddings[size].font }, labelStyle]}>
            {children ?? label}
          </DS_Text>
          {right}
        </>
      )}
    </Pressable>
  );
}
