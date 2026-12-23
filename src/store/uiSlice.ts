import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Locale, ThemeMode } from '../types/domain';

export const LOCALE_STORAGE_KEY = 'andika_locale';
export const THEME_STORAGE_KEY = 'andika_theme';

export interface UiState {
  locale: Locale;
  theme: ThemeMode;
}

export function loadInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return raw === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

export function loadInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function applyUiSideEffects(state: UiState): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', state.locale);
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, state.locale);
      window.localStorage.setItem(THEME_STORAGE_KEY, state.theme);
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }
}

export function createInitialUiState(): UiState {
  return {
    locale: loadInitialLocale(),
    theme: loadInitialTheme(),
  };
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: createInitialUiState,
  reducers: {
    setLocale(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
    },
    toggleLocale(state) {
      state.locale = state.locale === 'en' ? 'id' : 'en';
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
  },
});

export const { setLocale, toggleLocale, setTheme, toggleTheme } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
