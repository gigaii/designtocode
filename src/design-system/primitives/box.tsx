import React from "react";
import { View, ViewProps } from "react-native";
export default function Box({ style, ...rest }: ViewProps) {
  return <View style={style} {...rest} />;
}
