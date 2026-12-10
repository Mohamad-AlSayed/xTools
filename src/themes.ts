import type { GlobalThemeOverrides } from 'naive-ui';

export const lightThemeOverrides: GlobalThemeOverrides = {
  Menu: {
    itemHeight: '32px',
  },

  common: {
    primaryColor: '#9F7E2DFF',
    primaryColorHover: '#B18B40FF',
    primaryColorPressed: '#7E6322FF',
    primaryColorSuppl: '#B18B40FF',
  },

  Layout: { color: '#f5f3ee' },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px' },
    },
  },
};

export const darkThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#D4AF60FF',
    primaryColorHover: '#ECD598FF',
    primaryColorPressed: '#B18B40FF',
    primaryColorSuppl: '#ECD598FF',
    textColorBase: '#EEECE6',
    textColor1: '#F2F0EA',
    textColor2: '#D6D0C2',
    textColor3: '#A8A191',
    fontSize: '15px',
    fontSizeMedium: '15px',
  },

  Button: {
    textColorPrimary: '#17150E',
    textColorHoverPrimary: '#17150E',
    textColorPressedPrimary: '#17150E',
    textColorFocusPrimary: '#17150E',
  },

  Notification: {
    color: '#1D1A12',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', color: '#17150F' },
    },
  },

  Menu: {
    itemHeight: '36px',
    fontSize: '14px',
    itemTextColor: '#D6D0C2',
    itemIconColor: '#C9A75C',
    itemTextColorHover: '#ECD598',
    itemIconColorHover: '#ECD598',
  },

  Layout: {
    color: '#0C0B08',
    siderColor: '#13120D',
    siderBorderColor: 'transparent',
  },

  Card: {
    color: '#1A1812',
    borderColor: '#2E2A1E',
  },

  Table: {
    tdColor: '#17150F',
    thColor: '#221F16',
  },
};
