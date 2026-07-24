// src/data/world-types.ts
// 世界类型 - 决定游戏大背景与修炼上限

import type { WorldTypeDef } from '../types/data';
import type { WorldType } from '../types/core';

export const WORLD_TYPES: WorldTypeDef[] = [
  {
    id: 'low-martial',
    name: '低武世界',
    description: '江湖武林，刀光剑影。世人以武犯禁，修仙之说只存于传说。绝顶高手也不过能开碑裂石，腾空数丈。',
    maxRealmIndex: 2,
    spiritDensity: 0.05,
    features: [
      '修炼上限低（最高筑基期）',
      '武林门派林立，江湖纷争不断',
      '修仙者为传说，万中无一',
      '灵气稀薄，修炼极慢',
      '武学登峰造极可敌修仙初期',
    ],
  },
  {
    id: 'high-martial',
    name: '高武世界',
    description: '武道通神，气吞山河。顶尖武者可移山填海，断流分云。修仙者稀少但确实存在，隐世大宗门传承不绝。',
    maxRealmIndex: 4,
    spiritDensity: 0.2,
    features: [
      '修炼上限中（最高元婴期）',
      '武道与仙道并存',
      '大宗门传承不绝',
      '灵气稀薄但可修炼',
      '武学巅峰可比肩低阶修仙者',
    ],
  },
  {
    id: 'xuanhuan',
    name: '玄幻世界',
    description: '斗气魔法，武魂魂环，万千流派并存。修仙者较为常见，宗门林立，强者如云。',
    maxRealmIndex: 7,
    spiritDensity: 0.5,
    features: [
      '修炼上限高（最高大乘期）',
      '武魂/斗气/魔法/修仙多体系并存',
      '宗门林立，强者为尊',
      '灵气浓郁，奇珍异兽遍地',
      '修仙者较为常见',
    ],
  },
  {
    id: 'cultivation',
    name: '修仙世界',
    description: '纯粹修仙界，宗门圣地遍布天地。练气筑基者比比皆是，元婴老怪威震一方，化神大能开辟洞天。',
    maxRealmIndex: 11,
    spiritDensity: 1.0,
    features: [
      '修炼上限最高（可至大罗金仙）',
      '纯粹修仙体系',
      '宗门圣地林立',
      '灵气浓郁，资源丰富',
      '修仙者众多，凡人反成少数',
    ],
  },
];

export function getWorldTypeDef(id: WorldType): WorldTypeDef {
  return WORLD_TYPES.find((w) => w.id === id) ?? WORLD_TYPES[3];
}
