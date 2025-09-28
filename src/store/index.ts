import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/modules/auth/auth.slice';
import dashboardReducer from '@/modules/dashboard/dashboard.slice';
import settingsReducer from '@/modules/dashboard/settings.slice';
import courseReducer from '@/modules/course/course.slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    settings: settingsReducer,
    course: courseReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;