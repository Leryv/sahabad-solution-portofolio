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
      colorSuccess: isDark ? '#4ADE80' : '#16A34A',
      colorWarning: isDark ? '#FBBF24' : '#D97706',
      colorError: isDark ? '#F87171' : '#DC2626',
      colorBgBase: isDark ? '#070E1A' : '#FFFFFF',
      colorBgLayout: isDark ? '#070E1A' : '#F8FAFC',
      colorBgContainer: isDark ? '#0F1B2E' : '#FFFFFF',
      colorBgElevated: isDark ? '#182740' : '#FFFFFF',
      colorText: isDark ? '#F8FAFC' : '#0F172A',
      colorTextSecondary: isDark ? '#94A3B8' : '#475569',
      colorBorder: isDark ? '#243858' : '#E2E8F0',
      colorBorderSecondary: isDark ? '#1D2F4B' : '#E2E8F0',
      borderRadius: 8,
      fontFamily:
        'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
    components: {
      Layout: {
        headerBg: isDark ? '#081526' : '#0F2942',
        siderBg: isDark ? '#081526' : '#0F2942',
        bodyBg: isDark ? '#070E1A' : '#F8FAFC',
        footerBg: isDark ? '#070E1A' : '#F8FAFC',
      },
      Card: {
        colorBgContainer: isDark ? '#0F1B2E' : '#FFFFFF',
        colorBorderSecondary: isDark ? '#243858' : '#E2E8F0',
      },
      Table: {
        colorBgContainer: isDark ? '#0F1B2E' : '#FFFFFF',
        headerBg: isDark ? '#182740' : '#F1F5F9',
        headerColor: isDark ? '#F8FAFC' : '#0F172A',
        rowHoverBg: isDark ? '#182740' : '#FFF7ED',
        borderColor: isDark ? '#243858' : '#E2E8F0',
      },
      Button: {
        primaryColor: isDark ? '#081526' : '#FFFFFF',
        colorPrimaryHover: isDark ? '#FDBA74' : '#C2410C',
      },
      Drawer: {
        colorBgElevated: isDark ? '#0F1B2E' : '#FFFFFF',
      },
      Modal: {
        contentBg: isDark ? '#0F1B2E' : '#FFFFFF',
        headerBg: isDark ? '#0F1B2E' : '#FFFFFF',
      },
      Segmented: {
        trackBg: isDark ? '#182740' : '#1E3A5F',
        itemColor: '#CBD5E1',
        itemHoverColor: '#FFFFFF',
        itemSelectedBg: isDark ? '#FB923C' : '#EA580C',
        itemSelectedColor: isDark ? '#081526' : '#FFFFFF',
      },
      Steps: {
        colorPrimary: isDark ? '#FB923C' : '#EA580C',
      },
      Tag: {
        borderRadiusSM: 6,
      },
    },
  };
}
