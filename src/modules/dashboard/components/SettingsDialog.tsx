"use client";

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { selectSettings, setLanguage, setTheme, hydrateSettings, type ThemeMode } from '@/modules/dashboard/settings.slice';
import { selectDashboard, setSettingsOpen } from '@/modules/dashboard/dashboard.slice';

function applyTheme(theme: ThemeMode) {
  if (typeof window === 'undefined') return;
  const el = document.documentElement;
  if (theme === 'dark') {
    localStorage.setItem('theme', 'dark');
    el.classList.add('dark');
  } else if (theme === 'light') {
    localStorage.setItem('theme', 'light');
    el.classList.remove('dark');
  } else {
    // system: remove saved to let inline script handle it
    localStorage.removeItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    el.classList.toggle('dark', systemDark);
  }
}

export default function SettingsDialog() {
  const dispatch = useAppDispatch();
  const { settingsOpen } = useAppSelector(selectDashboard);
  const settings = useAppSelector(selectSettings);

  useEffect(() => {
    dispatch(hydrateSettings());
  }, [dispatch]);

  return (
    <Dialog open={settingsOpen} onOpenChange={(open) => dispatch(setSettingsOpen(open))}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cài đặt</DialogTitle>
          <DialogDescription>Tuỳ chỉnh chủ đề và ngôn ngữ giao diện.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-2">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <Label htmlFor="theme-switch">Chế độ tối</Label>
              <p className="text-xs text-muted-foreground">Bật tắt để chuyển giữa Sáng và Tối. (Mặc định theo hệ thống)</p>
            </div>
            <Switch
              id="theme-switch"
              checked={settings.theme === 'dark'}
              onCheckedChange={(checked) => {
                const next: ThemeMode = checked ? 'dark' : 'light';
                dispatch(setTheme(next));
                applyTheme(next);
              }}
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <Label htmlFor="language-select">Ngôn ngữ</Label>
              <p className="text-xs text-muted-foreground">Chọn ngôn ngữ hiển thị.</p>
            </div>
            <Select
              value={settings.language}
              onValueChange={(val) => dispatch(setLanguage(val as 'en' | 'vi'))}
            >
              <SelectTrigger id="language-select" className="min-w-40">
                <SelectValue placeholder="Chọn ngôn ngữ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vi">Tiếng Việt</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end">
            <Button variant="outline" onClick={() => dispatch(setSettingsOpen(false))}>Đóng</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}