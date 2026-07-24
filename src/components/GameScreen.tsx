// src/components/GameScreen.tsx
// 游戏主界面 - 转盘+事件+角色面板

import { useState, useEffect } from 'preact/hooks';
import { gameStore } from '../store/game-store';
import { WheelSpin } from './WheelSpin';
import { EventCard } from './EventCard';
import { CharacterPanel } from './CharacterPanel';
import { HistoryPanel } from './HistoryPanel';
import { getWorldRealmName, getSubRealmName } from '../data/realms';
import { WORLD_TYPES } from '../data/world-types';
import { TRANSMIGRATION_MODES } from '../data/transmigration';

export function GameScreen() {
  const [state, setState] = useState(gameStore.getState().state);
  const [showCharacter, setShowCharacter] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<any | null>(null);
  
  // 新增：控制事件弹窗显隐的状态
  const [showEventModal, setShowEventModal] = useState(false);

  useEffect(() => {
    const unsub = gameStore.subscribe((s) => {
      setState(s.state);
    });
    return unsub;
  }, []);

  const handleSpin = () => {
    if (spinning) return;
    if (state.dead) return;
    setSpinning(true);
    // 模拟转盘动画
    setTimeout(() => {
      const result = gameStore.getState().spin();
      setLastResult(result);
      setSpinning(false);
      // 转盘结束，如果有结果则打开事件弹窗
      if (result) {
        setShowEventModal(true);
      }
    }, 1200);
  };

  const handleCloseResult = () => {
    setShowEventModal(false);
  };

  const world = WORLD_TYPES.find((w) => w.id === state.worldType);
  const trans = TRANSMIGRATION_MODES.find((t) => t.id === state.transmigration);

  return (
    <div className="screen game-screen">
      <div className="game-header">
        <div className="header-left">
          <div className="char-name">{state.name || '无名'}</div>
          <div className="char-meta">
            <span className="meta-tag">{state.gender === 'male' ? '男' : state.gender === 'female' ? '女' : '?'}</span>
            <span className="meta-tag">{getWorldRealmName(state.worldType, state.realmIndex)}</span>
            <span className="meta-tag">{getSubRealmName(state.cultivationProgress)}</span>
            <span className="meta-tag">{trans?.name}</span>
            <span className="meta-tag">{world?.name}</span>
          </div>
        </div>
        <div className="header-right">
          <div className="header-info">
            <div className="info-item">
              <span className="info-label">年龄</span>
              <span className="info-value">{state.age}</span>
            </div>
            <div className="info-item">
              <span className="info-label">轮回</span>
              <span className="info-value">{state.spinCount}</span>
            </div>
          </div>
          <button className="btn-icon" onClick={() => setShowCharacter(true)}>状态</button>
          <button className="btn-icon" onClick={() => setShowHistory(true)}>历程</button>
        </div>
      </div>

      <div className="game-main">
        {/* 新增：位于轮盘上方的事件文本提示区域 */}
        <div className="wheel-info-area">
          {state.dead ? (
            <div className="death-info">
              <div className="death-icon">亡</div>
              <div className="death-text">你已陨落</div>
              {state.deathReason && (
                <div className="death-reason">{state.deathReason}</div>
              )}
              <button
                className="btn btn-primary"
                style={{ marginTop: '16px' }}
                onClick={() => gameStore.getState().setPhase('ending')}
              >
                查看结局
              </button>
            </div>
          ) : lastResult ? (
            <div className="latest-event-info">
              <div className="event-title-display">{lastResult.event.title || '命运事件'}</div>
              <div className="event-desc-display">{lastResult.event.description}</div>
            </div>
          ) : (
            <div className="placeholder-info">
              转动命运轮盘，窥探天道玄机
            </div>
          )}
        </div>

        {/* 轮盘区域 */}
        <div className="wheel-section">
          <WheelSpin
            spinning={spinning}
            onSpin={handleSpin}
            disabled={state.dead}
            lastResult={lastResult}
          />
        </div>
      </div>

      <div className="game-footer">
        <div className="footer-realm-bar">
          <div className="realm-label">{getWorldRealmName(state.worldType, state.realmIndex)}</div>
          <div className="realm-progress">
            <div
              className="realm-progress-fill"
              style={{ width: `${state.cultivationProgress}%` }}
            ></div>
          </div>
          <div className="realm-percent">{getSubRealmName(state.cultivationProgress)} ({state.cultivationProgress}%)</div>
        </div>
      </div>

      {/* 新增：事件弹层 (取代原本流式布局) */}
      {showEventModal && lastResult && (
        <EventCard
          result={lastResult}
          onClose={handleCloseResult}
        />
      )}

      {showCharacter && (
        <CharacterPanel state={state} onClose={() => setShowCharacter(false)} />
      )}
      {showHistory && (
        <HistoryPanel history={state.history} onClose={() => setShowHistory(false)} />
      )}
    </div>
  );
}