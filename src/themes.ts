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
    itemHeight: '32px',
  },

  Layout: {
    color: '#0C0B08',
    siderColor: '#13120D',
    siderBorderColor: 'transparent',
  },

  Card: {
    color: '#17150F',
    borderColor: '#2A2519',
  },

  Table: {
    tdColor: '#17150F',
    thColor: '#221F16',
  },
};
