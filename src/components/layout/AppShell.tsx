import {
  BookOutlined,
  CalendarOutlined,
  CompassOutlined,
  DashboardOutlined,
  MenuOutlined,
  MoonOutlined,
  ReloadOutlined,
  SunOutlined,
} from '@ant-design/icons';
import {
  Button,
  Drawer,
  Grid,
  Layout,
  Menu,
  message,
  Segmented,
  Space,
  Tooltip,
  Typography,
} from 'antd';
import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../../data/profile';
import { project04 } from '../../data/project04';
import { UI_COPY } from '../../data/translations';
import { resetAndClearMockData, useAppDispatch, useAppSelector } from '../../store';
import { setLocale, toggleTheme } from '../../store/uiSlice';
import type { Locale } from '../../types/domain';

const { Header, Sider, Content, Footer } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

interface AppShellProps {
  children: ReactNode;
}

function BrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="5"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.25"
      />
      <rect x="6" y="6" width="7" height="16" rx="1" fill="rgba(255,255,255,0.9)" />
      <rect x="15" y="6" width="7" height="7" rx="1" fill="#EA580C" />
      <rect x="15" y="15" width="7" height="7" rx="1" fill="rgba(255,255,255,0.28)" />
    </svg>
  );
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const screens = useBreakpoint();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const locale = useAppSelector((s) => s.ui.locale);
  const themeMode = useAppSelector((s) => s.ui.theme);
  const bookings = useAppSelector((s) => s.sahabad.bookings);

  const copy = UI_COPY[locale];
  const isDesktop = Boolean(screens.lg);
  const isDark = themeMode === 'dark';
  const openCount = bookings.filter((b) => b.status !== 'Completed').length;

  const navItems = [
    {
      key: '/',
      icon: <DashboardOutlined style={{ fontSize: 14 }} />,
      label: copy.nav.overview,
    },
    {
      key: '/bookings',
      icon: <CalendarOutlined style={{ fontSize: 14 }} />,
      label: (
        <span className="flex items-center justify-between gap-2">
          <span>{copy.nav.bookings}</span>
          <span
            className="tabular-nums rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none"
            style={{
              backgroundColor:
                location.pathname === '/bookings'
                  ? 'rgba(234, 88, 12, 0.22)'
                  : 'rgba(255, 255, 255, 0.1)',
              color: location.pathname === '/bookings' ? '#FDBA74' : '#CBD5E1',
            }}
          >
            {openCount}
          </span>
        </span>
      ),
    },
    {
      key: '/roadmap',
      icon: <CompassOutlined style={{ fontSize: 14 }} />,
      label: copy.nav.roadmap,
    },
    {
      key: '/case-study',
      icon: <BookOutlined style={{ fontSize: 14 }} />,
      label: copy.nav.caseStudy,
    },
  ];

  const activeKey =
    navItems.find((item) => item.key === location.pathname)?.key ?? '/';

  const routeLabel =
    activeKey === '/bookings'
      ? copy.nav.bookings
      : activeKey === '/roadmap'
        ? copy.nav.roadmap
        : activeKey === '/case-study'
          ? copy.nav.caseStudy
          : copy.nav.overview;

  const handleNavigate = (key: string) => {
    navigate(key);
    setMobileMenuOpen(false);
  };

  const handleResetDemo = () => {
    resetAndClearMockData(dispatch);
    void messageApi.success(copy.header.resetDone);
  };

  const handleLocaleChange = (val: string | number) => {
    if (val === 'en' || val === 'id') {
      dispatch(setLocale(val as Locale));
    }
  };

  const brandBlock = (
    <button
      type="button"
      onClick={() => handleNavigate('/')}
      className="flex w-full items-center gap-2.5 border-b border-white/10 px-4 py-3 text-left transition hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-orange-400"
      style={{ height: 48 }}
    >
      <BrandMark />
      <div className="min-w-0 flex-1 leading-tight">
        <div className="truncate text-[13px] font-semibold text-white">
          Sahabad Solution
        </div>
        <div className="truncate text-[10px] font-medium tracking-wide text-slate-400">
          {copy.brandSubtitle}
        </div>
      </div>
    </button>
  );

  const sidebarFooterNote = (
    <div className="border-t border-white/10 px-4 py-3.5 text-[11px] text-slate-300">
      <div className="mb-1 flex items-center gap-1.5">
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: isDark ? '#FB923C' : '#EA580C' }}
          aria-hidden="true"
        />
        <span className="font-semibold text-white">
          {project04.statusConfirmed ? copy.header.statusInProgress : ''}
        </span>
      </div>
      <div className="tabular-nums font-mono text-[10px] text-slate-400">
        {locale === 'id'
          ? '~70% web · ~30% total'
          : '~70% web · ~30% overall'}
      </div>
      <div className="mt-0.5 text-[10px] leading-snug text-slate-400">
        {copy.reportedQualifier}
      </div>
    </div>
  );

  return (
    <Layout className="min-h-screen">
      {contextHolder}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[2000] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {isDesktop && (
        <Sider
          width={220}
          className="sahabad-navy-sider sticky top-0 h-screen"
          theme="dark"
          style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'auto' }}
        >
          <div className="flex h-full flex-col justify-between">
            <div>
              {brandBlock}
              <div className="px-4 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                {locale === 'id' ? 'Operasional' : 'Workspace'}
              </div>
              <Menu
                theme="dark"
                mode="inline"
                selectedKeys={[activeKey]}
                items={navItems}
                onClick={({ key }) => handleNavigate(key)}
                className="sahabad-navy-menu mt-1"
                aria-label="Primary navigation"
              />
            </div>
            {sidebarFooterNote}
          </div>
        </Sider>
      )}

      <Drawer
        placement="left"
        open={!isDesktop && mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        width={240}
        styles={{
          body: { padding: 0, backgroundColor: isDark ? '#081526' : '#0F2942' },
          header: { display: 'none' },
        }}
        closable={false}
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            {brandBlock}
            <div className="px-4 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
              {locale === 'id' ? 'Operasional' : 'Workspace'}
            </div>
            <Menu
              theme="dark"
              mode="inline"
              selectedKeys={[activeKey]}
              items={navItems}
              onClick={({ key }) => handleNavigate(key)}
              className="sahabad-navy-menu mt-1"
              aria-label="Mobile navigation"
            />
          </div>
          {sidebarFooterNote}
        </div>
      </Drawer>

      <Layout className="min-w-0">
        <Header
          className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-border px-4 sm:px-6"
          style={{
            height: 48,
            lineHeight: 'normal',
            backgroundColor: isDark ? '#0F1B2E' : '#FFFFFF',
          }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {!isDesktop && (
              <Button
                type="text"
                size="small"
                icon={<MenuOutlined style={{ color: isDark ? '#F8FAFC' : '#0F172A' }} />}
                onClick={() => setMobileMenuOpen(true)}
                aria-label={copy.header.openMenu}
              />
            )}
            <span className="truncate text-[13px] font-semibold text-text">
              {routeLabel}
            </span>
            {project04.statusConfirmed && (
              <>
                <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
                <span className="studio-pill studio-pill-accent hidden sm:inline-flex">
                  <span
                    className="studio-dot"
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>{copy.header.statusInProgress}</span>
                </span>
              </>
            )}
          </div>

          <Space size={8} align="center" wrap={false}>
            <Segmented
              size="small"
              className="studio-segmented"
              aria-label="Language switcher"
              value={locale}
              onChange={handleLocaleChange}
              options={[
                { label: 'EN', value: 'en' },
                { label: 'ID', value: 'id' },
              ]}
            />
            <Tooltip
              title={
                isDark
                  ? copy.header.switchToLight
                  : copy.header.switchToDark
              }
            >
              <Button
                size="small"
                type="default"
                onClick={() => dispatch(toggleTheme())}
                aria-label={
                  isDark
                    ? copy.header.switchToLight
                    : copy.header.switchToDark
                }
                icon={
                  isDark ? (
                    <SunOutlined style={{ color: '#FDBA74' }} />
                  ) : (
                    <MoonOutlined style={{ color: '#475569' }} />
                  )
                }
              />
            </Tooltip>
            <Button
              size="small"
              icon={<ReloadOutlined />}
              onClick={handleResetDemo}
            >
              <span className="hidden sm:inline">{copy.header.resetDemo}</span>
            </Button>
          </Space>
        </Header>

        <Content
          id="main-content"
          className="mx-auto w-full max-w-page px-4 py-6 sm:px-6 sm:py-7"
        >
          {children}
        </Content>

        <Footer className="border-t border-border px-4 py-4 sm:px-6">
          <div className="mx-auto flex max-w-page flex-col items-start justify-between gap-1.5 text-[11px] sm:flex-row sm:items-center">
            <Text type="secondary" style={{ fontSize: 11 }}>
              {copy.footer.note}
            </Text>
            <Text type="secondary" style={{ fontSize: 11 }}>
              {copy.footer.rights} · {profile.targetRole}
            </Text>
          </div>
        </Footer>
      </Layout>
    </Layout>
  );
}
