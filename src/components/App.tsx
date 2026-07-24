// src/components/App.tsx
// 应用根组件

import { useEffect, useState } from 'preact/hooks';
import { gameStore } from '../store/game-store';
import { StartScreen } from './StartScreen';
import { CharacterSetup } from './CharacterSetup';
import { GameScreen } from './GameScreen';
import { EndingScreen } from './EndingScreen';
import { Toast } from './Toast';

export function App() {
  const [phase, setPhase] = useState(gameStore.getState().ui.phase);
  const [toast, setToast] = useState<string | null>(gameStore.getState().ui.toast);

  // 订阅 store 变化
  useEffect(() => {
    const unsub = gameStore.subscribe((s) => {
      setPhase(s.ui.phase);
      setToast(s.ui.toast);
    });
    // 尝试加载存档
    gameStore.getState().loadFromSave();
    return unsub;
  }, []);

  return (
    <div className="app-root">
      {phase === 'start' && <StartScreen />}
      {phase === 'setup' && <CharacterSetup />}
      {phase === 'playing' && <GameScreen />}
      {phase === 'ending' && <EndingScreen />}
      {toast && <Toast message={toast} onClose={() => gameStore.getState().setToast(null)} />}
    </div>
  );
}
