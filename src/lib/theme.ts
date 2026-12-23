import { theme as antdTheme, type ThemeConfig } from 'antd';
import type { ThemeMode } from '../types/domain';

export function buildAntdTheme(mode: ThemeMode): ThemeConfig {
  const isDark = mode === 'dark';

  return {
    algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: isDark ? '#FB923C' : '#EA580C',
      colorPrimaryHover: isDark ? '#FDBA74' : '#C2410C',
      colorInfo: isDark ? '#60A5FA' : '#1E3A5F',
      colorSuccess: isDark ? '#4ADE80' : '#15803D',
      colorWarning: isDark ? '#FBBF24' : '#B45309',
      colorError: isDark ? '#F87171' : '#DC2626',
      colorBgBase: isDark ? '#070E1A' : '#FFFFFF',
      colorBgLayout: isDark ? '#070E1A' : '#F8FAFC',
      colorBgContainer: isDark ? '#0F1B2E' : '#FFFFFF',
      colorBgElevated: isDark ? '#182740' : '#FFFFFF',
      colorText: isDark ? '#F8FAFC' : '#0F172A',
      colorTextSecondary: isDark ? '#94A3B8' : '#475569',
      colorBorder: isDark ? '#243858' : '#E2E8F0',
      colorBorderSecondary: isDark ? '#243858' : '#E2E8F0',
      borderRadius: 6,
      borderRadiusLG: 6,
      borderRadiusSM: 4,
      boxShadow: 'none',
      boxShadowSecondary: isDark
        ? '0 8px 24px rgba(0, 0, 0, 0.35)'
        : '0 8px 24px rgba(15, 23, 42, 0.08)',
      fontFamily:
        "'Plus Jakarta Sans Variable', ui-sans-serif, system-ui, sans-serif",
      fontFamilyCode:
        "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, monospace",
    },
    components: {
      Layout: {
        headerBg: isDark ? '#0F1B2E' : '#FFFFFF',
        siderBg: isDark ? '#081526' : '#0F2942',
        bodyBg: isDark ? '#070E1A' : '#F8FAFC',
        footerBg: isDark ? '#070E1A' : '#F8FAFC',
        headerHeight: 48,
        headerPadding: '0 20px',
      },
      Card: {
        colorBgContainer: isDark ? '#0F1B2E' : '#FFFFFF',
        colorBorderSecondary: isDark ? '#243858' : '#E2E8F0',
        borderRadiusLG: 6,
        boxShadowTertiary: 'none',
      },
      Table: {
        colorBgContainer: isDark ? '#0F1B2E' : '#FFFFFF',
        headerBg: isDark ? '#122036' : '#F8FAFC',
        headerColor: isDark ? '#94A3B8' : '#475569',
        rowHoverBg: isDark ? '#15253D' : '#F8FAFC',
        borderColor: isDark ? '#243858' : '#E2E8F0',
        headerBorderRadius: 0,
      },
      Button: {
        borderRadius: 6,
        primaryColor: isDark ? '#081526' : '#FFFFFF',
        colorPrimaryHover: isDark ? '#FDBA74' : '#C2410C',
        primaryShadow: 'none',
        defaultShadow: 'none',
        dangerShadow: 'none',
      },
      Input: {
        borderRadius: 6,
      },
      Select: {
        borderRadius: 6,
      },
      Drawer: {
        colorBgElevated: isDark ? '#0F1B2E' : '#FFFFFF',
      },
      Modal: {
        contentBg: isDark ? '#0F1B2E' : '#FFFFFF',
        headerBg: isDark ? '#0F1B2E' : '#FFFFFF',
        borderRadiusLG: 6,
      },
      Segmented: {
        trackBg: isDark ? '#182740' : '#F1F5F9',
        itemColor: isDark ? '#94A3B8' : '#475569',
        itemHoverColor: isDark ? '#F8FAFC' : '#0F172A',
        itemSelectedBg: isDark ? '#0F1B2E' : '#FFFFFF',
        itemSelectedColor: isDark ? '#F8FAFC' : '#0F172A',
        borderRadius: 6,
        borderRadiusSM: 4,
      },
      Steps: {
        colorPrimary: isDark ? '#FB923C' : '#EA580C',
      },
      Tabs: {
        inkBarColor: isDark ? '#FB923C' : '#EA580C',
        itemSelectedColor: isDark ? '#F8FAFC' : '#0F172A',
        itemHoverColor: isDark ? '#FB923C' : '#EA580C',
        itemColor: isDark ? '#94A3B8' : '#475569',
      },
      Tag: {
        borderRadiusSM: 4,
      },
      Descriptions: {
        borderRadiusLG: 6,
      },
    },
  };
}
