// src/data/spiritual-roots.ts
// 灵根系统 - 参考凡人修仙传的灵根体系

import type { SpiritualRootDef } from '../types/data';
import type { SpiritElement, SpiritualRootGrade } from '../types/core';

/** 五行灵根（参考凡人修仙传） */
export const FIVE_ELEMENTS: Record<SpiritElement, string> = {
  metal: '金',
  wood: '木',
  water: '水',
  fire: '火',
  earth: '土',
  thunder: '雷',
  wind: '风',
  ice: '冰',
  dark: '暗',
  light: '光',
};

/** 单元素灵根（天灵根） - 修炼最快 */
export const HEAVEN_ROOTS: SpiritualRootDef[] = [
  {
    grade: 'heaven',
    name: '金灵根',
    description: '单一金属性天灵根，金锐破甲，攻伐无双。修炼速度极快，剑修首选。',
    elements: ['metal'],
    cultivationSpeedModifier: 2.0,
    breakthroughModifier: 1.5,
  },
  {
    grade: 'heaven',
    name: '木灵根',
    description: '单一木属性天灵根，生机盎然，寿元绵长。炼丹师首选，木系法术生生不息。',
    elements: ['wood'],
    cultivationSpeedModifier: 2.0,
    breakthroughModifier: 1.4,
  },
  {
    grade: 'heaven',
    name: '水灵根',
    description: '单一水属性天灵根，柔韧灵动，攻防兼备。符箓师偏爱，水法浩瀚。',
    elements: ['water'],
    cultivationSpeedModifier: 2.0,
    breakthroughModifier: 1.4,
  },
  {
    grade: 'heaven',
    name: '火灵根',
    description: '单一火属性天灵根，焚天煮海，攻伐无双。炼丹炼器首选，火法霸道。',
    elements: ['fire'],
    cultivationSpeedModifier: 2.0,
    breakthroughModifier: 1.5,
  },
  {
    grade: 'heaven',
    name: '土灵根',
    description: '单一土属性天灵根，厚德载物，防御无双。阵法师首选，土法厚重。',
    elements: ['earth'],
    cultivationSpeedModifier: 2.0,
    breakthroughModifier: 1.4,
  },
];

/** 异灵根（变异天灵根） - 极其罕见，威力惊人 */
export const VARIANT_HEAVEN_ROOTS: SpiritualRootDef[] = [
  {
    grade: 'heaven',
    name: '雷灵根',
    description: '变异雷属性天灵根，雷霆万钧，破邪诛魔。修雷法者，威力惊天，渡劫有优势。',
    elements: ['thunder'],
    cultivationSpeedModifier: 2.2,
    breakthroughModifier: 1.8,
  },
  {
    grade: 'heaven',
    name: '风灵根',
    description: '变异风属性天灵根，飘逸无踪，速度无双。御剑飞行首选，风法凌厉。',
    elements: ['wind'],
    cultivationSpeedModifier: 2.2,
    breakthroughModifier: 1.6,
  },
  {
    grade: 'heaven',
    name: '冰灵根',
    description: '变异冰属性天灵根，冰封万里，寒彻九幽。攻防一体，冰法凌厉。',
    elements: ['ice'],
    cultivationSpeedModifier: 2.2,
    breakthroughModifier: 1.6,
  },
  {
    grade: 'heaven',
    name: '暗灵根',
    description: '变异暗属性天灵根，吞噬万物，无声无息。魔修首选，暗法诡异。',
    elements: ['dark'],
    cultivationSpeedModifier: 2.2,
    breakthroughModifier: 1.7,
  },
  {
    grade: 'heaven',
    name: '光灵根',
    description: '变异光属性天灵根，神圣庄严，破邪诛魔。正道首选，光法浩然。',
    elements: ['light'],
    cultivationSpeedModifier: 2.2,
    breakthroughModifier: 1.7,
  },
];

