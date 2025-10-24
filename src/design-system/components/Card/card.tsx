import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../../theme/useTheme';

const Card = (props: ViewProps) => {
  const { colors, radii, spacing } = useTheme();

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: radii.md,
        padding: spacing.md,
        ...props.style,
      }}
      {...props}
    />
  );
};

export default Card;