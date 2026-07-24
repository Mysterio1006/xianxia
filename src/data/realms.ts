// src/data/realms.ts
// 境界系统 - 包含世界观隔离与小境界映射
// 法则：所有世界初始寿命上限 = 100，随境界提升而增长，但不同世界增长率与上限不同

import type { RealmDef } from '../types/data';
import type { WorldType } from '../types/core';

export const REALMS: RealmDef[] = [
  { id: 'mortal', index: 0, name: '凡人', description: '尚未踏入超凡门槛的凡夫俗子。', maxLifespan: 100, requiredProgress: 0, breakthroughDifficulty: 0, abilities: [], features: [] },
  { id: 'qi-condensation', index: 1, name: '练气期', description: '引气入体。', maxLifespan: 150, requiredProgress: 100, breakthroughDifficulty: 1, abilities: [], features: [] },
  { id: 'foundation', index: 2, name: '筑基期', description: '筑就道基。', maxLifespan: 300, requiredProgress: 100, breakthroughDifficulty: 2, abilities: [], features: [] },
  { id: 'core-formation', index: 3, name: '金丹期', description: '结成金丹。', maxLifespan: 500, requiredProgress: 100, breakthroughDifficulty: 3, abilities: [], features: [] },
  { id: 'nascent-soul', index: 4, name: '元婴期', description: '元婴出窍。', maxLifespan: 1000, requiredProgress: 100, breakthroughDifficulty: 4, abilities: [], features: [] },
  { id: 'deity-transform', index: 5, name: '化神期', description: '掌握法则。', maxLifespan: 2000, requiredProgress: 100, breakthroughDifficulty: 5, abilities: [], features: [] },
  { id: 'integration', index: 6, name: '合体期', description: '元神合一。', maxLifespan: 5000, requiredProgress: 100, breakthroughDifficulty: 6, abilities: [], features: [] },
  { id: 'mahayana', index: 7, name: '大乘期', description: '法力通天。', maxLifespan: 10000, requiredProgress: 100, breakthroughDifficulty: 7, abilities: [], features: [] },
  { id: 'tribulation', index: 8, name: '渡劫期', description: '九重天劫。', maxLifespan: 20000, requiredProgress: 100, breakthroughDifficulty: 9, abilities: [], features: [] },
  { id: 'true-immortal', index: 9, name: '真仙', description: '飞升仙界。', maxLifespan: Infinity, requiredProgress: 100, breakthroughDifficulty: 10, abilities: [], features: [] },
  { id: 'golden-immortal', index: 10, name: '金仙', description: '开辟世界。', maxLifespan: Infinity, requiredProgress: 100, breakthroughDifficulty: 12, abilities: [], features: [] },
  { id: 'daluo', index: 11, name: '大罗金仙', description: '与道同在。', maxLifespan: Infinity, requiredProgress: 100, breakthroughDifficulty: 15, abilities: [], features: [] },
];

export function getRealmByIndex(index: number): RealmDef | undefined {
  return REALMS[Math.max(0, Math.min(REALMS.length - 1, index))];
}

/** 各世界允许的最高境界索引（物理天花板） */
export function getMaxRealmIndex(worldType: string | undefined): number {
  if (worldType === 'low-martial') return 5;  // 武林神话
  if (worldType === 'high-martial') return 8; // 破碎虚空
  if (worldType === 'xuanhuan') return 7;     // 大乘期（不可飞升）
  return REALMS.length - 1;                    // 修仙界可至大罗金仙
}

/**
 * 各世界随境界递增的寿命上限表。
 * 法则：所有世界凡人期寿命 = 100；境界提升后寿命增加，但武侠世界增长极慢（凡人体系），
 * 高武世界中等增长，玄幻/修仙世界按修仙体系快速增长，最终可达长生。
 */
const LIFESPAN_TABLE: Record<WorldType, number[]> = {
  // 武侠世界：凡人为主，顶尖高手也不过延寿数十载
  'low-martial':  [100, 110, 120, 140, 170, 200, 200, 200, 200, 200, 200, 200],
  // 高武世界：武道通神可延寿，破碎虚空前极限约 500
  'high-martial': [100, 120, 150, 200, 280, 380, 500, 650, 800, 800, 800, 800],
  // 玄幻世界：斗帝可长生，但不可飞升
  'xuanhuan':     [100, 150, 200, 300, 500, 800, 1500, 3000, 5000, 8000, 12000, 20000],
  // 修仙世界：真仙以上长生不死
  'cultivation':  [100, 150, 300, 500, 1000, 2000, 5000, 10000, 20000, Infinity, Infinity, Infinity],
};

/** 根据世界类型与境界返回当前寿命上限（含天花板截断） */
export function getWorldLifespanCap(worldType: string | undefined, realmIndex: number): number {
  const wt = (worldType as WorldType) ?? 'cultivation';
  const table = LIFESPAN_TABLE[wt] ?? LIFESPAN_TABLE['cultivation'];
  const maxIdx = getMaxRealmIndex(worldType);
  const idx = Math.max(0, Math.min(maxIdx, realmIndex));
  return table[idx] ?? 100;
}

/** 核心修复：根据所在世界返回对应的境界名称 */
export function getWorldRealmName(worldType: string | undefined, index: number): string {
  const i = Math.max(0, Math.min(11, index));
  if (worldType === 'low-martial') {
    const names = ['凡人', '三流武者', '二流武者', '一流武者', '宗师', '武林神话'];
    return names[Math.min(i, names.length - 1)];
  }
  if (worldType === 'high-martial') {
    const names = ['凡人', '炼体境', '内气境', '真气境', '罡气境', '武道宗师', '大宗师', '天人合一', '破碎虚空'];
    return names[Math.min(i, names.length - 1)];
  }
  if (worldType === 'xuanhuan') {
    const names = ['凡人', '斗之气', '斗者', '斗师', '大斗师', '斗灵', '斗王', '斗皇', '斗宗', '斗尊', '斗圣', '斗帝'];
    return names[Math.min(i, names.length - 1)];
  }
  return REALMS[i].name; // 修仙界默认
}

/** 核心修复：将 0-100% 映射为修仙界经典的小境界 */
export function getSubRealmName(progress: number): string {
  if (progress < 20) return '前期';
  if (progress < 40) return '前期圆满';
  if (progress < 60) return '中期';
  if (progress < 80) return '中期圆满';
  if (progress < 100) return '后期';
  return '大圆满';
}

/** 寿命是否已耗尽（按世界感知上限判定） */
export function isLifespanExceeded(age: number, realmIndex: number, bonusLifespan?: number, worldType?: string): boolean {
  const cap = getWorldLifespanCap(worldType, realmIndex);
  if (cap === Infinity) return false;
  const effective = cap + (bonusLifespan ?? 0);
  return age > effective;
}
