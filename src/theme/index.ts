import { lightTheme, darkTheme, palette } from './colors';

export const theme = {
  light: lightTheme,
  dark: darkTheme,
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  borderRadius: {
    s: 4,
    m: 8,
    l: 12,
    xl: 20,
  }
};

export type Theme = typeof lightTheme;
export { palette, lightTheme, darkTheme };