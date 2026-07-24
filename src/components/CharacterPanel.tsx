// src/components/CharacterPanel.tsx
// 角色状态面板

import type { CharacterState } from '../types/state';
import { getRealmByIndex, getWorldRealmName, getSubRealmName } from '../data/realms';
import { getBloodlineById } from '../data/bloodlines';
import { getTalentById } from '../data/talents';
import { FIVE_ELEMENTS } from '../data/spiritual-roots';
import { TRANSMIGRATION_MODES } from '../data/transmigration';
import { WORLD_TYPES } from '../data/world-types';

interface CharacterPanelProps {
  state: CharacterState;
  onClose: () => void;
}

export function CharacterPanel({ state, onClose }: CharacterPanelProps) {
  const realm = getRealmByIndex(state.realmIndex);
  const world = WORLD_TYPES.find((w) => w.id === state.worldType);
  const trans = TRANSMIGRATION_MODES.find((t) => t.id === state.transmigration);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content character-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">角色状态</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {/* 基础信息 */}
          <section className="panel-section">
            <h3 className="section-title">基础</h3>
            <div className="info-grid">
              <div className="info-cell"><span className="cell-label">姓名</span><span className="cell-value">{state.name || '无名'}</span></div>
              <div className="info-cell"><span className="cell-label">性别</span><span className="cell-value">{state.gender === 'male' ? '男' : state.gender === 'female' ? '女' : '未知'}</span></div>
              <div className="info-cell"><span className="cell-label">年龄</span><span className="cell-value">{state.age}岁</span></div>
              <div className="info-cell"><span className="cell-label">境界</span><span className="cell-value highlight">{getWorldRealmName(state.worldType, state.realmIndex)}</span></div>
              <div className="info-cell"><span className="cell-label">阶位</span><span className="cell-value">{getSubRealmName(state.cultivationProgress)} ({state.cultivationProgress}%)</span></div>
              <div className="info-cell"><span className="cell-label">寿元上限</span><span className="cell-value">{realm?.maxLifespan === Infinity ? '无尽' : realm?.maxLifespan + '年'}</span></div>
              <div className="info-cell"><span className="cell-label">穿越方式</span><span className="cell-value">{trans?.name}</span></div>
              <div className="info-cell"><span className="cell-label">世界类型</span><span className="cell-value">{world?.name}</span></div>
              <div className="info-cell"><span className="cell-label">阵营</span><span className="cell-value">{factionText(state.faction)}</span></div>
              <div className="info-cell"><span className="cell-label">容貌</span><span className="cell-value">{state.appearance?.description || '未定'}</span></div>
            </div>
          </section>

          {/* 灵根 */}
          <section className="panel-section">
            <h3 className="section-title">灵根</h3>
            {state.spiritualRoot ? (
              <div className="root-display">
                <div className="root-grade">品阶：{gradeText(state.spiritualRoot.grade)}</div>
                <div className="root-elements">
                  元素：
                  {state.spiritualRoot.elements.map((el) => (
                    <span key={el} className={`element-tag element-${el}`}>{FIVE_ELEMENTS[el]}</span>
                  ))}
                </div>
                <div className="root-purity">纯度：{state.spiritualRoot.purity}%</div>
                {state.spiritualRoot.mutated && <div className="root-mutated">变异灵根</div>}
              </div>
            ) : (
              <div className="empty-text">尚未觉醒灵根</div>
            )}
          </section>

          {/* 道体 */}
          <section className="panel-section">
            <h3 className="section-title">道体</h3>
            {state.daoBody ? (
              <div className="body-display">
                <div className="body-name">{state.daoBody.name}</div>
                <div className="body-rank">品阶：{state.daoBody.rank}/10</div>
                <div className="body-tags">
                  {state.daoBody.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="empty-text">尚未觉醒道体</div>
            )}
          </section>

          {/* 先天道基 */}
          <section className="panel-section">
            <h3 className="section-title">先天道基</h3>
            <div className="foundation-display">
              <div className="foundation-level">等级：{state.innateFoundation.none ? '无' : state.innateFoundation.level + '级'}</div>
              {state.innateFoundation.perfect && <div className="foundation-perfect">先天道体（满级）</div>}
            </div>
          </section>

          {/* 天赋 */}
          <section className="panel-section">
            <h3 className="section-title">天赋 ({state.talents.length})</h3>
            {state.talents.length > 0 ? (
              <div className="talent-list">
                {state.talents.map((tid) => {
                  const talent = getTalentById(tid);
                  return (
                    <div key={tid} className={`talent-item tier-${talent?.tier}`}>
                      <div className="talent-name">{talent?.name || tid}</div>
                      <div className="talent-desc">{talent?.description || ''}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-text">尚无天赋</div>
            )}
          </section>

          {/* 血脉 */}
          <section className="panel-section">
            <h3 className="section-title">血脉 ({state.bloodlines.length})</h3>
            {state.bloodlines.length > 0 ? (
              <div className="bloodline-list">
                {state.bloodlines.map((bid) => {
                  const blood = getBloodlineById(bid);
                  return (
                    <div key={bid} className={`bloodline-item tier-${blood?.tier}`}>
                      <div className="bloodline-name">{blood?.name || bid}</div>
                      <div className="bloodline-desc">{blood?.description || ''}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-text">尚无血脉</div>
            )}
          </section>

          {/* 法宝 */}
          <section className="panel-section">
            <h3 className="section-title">法宝 ({state.artifacts.length})</h3>
            {state.artifacts.length > 0 ? (
              <div className="artifact-list">
                {state.artifacts.map((art) => (
                  <div key={art.id} className={`artifact-item grade-${art.grade}`}>
                    <div className="artifact-name">{art.name}</div>
                    <div className="artifact-meta">
                      <span className="artifact-grade">{gradeText2(art.grade)}</span>
                      <span className="artifact-years">{art.years}年</span>
                    </div>
                    {art.skills && art.skills.length > 0 && (
                      <div className="artifact-skills">{art.skills.join('、')}</div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-text">尚无法宝</div>
            )}
          </section>

          {/* 灵骨 */}
          <section className="panel-section">
            <h3 className="section-title">灵骨 ({state.spiritBones.length})</h3>
            {state.spiritBones.length > 0 ? (
              <div className="bone-list">
                {state.spiritBones.map((bone) => (
                  <div key={bone.id} className="bone-item">
                    <div className="bone-name">{bone.name}</div>
                    <div className="bone-meta">
                      <span className="bone-slot">{slotText(bone.slot)}</span>
                      <span className="bone-years">{bone.years}年</span>
                    </div>
                    <div className="bone-skill">{bone.skill}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-text">尚无灵骨</div>
            )}
          </section>

          {/* 仙位 */}
          <section className="panel-section">
            <h3 className="section-title">仙位</h3>
            {state.immortalPosition ? (
              <div className="position-display">
                <div className="position-name">{state.immortalPosition.name}</div>
                <div className="position-tier">{positionTierText(state.immortalPosition.tier)}</div>
              </div>
            ) : (
              <div className="empty-text">尚未成就仙位</div>
            )}
            {state.immortalTrial && (
              <div className="trial-display">
                <div className="trial-name">仙位考核进行中</div>
                <div className="trial-progress">
                  {state.immortalTrial.currentStage}/{state.immortalTrial.totalStages}
                </div>
                <div className="trial-deity">目标：{state.immortalTrial.deityName || '未定'}</div>
              </div>
            )}
          </section>

          {/* 妖兽形态 */}
          {state.route === 'beast' && state.beast && (
            <section className="panel-section">
              <h3 className="section-title">妖兽形态</h3>
              <div className="beast-display">
                <div className="beast-name">{state.beast.speciesName}</div>
                <div className="beast-meta">
                  <span>年限：{state.beast.years}年</span>
                  <span>血脉：{state.beast.bloodline}</span>
                </div>
                <div className="beast-elements">
                  元素：
                  {state.beast.elements.map((el) => (
                    <span key={el} className={`element-tag element-${el}`}>{FIVE_ELEMENTS[el]}</span>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 资源 */}
          <section className="panel-section">
            <h3 className="section-title">资源</h3>
            <div className="resource-grid">
              <div className="resource-item">
                <div className="resource-label">灵石</div>
                <div className="resource-value">{state.spiritStones}</div>
              </div>
              <div className="resource-item">
                <div className="resource-label">灵药</div>
                <div className="resource-value">{state.herbs.length}</div>
              </div>
              <div className="resource-item">
                <div className="resource-label">丹药</div>
                <div className="resource-value">{state.pills.length}</div>
              </div>
              <div className="resource-item">
                <div className="resource-label">功法</div>
                <div className="resource-value">{state.techniques.length}</div>
              </div>
            </div>
          </section>

          {/* 标记 */}
          {state.traits && state.traits.length > 0 && (
            <section className="panel-section">
              <h3 className="section-title">特质 ({state.traits.length})</h3>
              <div className="trait-tags">
                {state.traits.map((t) => (
                  <span key={t} className="tag trait-tag">{t}</span>
                ))}
              </div>
            </section>
          )}

          {state.titles && state.titles.length > 0 && (
            <section className="panel-section">
              <h3 className="section-title">称号 ({state.titles.length})</h3>
              <div className="title-tags">
                {state.titles.map((t) => (
                  <span key={t} className="tag title-tag">{t}</span>
                ))}
              </div>
            </section>
          )}

          {state.domains && state.domains.length > 0 && (
            <section className="panel-section">
              <h3 className="section-title">道域 ({state.domains.length})</h3>
              <div className="domain-tags">
                {state.domains.map((d) => (
                  <span key={d} className="tag domain-tag">{d}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function factionText(faction: string | null): string {
  if (!faction) return '未定';
  const map: Record<string, string> = {
    righteous: '正道',
    demonic: '魔道',
    neutral: '中立',
    wild: '散修',
    beast: '妖族',
  };
  return map[faction] || faction;
}

function gradeText(grade: string): string {
  const map: Record<string, string> = {
    none: '无灵根',
    mixed: '五行杂灵根',
    false: '假灵根',
    true: '真灵根',
    mutant: '变异灵根',
    heaven: '天灵根',
    special: '特殊灵根',
  };
  return map[grade] || grade;
}

function gradeText2(grade: string): string {
  const map: Record<string, string> = {
    mortal: '凡器',
    spirit: '灵器',
    treasure: '宝器',
    immortal: '仙器',
    divine: '神器',
    chaos: '混沌灵宝',
  };
  return map[grade] || grade;
}

function slotText(slot: string): string {
  const map: Record<string, string> = {
    weapon: '本命',
    armor: '防御',
    accessory: '饰品',
    talisman: '符箓',
    mount: '坐骑',
    soul: '元神',
  };
  return map[slot] || slot;
}

function positionTierText(tier: number): string {
  const map: Record<number, string> = {
    1: '三级仙位',
    2: '二级仙位',
    3: '一级仙位',
    4: '神王仙位',
  };
  return map[tier] || `${tier}级仙位`;
}