/** 真灵根（2-3种属性） - 修炼较快 */
export const TRUE_ROOTS: SpiritualRootDef[] = [
  {
    grade: 'true',
    name: '金水真灵根',
    description: '金水双属性真灵根，刚柔并济，攻防兼备。修炼较快。',
    elements: ['metal', 'water'],
    cultivationSpeedModifier: 1.3,
    breakthroughModifier: 1.1,
  },
  {
    grade: 'true',
    name: '木火真灵根',
    description: '木火双属性真灵根，木生火旺，攻伐为主。炼丹师偏爱。',
    elements: ['wood', 'fire'],
    cultivationSpeedModifier: 1.3,
    breakthroughModifier: 1.1,
  },
  {
    grade: 'true',
    name: '水木真灵根',
    description: '水木双属性真灵根，生生不息，恢复力强。寿元较长。',
    elements: ['water', 'wood'],
    cultivationSpeedModifier: 1.3,
    breakthroughModifier: 1.1,
  },
  {
    grade: 'true',
    name: '火土真灵根',
    description: '火土双属性真灵根，火生土旺，防御坚固。',
    elements: ['fire', 'earth'],
    cultivationSpeedModifier: 1.3,
    breakthroughModifier: 1.1,
  },
  {
    grade: 'true',
    name: '金木真灵根',
    description: '金木双属性真灵根，金克木而生火，五行相生相克。',
    elements: ['metal', 'wood'],
    cultivationSpeedModifier: 1.3,
    breakthroughModifier: 1.1,
  },
  {
    grade: 'true',
    name: '水土真灵根',
    description: '水土双属性真灵根，土克水而生木，五行流转。',
    elements: ['water', 'earth'],
    cultivationSpeedModifier: 1.3,
    breakthroughModifier: 1.1,
  },
  {
    grade: 'true',
    name: '三属性真灵根',
    description: '三种五行属性组合的真灵根，修炼速度尚可，是修仙界的主流。',
    elements: ['metal', 'wood', 'water'],
    cultivationSpeedModifier: 1.0,
    breakthroughModifier: 1.0,
  },
];

/** 假灵根（4-5种属性） - 修炼缓慢 */
export const FALSE_ROOTS: SpiritualRootDef[] = [
  {
    grade: 'false',
    name: '四属性假灵根',
    description: '四种五行属性组合的假灵根，灵根驳杂，修炼缓慢，但可修炼多种法术。',
    elements: ['metal', 'wood', 'water', 'fire'],
    cultivationSpeedModifier: 0.5,
    breakthroughModifier: 0.7,
  },
  {
    grade: 'mixed',
    name: '五行杂灵根',
    description: '五行俱全的杂灵根，灵根最驳杂，修炼极慢。但若机缘足够，五行相生可悟大道。',
    elements: ['metal', 'wood', 'water', 'fire', 'earth'],
    cultivationSpeedModifier: 0.3,
    breakthroughModifier: 0.5,
  },
];

/** 特殊灵根 - 顶级存在 */
export const SPECIAL_ROOTS: SpiritualRootDef[] = [
  {
    grade: 'special',
    name: '混沌灵根',
    description: '万古难寻的混沌灵根，包容万物，可修炼一切功法。修炼速度极快，无瓶颈。',
    elements: ['metal', 'wood', 'water', 'fire', 'earth', 'thunder', 'wind', 'ice', 'dark', 'light'],
    cultivationSpeedModifier: 3.0,
    breakthroughModifier: 2.5,
    startingRealmIndex: 1,
  },
  {
    grade: 'special',
    name: '鸿蒙灵根',
    description: '开天辟地前的鸿蒙灵根，超脱五行，直指大道。修者必成大器。',
    elements: ['metal', 'wood', 'water', 'fire', 'earth', 'thunder', 'wind', 'ice', 'dark', 'light'],
    cultivationSpeedModifier: 3.5,
    breakthroughModifier: 3.0,
    startingRealmIndex: 2,
  },
  {
    grade: 'special',
    name: '先天道体灵根',
    description: '先天道体所配灵根，无需引气入体，与天地法则相通。修炼速度无可匹敌。',
    elements: ['metal', 'wood', 'water', 'fire', 'earth'],
    cultivationSpeedModifier: 4.0,
    breakthroughModifier: 3.5,
    startingRealmIndex: 2,
  },
];

