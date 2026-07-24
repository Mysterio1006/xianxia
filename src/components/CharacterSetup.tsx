// src/components/CharacterSetup.tsx
// 角色创建界面 - 穿越方式/世界类型/性别/姓名

import { useState } from 'preact/hooks';
import { gameStore } from '../store/game-store';
import { TRANSMIGRATION_MODES } from '../data/transmigration';
import { WORLD_TYPES } from '../data/world-types';
import { showToast } from '../engine/persistence';

export function CharacterSetup() {
  const [step, setStep] = useState(0);
  const [transmigration, setTransmigration] = useState<string>('native');
  const [worldType, setWorldType] = useState<string>('cultivation');
  const [gender, setGender] = useState<string>('male');
  const [name, setName] = useState<string>('');

  const handleConfirm = () => {
    if (!name.trim()) {
      showToast('请输入角色姓名');
      return;
    }
    gameStore.getState().setupCharacter({
      transmigration,
      worldType,
      gender,
      name: name.trim(),
    });
    gameStore.getState().setToast('降生之始，命运轮盘已开启');
  };

  return (
    <div className="screen setup-screen">
      <div className="setup-header">
        <h2 className="setup-title">命运前定</h2>
        <div className="setup-progress">
          <div className={`progress-step ${step >= 0 ? 'active' : ''}`}>穿越</div>
          <div className="progress-line"></div>
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>世界</div>
          <div className="progress-line"></div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>身份</div>
        </div>
      </div>

      <div className="setup-content">
        {step === 0 && (
          <div className="setup-step">
            <h3 className="step-title">选择穿越方式</h3>
            <p className="step-desc">你将以何种方式降临此界？这将影响你的初始优势与劣势。</p>
            <div className="card-grid">
              {TRANSMIGRATION_MODES.map((mode) => (
                <div
                  key={mode.id}
                  className={`option-card ${transmigration === mode.id ? 'selected' : ''}`}
                  onClick={() => setTransmigration(mode.id)}
                >
                  <div className="card-title">{mode.name}</div>
                  <div className="card-desc">{mode.description}</div>
                  <div className="card-meta">
                    <div className="meta-section">
                      <div className="meta-label">优势</div>
                      <ul className="meta-list">
                        {mode.advantages.slice(0, 2).map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="meta-section">
                      <div className="meta-label">劣势</div>
                      <ul className="meta-list">
                        {mode.disadvantages.slice(0, 2).map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="step-actions">
              <button className="btn btn-secondary" onClick={() => gameStore.getState().setPhase('start')}>
                返回
              </button>
              <button className="btn btn-primary" onClick={() => setStep(1)}>
                下一步
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="setup-step">
            <h3 className="step-title">选择世界类型</h3>
            <p className="step-desc">你将降生于何种世界？世界的灵气浓度决定了修炼的上限与速度。</p>
            <div className="card-grid">
              {WORLD_TYPES.map((world) => (
                <div
                  key={world.id}
                  className={`option-card ${worldType === world.id ? 'selected' : ''}`}
                  onClick={() => setWorldType(world.id)}
                >
                  <div className="card-title">{world.name}</div>
                  <div className="card-desc">{world.description}</div>
                  <div className="card-meta">
                    <div className="meta-section">
                      <div className="meta-label">特色</div>
                      <ul className="meta-list">
                        {world.features.slice(0, 3).map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="step-actions">
              <button className="btn btn-secondary" onClick={() => setStep(0)}>
                上一步
              </button>
              <button className="btn btn-primary" onClick={() => setStep(2)}>
                下一步
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="setup-step">
            <h3 className="step-title">设定身份</h3>
            <p className="step-desc">最后，设定你的性别与姓名。灵根、道体、天赋将由天道随机降下。</p>

            <div className="setup-form">
              <div className="form-group">
                <label className="form-label">姓名</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="请输入姓名"
                  value={name}
                  maxLength={12}
                  onInput={(e: any) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">性别</label>
                <div className="radio-group">
                  <div
                    className={`radio-card ${gender === 'male' ? 'selected' : ''}`}
                    onClick={() => setGender('male')}
                  >
                    <div className="radio-title">男</div>
                    <div className="radio-desc">阳刚之体</div>
                  </div>
                  <div
                    className={`radio-card ${gender === 'female' ? 'selected' : ''}`}
                    onClick={() => setGender('female')}
                  >
                    <div className="radio-title">女</div>
                    <div className="radio-desc">阴柔之体</div>
                  </div>
                </div>
              </div>

              <div className="setup-summary">
                <h4 className="summary-title">命运总览</h4>
                <div className="summary-item">
                  <span className="summary-label">穿越方式</span>
                  <span className="summary-value">{TRANSMIGRATION_MODES.find((t) => t.id === transmigration)?.name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">世界类型</span>
                  <span className="summary-value">{WORLD_TYPES.find((w) => w.id === worldType)?.name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">性别</span>
                  <span className="summary-value">{gender === 'male' ? '男' : '女'}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">姓名</span>
                  <span className="summary-value">{name || '未设定'}</span>
                </div>
                <div className="summary-note">
                  灵根、道体、天赋、容貌将由天道在你降生时随机降下。命运轮盘即将开启。
                </div>
              </div>
            </div>

            <div className="step-actions">
              <button className="btn btn-secondary" onClick={() => setStep(1)}>
                上一步
              </button>
              <button className="btn btn-primary" onClick={handleConfirm}>
                降生
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
