// src/components/StartScreen.tsx
// 开始界面

import { useState } from 'preact/hooks';
import { gameStore } from '../store/game-store';
import { loadSave } from '../engine/persistence';

export function StartScreen() {
  const [hasSave, setHasSave] = useState(!!loadSave());

  const handleNewGame = () => {
    gameStore.getState().resetState();
    gameStore.getState().setPhase('setup');
  };

  const handleContinue = () => {
    const ok = gameStore.getState().loadFromSave();
    if (ok) {
      gameStore.getState().setPhase('playing');
    } else {
      setHasSave(false);
    }
  };

  return (
    <div className="screen start-screen">
      <div className="start-bg-decorations">
        <div className="cloud cloud-1"></div>
        <div className="cloud cloud-2"></div>
        <div className="cloud cloud-3"></div>
        <div className="mountain mountain-1"></div>
        <div className="mountain mountain-2"></div>
      </div>

      <div className="start-content">
        <div className="title-glow">
          <h1 className="game-title">修仙界</h1>
          <div className="game-subtitle">天道轮盘</div>
        </div>

        <div className="title-divider">
          <span className="divider-line"></span>
          <span className="divider-symbol">※</span>
          <span className="divider-line"></span>
        </div>

        <p className="game-description">
          天道无常，命运轮转。
          <br />
          踏入修仙之途，渡万千劫难，证无上大道。
          <br />
          你将以何种方式降临此界，又将以何种姿态飞升仙界？
        </p>

        <div className="start-buttons">
          {hasSave && (
            <button className="btn btn-primary" onClick={handleContinue}>
              继续修炼
            </button>
          )}
          <button className="btn btn-primary" onClick={handleNewGame}>
            踏入修仙
          </button>
        </div>

        <div className="start-features">
          <div className="feature-item">
            <div className="feature-title">四大世界</div>
            <div className="feature-desc">低武 · 高武 · 玄幻 · 修仙</div>
          </div>
          <div className="feature-item">
            <div className="feature-title">四种穿越</div>
            <div className="feature-desc">原住民 · 魂穿 · 肉穿 · 重生</div>
          </div>
          <div className="feature-item">
            <div className="feature-title">凡人灵根</div>
            <div className="feature-desc">天 · 真 · 伪 · 杂 · 变异</div>
          </div>
          <div className="feature-item">
            <div className="feature-title">十二境界</div>
            <div className="feature-desc">练气至大罗金仙</div>
          </div>
        </div>

        <div className="start-footer">
          <div className="footer-text">天道无常，命运由心</div>
        </div>
      </div>
    </div>
  );
}