/** 变异灵根 - 罕见的特殊组合 */
export const MUTANT_ROOTS: SpiritualRootDef[] = [
  {
    grade: 'mutant',
    name: '雷火变异灵根',
    description: '雷火双变异灵根，威力惊天，攻伐无双。但易遭天妒。',
    elements: ['thunder', 'fire'],
    cultivationSpeedModifier: 1.8,
    breakthroughModifier: 1.4,
  },
  {
    grade: 'mutant',
    name: '冰风变异灵根',
    description: '冰风双变异灵根，飘逸绝伦，速度无双。冰封千里。',
    elements: ['ice', 'wind'],
    cultivationSpeedModifier: 1.8,
    breakthroughModifier: 1.4,
  },
  {
    grade: 'mutant',
    name: '光暗变异灵根',
    description: '光暗双变异灵根，正邪同修，难以驾驭。但若成功，威力无穷。',
    elements: ['light', 'dark'],
    cultivationSpeedModifier: 1.9,
    breakthroughModifier: 1.5,
  },
];

export const NO_ROOT: SpiritualRootDef = {
  grade: 'none',
  name: '无灵根',
  description: '毫无灵根资质，注定无法踏入修仙之门。除非有大机缘改换骨血，否则只能做一辈子凡人。',
  elements: [],
  cultivationSpeedModifier: 0,
  breakthroughModifier: 0,
};

/** 所有灵根列表 */
export const ALL_ROOTS: SpiritualRootDef[] = [
  ...HEAVEN_ROOTS,
  ...VARIANT_HEAVEN_ROOTS,
  ...TRUE_ROOTS,
  ...FALSE_ROOTS,
  ...MUTANT_ROOTS,
  ...SPECIAL_ROOTS,
  NO_ROOT,
];

/** 灵根品阶排序 */
export const GRADE_ORDER: Record<SpiritualRootGrade, number> = {
  none: 0,
  mixed: 1,
  false: 2,
  true: 3,
  mutant: 4,
  heaven: 5,
  special: 6,
};

export function getRootByName(name: string): SpiritualRootDef | undefined {
  return ALL_ROOTS.find((r) => r.name === name);
}

export function compareGrade(a: SpiritualRootGrade, b: SpiritualRootGrade): number {
  return GRADE_ORDER[a] - GRADE_ORDER[b];
}

/** 随机生成灵根（按概率） */
export function rollSpiritualRoot(): SpiritualRootDef {
  const roll = Math.random();
  // 概率分布
  // 50% 杂灵根/假灵根
  // 25% 真灵根
  // 15% 天灵根（五行）
  // 7% 变异天灵根
  // 2% 变异双灵根
  // 0.9% 特殊灵根
  // 0.1% 无灵根
  if (roll < 0.001) return NO_ROOT;
  if (roll < 0.01) return SPECIAL_ROOTS[Math.floor(Math.random() * SPECIAL_ROOTS.length)];
  if (roll < 0.03) return MUTANT_ROOTS[Math.floor(Math.random() * MUTANT_ROOTS.length)];
  if (roll < 0.10) return VARIANT_HEAVEN_ROOTS[Math.floor(Math.random() * VARIANT_HEAVEN_ROOTS.length)];
  if (roll < 0.25) return HEAVEN_ROOTS[Math.floor(Math.random() * HEAVEN_ROOTS.length)];
  if (roll < 0.50) return TRUE_ROOTS[Math.floor(Math.random() * TRUE_ROOTS.length)];
  return FALSE_ROOTS[Math.floor(Math.random() * FALSE_ROOTS.length)];
}
