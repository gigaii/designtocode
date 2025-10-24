import { ViewStyle, TextStyle, ImageStyle } from 'react-native';

type Style = ViewStyle | TextStyle | ImageStyle;

export function sx(...styles: (Style | Style[])[]): Style[] {
  return styles.flat();
}