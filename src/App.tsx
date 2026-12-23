import { ConfigProvider } from 'antd';
import enUS from 'antd/locale/en_US';
import idID from 'antd/locale/id_ID';
import { useEffect } from 'react';
import {
  BrowserRouter,
  MemoryRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { buildAntdTheme } from './lib/theme';
import { BookingsPage } from './pages/BookingsPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { OverviewPage } from './pages/OverviewPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LOCALE_STORAGE_KEY, THEME_STORAGE_KEY } from './store/uiSlice';
import { useAppSelector } from './store';

interface AppProps {
  initialEntries?: string[];
}

export function App({ initialEntries }: AppProps) {
  const locale = useAppSelector((s) => s.ui.locale);
  const themeMode = useAppSelector((s) => s.ui.theme);

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale);
    document.documentElement.classList.toggle('dark', themeMode === 'dark');
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }, [locale, themeMode]);

  const routes = (
    <AppShell>
      <Routes>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/case-study" element={<CaseStudyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );

  return (
    <ConfigProvider
      locale={locale === 'id' ? idID : enUS}
      theme={buildAntdTheme(themeMode)}
    >
      {initialEntries ? (
        <MemoryRouter initialEntries={initialEntries}>{routes}</MemoryRouter>
      ) : (
        <BrowserRouter>{routes}</BrowserRouter>
      )}
    </ConfigProvider>
  );
}
