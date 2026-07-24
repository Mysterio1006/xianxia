// src/components/EndingScreen.tsx
// 结局界面

import { useState, useEffect } from 'preact/hooks';
import { gameStore } from '../store/game-store';
import { getEndingById } from '../data/endings';
import { getRealmByIndex } from '../data/realms';
import { WORLD_TYPES } from '../data/world-types';

export function EndingScreen() {
  const [state, setState] = useState(gameStore.getState().state);
  useEffect(() => {
    const unsub = gameStore.subscribe((s) => setState(s.state));
    return unsub;
  }, []);

  // 获取最后一个触发的结局
  const lastEndingId = state.endings && state.endings.length > 0 ? state.endings[state.endings.length - 1] : null;
  const ending = lastEndingId ? getEndingById(lastEndingId) : null;
  const isDeath = state.dead;
  const realm = getRealmByIndex(state.realmIndex);
  const world = WORLD_TYPES.find((w) => w.id === state.worldType);

  const handleRestart = () => {
    if (confirm('确定要重新开始吗？当前存档将被清除。')) {
      gameStore.getState().clearAll();
    }
  };

  // 根据 state 决定结局
  const endingTitle = ending?.title || (isDeath ? (state.deathReason || '陨落') : '修炼有成');
  const endingDescription = ending?.description || (isDeath ? '你的修炼之路到此为止。' : '你已完成修炼。');
  const endingCategory = ending?.category || (isDeath ? 'death' : 'legendary');
  const endingRarity = ending?.rarity || 'common';

  return (
    <div className="screen ending-screen">
      <div className="ending-bg-effect"></div>

      <div className="ending-content">
        <div className={`ending-icon-large category-${endingCategory}`}>
          {categoryIcon(endingCategory)}
        </div>

        <div className={`ending-rarity rarity-${endingRarity}`}>
          {rarityText(endingRarity)}
        </div>

        <h1 className="ending-title">{endingTitle}</h1>

        <div className="ending-divider">
          <span className="divider-line"></span>
          <span className="divider-symbol">※</span>
          <span className="divider-line"></span>
        </div>

        <p className="ending-description">{endingDescription}</p>

        <div className="ending-summary">
          <h3 className="summary-title">修炼历程</h3>
          <div className="summary-grid">
            <div className="summary-cell">
              <div className="cell-label">姓名</div>
              <div className="cell-value">{state.name || '无名'}</div>
            </div>
            <div className="summary-cell">
              <div className="cell-label">最终境界</div>
              <div className="cell-value highlight">{realm?.name}</div>
            </div>
            <div className="summary-cell">
              <div className="cell-label">最终年龄</div>
              <div className="cell-value">{state.age}岁</div>
            </div>
            <div className="summary-cell">
              <div className="cell-label">轮回次数</div>
              <div className="cell-value">{state.spinCount}次</div>
            </div>
            <div className="summary-cell">
              <div className="cell-label">穿越方式</div>
              <div className="cell-value">{transText(state.transmigration)}</div>
            </div>
            <div className="summary-cell">
              <div className="cell-label">世界类型</div>
              <div className="cell-value">{world?.name}</div>
            </div>
            <div className="summary-cell">
              <div className="cell-label">天赋数量</div>
              <div className="cell-value">{state.talents.length}</div>
            </div>
            <div className="summary-cell">
              <div className="cell-label">法宝数量</div>
              <div className="cell-value">{state.artifacts.length}</div>
            </div>
            {state.immortalPosition && (
              <div className="summary-cell">
                <div className="cell-label">仙位</div>
                <div className="cell-value highlight">{state.immortalPosition.name}</div>
              </div>
            )}
          </div>
        </div>

        <div className="ending-actions">
          <button className="btn btn-primary" onClick={handleRestart}>
            重新开始
          </button>
        </div>

        <div className="ending-footer">
          <div className="footer-text">天道无常，命运轮转</div>
          <div className="footer-text-sub">愿君来世再续仙缘</div>
        </div>
      </div>
    </div>
  );
}

function categoryIcon(category: string): string {
  const map: Record<string, string> = {
    ascension: '仙',
    immortal: '位',
    death: '亡',
    transcend: '道',
    seclusion: '隐',
    corruption: '魔',
    reincarnation: '转',
    legendary: '名',
  };
  return map[category] || '终';
}

function rarityText(rarity: string): string {
  const map: Record<string, string> = {
    common: '凡品',
    rare: '稀品',
    epic: '史诗',
    legendary: '传说',
    mythic: '神话',
  };
  return map[rarity] || '凡品';
}

function transText(mode: string): string {
  const map: Record<string, string> = {
    native: '原住民',
    soul: '魂穿附身',
    body: '肉体穿越',
    rebirth: '时光重生',
  };
  return map[mode] || '原住民';
}
