import { create } from 'zustand';
import { AppSettings } from '@types/index';
import { DEFAULT_SETTINGS } from '@constants/index';
import { loadSettings, saveSettings } from '@utils/storage';
import { soundPlayer } from '@utils/sound';

interface SettingsStore {
  settings: AppSettings;
  practice_count_goal: number;
  updateSettings: (updates: Partial<AppSettings>) => void;
  toggleSound: () => void;
  toggleTheme: () => void;
  toggleKeyboardHint: () => void;
  setPracticeCountGoal: (count: number) => void;
  loadSettings: () => void;
}

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  practice_count_goal: 5, // 기본값: 5개 연속 연습 후 통계 표시

  updateSettings: (updates) => {
    const new_settings = { ...get().settings, ...updates };
    set({ settings: new_settings });
    saveSettings(new_settings);

    // 사운드 설정 적용
    soundPlayer.setEnabled(new_settings.sound_enabled);
  },

  toggleSound: () => {
    const current_settings = get().settings;
    get().updateSettings({ sound_enabled: !current_settings.sound_enabled });
  },

  toggleTheme: () => {
    const current_settings = get().settings;
    const new_theme = current_settings.theme === 'light' ? 'dark' : 'light';
    get().updateSettings({ theme: new_theme });
  },

  toggleKeyboardHint: () => {
    const current_settings = get().settings;
    get().updateSettings({
      show_keyboard_hint: !current_settings.show_keyboard_hint,
    });
  },

  setPracticeCountGoal: (count) => {
    set({ practice_count_goal: count });
    localStorage.setItem('practice_count_goal', String(count));
  },

  loadSettings: () => {
    const loaded_settings = loadSettings(DEFAULT_SETTINGS);
    set({ settings: loaded_settings });
    soundPlayer.setEnabled(loaded_settings.sound_enabled);

    // 연습 횟수 목표 불러오기
    const saved_goal = localStorage.getItem('practice_count_goal');
    if (saved_goal) {
      set({ practice_count_goal: parseInt(saved_goal, 10) });
    }
  },
}));

