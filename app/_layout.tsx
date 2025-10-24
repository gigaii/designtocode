import { Stack } from 'expo-router';
import { ThemeProvider } from '../src/design-system/theme/ThemeProvider';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack />
    </ThemeProvider>
  );
}
