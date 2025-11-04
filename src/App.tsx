import React, { useEffect } from 'react';
import { useSettingsStore } from '@stores/settings_store';
import { Home } from '@pages/Home';

function App() {
  const { loadSettings } = useSettingsStore();

  useEffect(() => {
    // 앱 시작 시 저장된 설정 불러오기
    loadSettings();
  }, [loadSettings]);

  return <Home />;
}

export default App;

