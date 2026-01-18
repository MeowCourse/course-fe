import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store';

export type ThemeMode = 'light' | 'dark' | 'system';
export type Language = 'en' | 'vi';

export interface SettingsState {
  theme: ThemeMode;
  language: Language;
}

const getSystemPrefersDark = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const initialState: SettingsState = {
  theme: 'system',
  language: 'vi',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    hydrateSettings(state) {
      if (typeof window === 'undefined') return;
      try {
        const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
        const savedLang = (localStorage.getItem('lang') as Language | null) ?? null;
        if (savedTheme === 'light' || savedTheme === 'dark') {
          state.theme = savedTheme;
        } else {
          state.theme = 'system';
        }
        if (savedLang === 'en' || savedLang === 'vi') {
          state.language = savedLang;
        }
      } catch {}
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
    },
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('lang', action.payload);
      }
    },
  },
});

export const { hydrateSettings, setTheme, setLanguage } = settingsSlice.actions;

export const selectSettings = (state: RootState) => state.settings;

export const isDarkEffective = (settings: SettingsState) => {
  if (settings.theme === 'dark') return true;
  if (settings.theme === 'light') return false;
  return getSystemPrefersDark();
};

export default settingsSlice.reducer;