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
    fontFamily: '\'Inter Variable\', Inter, ui-sans-serif, system-ui, -apple-system, \'Segoe UI\', Roboto, sans-serif',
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
    textColor2: '#D9D7D0',
    textColor3: '#B8B6AF',
    fontFamily: '\'Inter Variable\', Inter, ui-sans-serif, system-ui, -apple-system, \'Segoe UI\', Roboto, sans-serif',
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
    color: '#141512',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', color: '#10110E' },
    },
  },

  Menu: {
    itemHeight: '36px',
    fontSize: '14px',
    itemTextColor: '#D9D7D0',
    itemIconColor: '#C9A75C',
    itemTextColorHover: '#ECD598',
    itemIconColorHover: '#ECD598',
  },

  Layout: {
    color: '#090A09',
    siderColor: '#0D0E0C',
    siderBorderColor: 'rgba(255, 255, 255, 0.06)',
  },

  Card: {
    color: '#10110E',
    borderColor: 'rgba(255, 255, 255, 0.07)',
  },

  Table: {
    tdColor: '#10110E',
    thColor: '#161713',
  },
};
