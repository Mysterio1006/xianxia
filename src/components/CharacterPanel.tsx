// src/components/CharacterPanel.tsx
// 角色状态面板 - 按世界观物理隔离显示，修复特质/称号只显示 ID 的问题

import type { CharacterState } from '../types/state';
import { getRealmByIndex, getWorldRealmName, getSubRealmName, getWorldLifespanCap } from '../data/realms';
import { getBloodlineById } from '../data/bloodlines';
import { getTalentById } from '../data/talents';
import { FIVE_ELEMENTS } from '../data/spiritual-roots';
import { TRANSMIGRATION_MODES } from '../data/transmigration';
import { WORLD_TYPES } from '../data/world-types';
import { getTraitText, getTitleText } from '../engine/effects';

interface CharacterPanelProps {
  state: CharacterState;
  onClose: () => void;
}

export function CharacterPanel({ state, onClose }: CharacterPanelProps) {
  const realm = getRealmByIndex(state.realmIndex);
  const world = WORLD_TYPES.find((w) => w.id === state.worldType);
  const trans = TRANSMIGRATION_MODES.find((t) => t.id === state.transmigration);
  const wt = state.worldType;

  // 世界观物理隔离：决定哪些板块可见
  const isMartialWorld = wt === 'low-martial' || wt === 'high-martial';
  const isLowMartial = wt === 'low-martial';
  const isCultivationWorld = wt === 'cultivation' || wt === 'xuanhuan';
  // 低武世界禁绝：灵根/道体/法宝/灵骨/仙位/先天道基（改为根骨）
  const showSpiritualRoot = isCultivationWorld;
  const showDaoBody = isCultivationWorld;
  const showInnateFoundation = isCultivationWorld;
  const showArtifacts = !isLowMartial; // 高武可显神兵，武侠世界改为"随身物件"
  const showSpiritBones = isCultivationWorld;
  const showImmortalPosition = wt === 'cultivation'; // 仅修仙界可飞升
  const showBeastRoute = state.route === 'beast';

  // 寿命上限（按世界感知）
  const lifespanCap = getWorldLifespanCap(wt, state.realmIndex);
  const lifespanText = lifespanCap === Infinity ? '无尽（长生）' : `${lifespanCap} 年`;

  // 善业/恶业（karma 正为善业，负为恶业）
  const karma = state.karma ?? 0;
  const goodKarma = karma > 0 ? karma : 0;
  const evilKarma = karma < 0 ? -karma : 0;

  // 声望
  const reputation = state.reputation ?? 0;

  // 敌对关系：从 flags 派生
  const enemyFlags: { key: string; label: string }[] = [];
  if (state.flags?.hasEnemy) enemyFlags.push({ key: 'hasEnemy', label: '生死仇敌' });
  if (state.flags?.['hunted-by-enemy']) enemyFlags.push({ key: 'hunted-by-enemy', label: '遭仇敌追杀' });
  if (state.flags?.['wanted-by-sect']) enemyFlags.push({ key: 'wanted-by-sect', label: '为宗门通缉' });
  if (state.flags?.['auction-enemy']) enemyFlags.push({ key: 'auction-enemy', label: '拍卖会结仇' });
  if (state.flags?.['blackmarket-enemy']) enemyFlags.push({ key: 'blackmarket-enemy', label: '得罪黑市' });
  if (state.flags?.['sect-enmity']) enemyFlags.push({ key: 'sect-enmity', label: '宗门结怨' });
  if (state.flags?.['hated-by-demonic']) enemyFlags.push({ key: 'hated-by-demonic', label: '为魔修所忌' });
  if (state.flags?.['hated-by-immortals']) enemyFlags.push({ key: 'hated-by-immortals', label: '为仙人所忌' });

  // 情缘：从 flags 派生
  const romanceFlags: { key: string; label: string }[] = [];
  if (state.flags?.hasCompanion) romanceFlags.push({ key: 'hasCompanion', label: '已缔道侣' });
  if (state.flags?.metConfidante) romanceFlags.push({ key: 'metConfidante', label: '红颜知己' });
  if (state.flags?.rmMetFemaleConfidante) romanceFlags.push({ key: 'rmMetFemaleConfidante', label: '红颜知己' });
  if (state.flags?.rmMetMaleConfidante) romanceFlags.push({ key: 'rmMetMaleConfidante', label: '蓝颜知己' });
  if (state.flags?.rmMetMortalLove) romanceFlags.push({ key: 'rmMetMortalLove', label: '凡间情缘' });
  if (state.flags?.moLanternFated) romanceFlags.push({ key: 'moLanternFated', label: '花灯良缘' });
  if (state.flags?.moMortalRomance) romanceFlags.push({ key: 'moMortalRomance', label: '凡间情缘' });
  if (state.flags?.daoCompanionMarried) romanceFlags.push({ key: 'daoCompanionMarried', label: '与道侣缔约' });
  if (state.flags?.daoCompanionBetrayed) romanceFlags.push({ key: 'daoCompanionBetrayed', label: '道侣背叛' });

  // 师徒
  const hasDisciple = !!state.flags?.hasDisciple;

  // 货币文本：武侠世界称"银两"，其它称"灵石"
  const currencyLabel = isLowMartial ? '银两' : '灵石';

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
              <div className="info-cell"><span className="cell-label">{isMartialWorld ? '武学境界' : '修为境界'}</span><span className="cell-value highlight">{getWorldRealmName(state.worldType, state.realmIndex)}</span></div>
              <div className="info-cell"><span className="cell-label">阶位</span><span className="cell-value">{getSubRealmName(state.cultivationProgress)} ({state.cultivationProgress}%)</span></div>
              <div className="info-cell"><span className="cell-label">寿元上限</span><span className="cell-value">{lifespanText}</span></div>
              {trans && <div className="info-cell"><span className="cell-label">穿越方式</span><span className="cell-value">{trans.name}</span></div>}
              <div className="info-cell"><span className="cell-label">世界类型</span><span className="cell-value">{world?.name}</span></div>
              <div className="info-cell"><span className="cell-label">阵营</span><span className="cell-value">{factionText(state.faction, wt)}</span></div>
              <div className="info-cell"><span className="cell-label">{isMartialWorld ? '武途分支' : '修道分支'}</span><span className="cell-value">{storyBranchText(state.storyBranch, wt)}</span></div>
              <div className="info-cell"><span className="cell-label">容貌</span><span className="cell-value">{state.appearance?.description || '未定'}</span></div>
            </div>
          </section>

          {/* 业力与声望 */}
          <section className="panel-section">
            <h3 className="section-title">德行声望</h3>
            <div className="info-grid">
              <div className="info-cell"><span className="cell-label">善业</span><span className="cell-value" style={{ color: '#5fd17a' }}>{goodKarma}</span></div>
              <div className="info-cell"><span className="cell-label">恶业</span><span className="cell-value" style={{ color: '#e06c6c' }}>{evilKarma}</span></div>
              <div className="info-cell"><span className="cell-label">声望</span><span className="cell-value">{reputation}</span></div>
              <div className="info-cell"><span className="cell-label">{isLowMartial ? '江湖名号' : '道号'}</span><span className="cell-value">{state.name || '未定'}</span></div>
            </div>
          </section>

          {/* 敌对关系 */}
          <section className="panel-section">
            <h3 className="section-title">敌对关系 ({enemyFlags.length})</h3>
            {enemyFlags.length > 0 ? (
              <div className="trait-tags">
                {enemyFlags.map((e) => (
                  <span key={e.key} className="tag enemy-tag">{e.label}</span>
                ))}
              </div>
            ) : (
              <div className="empty-text">目前并无仇家</div>
            )}
          </section>

          {/* 情缘 */}
          <section className="panel-section">
            <h3 className="section-title">情缘 ({romanceFlags.length})</h3>
            {romanceFlags.length > 0 ? (
              <div className="trait-tags">
                {romanceFlags.map((r) => (
                  <span key={r.key} className="tag romance-tag">{r.label}</span>
                ))}
              </div>
            ) : (
              <div className="empty-text">尚无情缘纠葛</div>
            )}
          </section>

          {/* 师徒 */}
          <section className="panel-section">
            <h3 className="section-title">师徒</h3>
            {hasDisciple ? (
              <div className="trait-tags">
                <span className="tag disciple-tag">已收弟子</span>
                {state.flags?.discipleGraduated && <span className="tag">弟子已出师</span>}
                {state.flags?.discipleBetrayed && <span className="tag enemy-tag">弟子背叛</span>}
              </div>
            ) : (
              <div className="empty-text">尚未收徒</div>
            )}
          </section>

          {/* 灵根（仅修仙/玄幻） */}
          {showSpiritualRoot && (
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
          )}

          {/* 武侠世界：以"武学根骨"替代灵根 */}
          {isMartialWorld && (
            <section className="panel-section">
              <h3 className="section-title">武学根骨</h3>
              <div className="root-display">
                <div className="root-grade">{isLowMartial ? '江湖武者，凭武学修为行走江湖' : '武道根骨，内力深厚'}</div>
                <div className="root-elements">武途：{getWorldRealmName(state.worldType, state.realmIndex)}</div>
              </div>
            </section>
          )}

          {/* 道体（仅修仙/玄幻） */}
          {showDaoBody && (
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
          )}

          {/* 先天道基（仅修仙/玄幻） */}
          {showInnateFoundation && (
            <section className="panel-section">
              <h3 className="section-title">先天道基</h3>
              <div className="foundation-display">
                <div className="foundation-level">等级：{state.innateFoundation.none ? '无' : state.innateFoundation.level + '级'}</div>
                {state.innateFoundation.perfect && <div className="foundation-perfect">先天道体（满级）</div>}
              </div>
            </section>
          )}

          {/* 天赋 */}
          <section className="panel-section">
            <h3 className="section-title">{isMartialWorld ? '武学天赋' : '天赋'} ({state.talents.length})</h3>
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

          {/* 血脉（仅修仙/玄幻） */}
          {isCultivationWorld && (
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
          )}

          {/* 法宝/神兵 */}
          {showArtifacts && (
            <section className="panel-section">
              <h3 className="section-title">{wt === 'high-martial' ? '神兵利器' : '法宝'} ({state.artifacts.length})</h3>
              {state.artifacts.length > 0 ? (
                <div className="artifact-list">
                  {state.artifacts.map((art) => (
                    <div key={art.id} className={`artifact-item grade-${art.grade}`}>
                      <div className="artifact-name">{art.name}</div>
                      <div className="artifact-meta">
                        <span className="artifact-grade">{gradeText2(art.grade, wt)}</span>
                        <span className="artifact-years">{art.years}年</span>
                      </div>
                      {art.skills && art.skills.length > 0 && (
                        <div className="artifact-skills">{art.skills.join('、')}</div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-text">{wt === 'high-martial' ? '尚无神兵' : '尚无法宝'}</div>
              )}
            </section>
          )}

          {/* 灵骨（仅修仙/玄幻） */}
          {showSpiritBones && (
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
          )}

          {/* 仙位（仅修仙界） */}
          {showImmortalPosition && (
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
          )}

          {/* 妖兽形态 / 灵宠 */}
          {(showBeastRoute || state.flags?.hasSpiritBeast || state.flags?.['has-beast-pet']) && (
            <section className="panel-section">
              <h3 className="section-title">{showBeastRoute ? '妖兽形态' : '灵宠'}</h3>
              {state.beast ? (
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
              ) : (
                <div className="empty-text">{state.flags?.hasSpiritBeast || state.flags?.['has-beast-pet'] ? '已契灵宠（详情未录）' : '尚未收服灵宠'}</div>
              )}
            </section>
          )}

          {/* 资源 */}
          <section className="panel-section">
            <h3 className="section-title">资源</h3>
            <div className="resource-grid">
              <div className="resource-item">
                <div className="resource-label">{currencyLabel}</div>
                <div className="resource-value">{state.spiritStones}</div>
              </div>
              {isCultivationWorld && (
                <>
                  <div className="resource-item">
                    <div className="resource-label">灵药</div>
                    <div className="resource-value">{state.herbs.length}</div>
                  </div>
                  <div className="resource-item">
                    <div className="resource-label">丹药</div>
                    <div className="resource-value">{state.pills.length}</div>
                  </div>
                </>
              )}
              <div className="resource-item">
                <div className="resource-label">{isMartialWorld ? '秘籍' : '功法'}</div>
                <div className="resource-value">{state.techniques.length}</div>
              </div>
            </div>
          </section>

          {/* 特质（使用文本字典） */}
          {state.traits && state.traits.length > 0 && (
            <section className="panel-section">
              <h3 className="section-title">特质 ({state.traits.length})</h3>
              <div className="trait-tags">
                {state.traits.map((t) => (
                  <span key={t} className="tag trait-tag" title={t}>{getTraitText(t)}</span>
                ))}
              </div>
            </section>
          )}

          {state.titles && state.titles.length > 0 && (
            <section className="panel-section">
              <h3 className="section-title">称号 ({state.titles.length})</h3>
              <div className="title-tags">
                {state.titles.map((t) => (
                  <span key={t} className="tag title-tag" title={t}>{getTitleText(t)}</span>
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

          {/* 当前状态标记 */}
          <section className="panel-section">
            <h3 className="section-title">当前状态</h3>
            <div className="trait-tags">
              {state.flags?.injured && <span className="tag warn-tag">轻伤</span>}
              {state.flags?.severelyInjured && <span className="tag danger-tag">重伤</span>}
              {state.flags?.poisoned && <span className="tag danger-tag">中毒</span>}
              {state.flags?.deviation && <span className="tag danger-tag">走火入魔</span>}
              {state.flags?.minorDeviation && <span className="tag warn-tag">气岔</span>}
              {state.flags?.heartDemonStirring && <span className="tag danger-tag">心魔暗生</span>}
              {state.flags?.cursed && <span className="tag danger-tag">中诅咒</span>}
              {!state.flags?.injured && !state.flags?.severelyInjured && !state.flags?.poisoned && !state.flags?.deviation && !state.flags?.heartDemonStirring && !state.flags?.cursed && (
                <span className="tag safe-tag">安然无恙</span>
              )}
            </div>
          </section>

          {state.dead && (
            <section className="panel-section">
              <h3 className="section-title" style={{ color: '#e06c6c' }}>已陨落</h3>
              <div className="empty-text">死因：{state.deathReason || '未知'}</div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function factionText(faction: string | null, worldType?: string): string {
  if (!faction) return '未定';
  const isMartial = worldType === 'low-martial' || worldType === 'high-martial';
  const map: Record<string, string> = {
    righteous: isMartial ? '名门正派' : '正道',
    demonic: isMartial ? '邪教魔门' : '魔道',
    neutral: '中立',
    wild: isMartial ? '江湖散人' : '散修',
    beast: '妖族',
  };
  return map[faction] || faction;
}

function storyBranchText(branch: number | null, worldType?: string): string {
  if (branch === null || branch === undefined) return '未定';
  const isMartial = worldType === 'low-martial' || worldType === 'high-martial';
  if (isMartial) {
    if (branch === 1) return '名门正派弟子';
    if (branch === 2) return '邪门魔道弟子';
    if (branch === 3) return '江湖散人';
  } else {
    if (branch === 1) return '正道宗门弟子';
    if (branch === 2) return '魔道宗门弟子';
    if (branch === 3) return '散修';
  }
  return '未定';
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

function gradeText2(grade: string, worldType?: string): string {
  const isMartial = worldType === 'low-martial' || worldType === 'high-martial';
  if (isMartial) {
    const map: Record<string, string> = {
      mortal: '凡兵',
      spirit: '精铁兵器',
      treasure: '神兵',
      immortal: '仙兵',
      divine: '神器',
      chaos: '混沌神兵',
    };
    return map[grade] || grade;
  }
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
