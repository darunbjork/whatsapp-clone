export const palette = {
  greenPrimary: '#25D366',
  greenDark: '#075E54',
  greenLight: '#DCF8C6',
  blueInfo: '#34B7F1',
  white: '#FFFFFF',
  black: '#000000',
  gray1: '#128C7E',
  gray2: '#F0F2F5', // * Light mode background
  gray3: '#8696A0', // * Secondary text
  gray4: '#667781', // ! Icons
  darkBg: '#111B21', // ? WhatsApp Dark Mode background
  darkSurface: '#202C33', // ! Dark mode message list bg
  danger: '#EF4444',
};

export const lightTheme = {
  background: palette.white,
  surface: palette.gray2,
  text: palette.black,
  textSecondary: palette.gray4,
  primary: palette.greenDark,
  accent: palette.greenPrimary,
  border: '#E9EDEF',
  icon: palette.gray4,
  bubbleSent: palette.greenLight,
  bubbleReceived: palette.white,
};

export const darkTheme = {
  background: palette.darkBg,
  surface: palette.darkSurface,
  text: '#E9EDEF',
  textSecondary: palette.gray3,
  primary: palette.greenPrimary,
  accent: palette.greenPrimary,
  border: '#222D34',
  icon: palette.gray3,
  bubbleSent: '#054740',
  bubbleReceived: palette.darkSurface,
};