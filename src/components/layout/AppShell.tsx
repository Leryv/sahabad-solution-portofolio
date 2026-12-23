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
  Badge,
  Button,
  Drawer,
  Grid,
  Layout,
  Menu,
  message,
  Segmented,
  Space,
  Tag,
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
  const openCount = bookings.filter((b) => b.status !== 'Completed').length;

  const navItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: copy.nav.overview,
    },
    {
      key: '/bookings',
      icon: <CalendarOutlined />,
      label: (
        <span className="flex items-center justify-between gap-2">
          <span>{copy.nav.bookings}</span>
          <Badge
            count={openCount}
            size="small"
            style={{
              backgroundColor: location.pathname === '/bookings' ? '#0F2942' : '#EA580C',
              color: '#FFFFFF',
            }}
          />
        </span>
      ),
    },
    {
      key: '/roadmap',
      icon: <CompassOutlined />,
      label: copy.nav.roadmap,
    },
    {
      key: '/case-study',
      icon: <BookOutlined />,
      label: copy.nav.caseStudy,
    },
  ];

  const activeKey =
    navItems.find((item) => item.key === location.pathname)?.key ?? '/';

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
      className="flex w-full items-center gap-3 border-b border-white/10 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-orange-400"
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold text-white"
        style={{ backgroundColor: '#EA580C' }}
        aria-hidden="true"
      >
        SS
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold leading-tight text-white">
          Sahabad Solution
        </div>
        <div className="truncate text-xs text-slate-300">{copy.brandSubtitle}</div>
      </div>
    </button>
  );

  const sidebarFooterNote = (
    <div className="border-t border-white/10 p-4 text-xs text-slate-300">
      <div className="mb-1.5 flex items-center gap-2">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: '#FB923C' }}
          aria-hidden="true"
        />
        <span className="font-semibold text-white">
          {project04.statusConfirmed ? copy.header.statusInProgress : ''}
        </span>
      </div>
      <p className="m-0 leading-snug text-slate-300">
        {locale === 'id'
          ? '~70% admin web · ~30% keseluruhan (dilaporkan oleh pengembang).'
          : '~70% admin web · ~30% overall (reported by the developer).'}
      </p>
    </div>
  );

  return (
    <Layout className="min-h-screen">
      {contextHolder}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[2000] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {isDesktop && (
        <Sider
          width={248}
          className="sahabad-navy-sider sticky top-0 h-screen"
          theme="dark"
          style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'auto' }}
        >
          <div className="flex h-full flex-col justify-between">
            <div>
              {brandBlock}
              <Menu
                theme="dark"
                mode="inline"
                selectedKeys={[activeKey]}
                items={navItems}
                onClick={({ key }) => handleNavigate(key)}
                className="sahabad-navy-menu mt-3"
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
        width={260}
        styles={{
          body: { padding: 0, backgroundColor: themeMode === 'dark' ? '#081526' : '#0F2942' },
          header: { display: 'none' },
        }}
        closable={false}
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            {brandBlock}
            <Menu
              theme="dark"
              mode="inline"
              selectedKeys={[activeKey]}
              items={navItems}
              onClick={({ key }) => handleNavigate(key)}
              className="sahabad-navy-menu mt-3"
              aria-label="Mobile navigation"
            />
          </div>
          {sidebarFooterNote}
        </div>
      </Drawer>

      <Layout className="min-w-0">
        <Header
          className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-white/10 px-4 sm:px-6"
          style={{
            height: 64,
            lineHeight: 'normal',
            backgroundColor: themeMode === 'dark' ? '#081526' : '#0F2942',
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            {!isDesktop && (
              <Button
                type="text"
                icon={<MenuOutlined style={{ color: '#FFFFFF' }} />}
                onClick={() => setMobileMenuOpen(true)}
                aria-label={copy.header.openMenu}
              />
            )}
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="truncate text-sm font-semibold text-white sm:text-base">
                {navItems.find((i) => i.key === activeKey)?.key === '/bookings'
                  ? copy.nav.bookings
                  : activeKey === '/roadmap'
                    ? copy.nav.roadmap
                    : activeKey === '/case-study'
                      ? copy.nav.caseStudy
                      : copy.nav.overview}
              </span>
              {project04.statusConfirmed && (
                <Tag
                  bordered={false}
                  style={{
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    marginInlineEnd: 0,
                  }}
                >
                  {copy.header.statusInProgress}
                </Tag>
              )}
            </div>
          </div>

          <Space size="small" align="center" wrap={false}>
            <Segmented
              size="small"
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
                themeMode === 'dark'
                  ? copy.header.switchToLight
                  : copy.header.switchToDark
              }
            >
              <Button
                size="small"
                type="text"
                onClick={() => dispatch(toggleTheme())}
                aria-label={
                  themeMode === 'dark'
                    ? copy.header.switchToLight
                    : copy.header.switchToDark
                }
                icon={
                  themeMode === 'dark' ? (
                    <SunOutlined style={{ color: '#FDBA74' }} />
                  ) : (
                    <MoonOutlined style={{ color: '#E2E8F0' }} />
                  )
                }
              />
            </Tooltip>
            <Button
              size="small"
              icon={<ReloadOutlined />}
              onClick={handleResetDemo}
              style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderColor: 'rgba(255,255,255,0.22)',
                color: '#FFFFFF',
              }}
            >
              <span className="hidden sm:inline">{copy.header.resetDemo}</span>
            </Button>
          </Space>
        </Header>

        <Content
          id="main-content"
          className="mx-auto w-full max-w-page px-4 py-6 sm:px-6 sm:py-8"
        >
          {children}
        </Content>

        <Footer className="border-t border-border px-4 py-5 text-center sm:px-6">
          <div className="mx-auto flex max-w-page flex-col items-center justify-between gap-2 text-xs sm:flex-row">
            <Text type="secondary">{copy.footer.note}</Text>
            <Text type="secondary">
              {copy.footer.rights} · {profile.targetRole}
            </Text>
          </div>
        </Footer>
      </Layout>
    </Layout>
  );
}
