import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store';

export interface DashboardUiState {
  settingsOpen: boolean;
}

const initialState: DashboardUiState = {
  settingsOpen: false,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    openSettings(state) {
      state.settingsOpen = true;
    },
    closeSettings(state) {
      state.settingsOpen = false;
    },
    setSettingsOpen(state, action: PayloadAction<boolean>) {
      state.settingsOpen = action.payload;
    },
  },
});

export const { openSettings, closeSettings, setSettingsOpen } = dashboardSlice.actions;

export const selectDashboard = (state: RootState) => state.dashboard;

export default dashboardSlice.reducer;