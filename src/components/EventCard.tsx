// src/components/EventCard.tsx
// 事件结果显示 (已重构为弹窗式)

import { useEffect, useState } from 'preact/hooks';
import type { SpinResult } from '../types/event';
import { getRealmByIndex } from '../data/realms';
import { gameStore } from '../store/game-store';

interface EventCardProps {
  result: SpinResult;
  onClose: () => void;
}

export function EventCard({ result, onClose }: EventCardProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 50);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  const handleEnding = () => {
    handleClose();
    setTimeout(() => gameStore.getState().setPhase('ending'), 200);
  };

  const riskColor = {
    safe: 'risk-safe',
    normal: 'risk-normal',
    risky: 'risk-risky',
    deadly: 'risk-deadly',
  };

  const riskText = {
    safe: '机缘',
    normal: '常态',
    risky: '风险',
    deadly: '凶险',
  };

  const risk = result.result.riskLevel || 'normal';
  const oldRealm = getRealmByIndex(result.event.realmRange?.[0] ?? 0);
  const isEnding = !!result.triggeredEnding;
  const isDeath = result.causedDeath;

  return (
    <div className="modal-overlay event-modal-overlay" onClick={handleClose}>
      <div className={`event-card ${visible ? 'visible' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="event-header">
          <div className="event-category">{getCategoryText(result.event.category)}</div>
          <div className={`event-risk ${riskColor[risk]}`}>{riskText[risk]}</div>
        </div>

        <h3 className="event-title">{result.event.title || '命运事件'}</h3>

        <div className="event-result">
          <div className="result-label">天命结果</div>
          <div className="result-text">{result.result.text}</div>
        </div>

        {result.appliedEffects && result.appliedEffects.length > 0 && (
          <div className="event-effects">
            <div className="effects-label">变化</div>
            <ul className="effects-list">
              {result.appliedEffects.map((effect, i) => (
                <li key={i} className="effect-item">{effect}</li>
              ))}
            </ul>
          </div>
        )}

        {isDeath && (
          <div className="event-death">
            <div className="death-icon">亡</div>
            <div className="death-text">{result.deathReason || '你已陨落'}</div>
          </div>
        )}

        {isEnding && !isDeath && (
          <div className="event-ending">
            <div className="ending-icon">终</div>
            <div className="ending-text">触发结局</div>
          </div>
        )}

        <div className="event-actions">
          <button
            className="btn btn-primary"
            onClick={isDeath || isEnding ? handleEnding : handleClose}
          >
            {isDeath || isEnding ? '查看结局' : '继续修炼'}
          </button>
        </div>
      </div>
    </div>
  );
}

function getCategoryText(category: string): string {
  const map: Record<string, string> = {
    birth: '降生',
    transmigration: '穿越',
    awakening: '觉醒',
    childhood: '童年',
    'qi-condensation': '练气',
    foundation: '筑基',
    'core-formation': '金丹',
    'nascent-soul': '元婴',
    'deity-transform': '化神',
    integration: '合体',
    mahayana: '大乘',
    tribulation: '渡劫',
    'true-immortal': '真仙',
    'beast-route': '妖兽',
    'beast-evolution': '进化',
    sect: '宗门',
    righteous: '正道',
    demonic: '魔道',
    wild: '散修',
    adventure: '奇遇',
    combat: '战斗',
    romance: '情缘',
    karma: '因果',
    artifact: '法宝',
    alchemy: '炼丹',
    formation: '阵法',
    talent: '天赋',
    bloodline: '血脉',
    ending: '结局',
    special: '特殊',
  };
  return map[category] || '事件';
}