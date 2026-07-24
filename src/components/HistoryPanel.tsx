// src/components/HistoryPanel.tsx
// 历史记录面板

import type { HistoryEntry } from '../types/state';
import { getRealmByIndex } from '../data/realms';

interface HistoryPanelProps {
  history: HistoryEntry[];
  onClose: () => void;
}

export function HistoryPanel({ history, onClose }: HistoryPanelProps) {
  const sortedHistory = [...history].reverse();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content history-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">修炼历程</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {sortedHistory.length === 0 ? (
            <div className="empty-text">尚无修炼历程</div>
          ) : (
            <div className="history-list">
              {sortedHistory.map((entry) => {
                const realm = getRealmByIndex(entry.realmIndex);
                return (
                  <div key={entry.spinId} className="history-entry">
                    <div className="entry-header">
                      <span className="entry-spin">第{entry.spinId}轮</span>
                      <span className="entry-age">{entry.age}岁</span>
                      <span className="entry-realm">{realm?.name}</span>
                    </div>
                    {entry.eventText && (
                      <div className="entry-event">{entry.eventText}</div>
                    )}
                    <div className="entry-result">{entry.resultText}</div>
                    {entry.effects && entry.effects.length > 0 && (
                      <ul className="entry-effects">
                        {entry.effects.map((eff, i) => (
                          <li key={i}>{eff}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
