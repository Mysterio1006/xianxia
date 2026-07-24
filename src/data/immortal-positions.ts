// src/data/immortal-positions.ts
// 仙位系统 - 参考原版的神位系统

import type { ImmortalPositionDef } from '../types/data';

export const IMMORTAL_POSITIONS: ImmortalPositionDef[] = [
  // ===== 一级仙位 (tier: 1, 三级神考) =====
  {
    id: 'sword-immortal',
    name: '剑仙',
    description: '剑道至高的仙位，一剑可斩星辰。',
    tier: 'earth',
    corePower: '一剑斩星辰',
    acquisitionCondition: '完成三级仙位考核，剑道感悟圆满',
  },
  {
    id: 'pill-immortal',
    name: '丹仙',
    description: '炼丹至高的仙位，可炼制仙丹。',
    tier: 'earth',
    corePower: '炼制仙丹',
    acquisitionCondition: '完成三级仙位考核，炼丹感悟圆满',
  },
  {
    id: 'formation-immortal',
    name: '阵仙',
    description: '阵法至高的仙位，可布设仙阵。',
    tier: 'earth',
    corePower: '布设仙阵',
    acquisitionCondition: '完成三级仙位考核，阵法感悟圆满',
  },
  {
    id: 'artifact-immortal',
    name: '器仙',
    description: '炼器至高的仙位，可炼制仙器。',
    tier: 'earth',
    corePower: '炼制仙器',
    acquisitionCondition: '完成三级仙位考核，炼器感悟圆满',
  },
  {
    id: 'beast-immortal',
    name: '兽仙',
    description: '驯兽至高的仙位，可驯服仙兽。',
    tier: 'earth',
    corePower: '驯服仙兽',
    acquisitionCondition: '完成三级仙位考核，驯兽感悟圆满',
  },
  // ===== 二级仙位 (tier: 2, 二级神考) =====
  {
    id: 'thunder-immortal',
    name: '雷仙',
    description: '掌控雷霆的仙位，可降九天雷劫。',
    tier: 'heaven',
    corePower: '九天雷劫',
    acquisitionCondition: '完成二级仙位考核，雷道感悟圆满',
  },
  {
    id: 'fire-immortal',
    name: '火仙',
    description: '掌控火焰的仙位，可焚天煮海。',
    tier: 'heaven',
    corePower: '焚天煮海',
    acquisitionCondition: '完成二级仙位考核，火道感悟圆满',
  },
  {
    id: 'ice-immortal',
    name: '冰仙',
    description: '掌控冰雪的仙位，可冰封万里。',
    tier: 'heaven',
    corePower: '冰封万里',
    acquisitionCondition: '完成二级仙位考核，冰道感悟圆满',
  },
  {
    id: 'wind-immortal',
    name: '风仙',
    description: '掌控风的仙位，可御风而行。',
    tier: 'heaven',
    corePower: '御风千里',
    acquisitionCondition: '完成二级仙位考核，风道感悟圆满',
  },
  {
    id: 'dark-immortal',
    name: '魔仙',
    description: '掌控黑暗的仙位，可吞噬万物。',
    tier: 'heaven',
    corePower: '吞噬万物',
    acquisitionCondition: '完成二级仙位考核，魔道感悟圆满',
  },
  {
    id: 'light-immortal',
    name: '光仙',
    description: '掌控光明的仙位，可破邪诛魔。',
    tier: 'heaven',
    corePower: '破邪诛魔',
    acquisitionCondition: '完成二级仙位考核，光道感悟圆满',
  },
  {
    id: 'dragon-immortal',
    name: '龙仙',
    description: '龙族至尊的仙位，可化真龙法相。',
    tier: 'heaven',
    corePower: '真龙法相',
    acquisitionCondition: '完成二级仙位考核，龙族血脉圆满',
  },
  {
    id: 'phoenix-immortal',
    name: '凤仙',
    description: '凤凰至尊的仙位，可九转涅槃。',
    tier: 'heaven',
    corePower: '九转涅槃',
    acquisitionCondition: '完成二级仙位考核，凤凰血脉圆满',
  },
  // ===== 一级仙位 (tier: 3, 一级神考) =====
  {
    id: 'sword-emperor',
    name: '剑帝',
    description: '剑道巅峰的仙位，一剑可斩大道。',
    tier: 'golden',
    corePower: '一剑斩大道',
    acquisitionCondition: '完成一级仙位考核，剑道至尊',
  },
  {
    id: 'pill-emperor',
    name: '丹帝',
    description: '炼丹巅峰的仙位，可炼制神丹。',
    tier: 'golden',
    corePower: '炼制神丹',
    acquisitionCondition: '完成一级仙位考核，炼丹至尊',
  },
  {
    id: 'formation-emperor',
    name: '阵帝',
    description: '阵法巅峰的仙位，可布设神阵。',
    tier: 'golden',
    corePower: '布设神阵',
    acquisitionCondition: '完成一级仙位考核，阵法至尊',
  },
  {
    id: 'thunder-emperor',
    name: '雷帝',
    description: '雷霆巅峰的仙位，可降万雷归宗。',
    tier: 'golden',
    corePower: '万雷归宗',
    acquisitionCondition: '完成一级仙位考核，雷道至尊',
  },
  {
    id: 'fire-emperor',
    name: '火帝',
    description: '火焰巅峰的仙位，可焚尽万物。',
    tier: 'golden',
    corePower: '焚尽万物',
    acquisitionCondition: '完成一级仙位考核，火道至尊',
  },
  {
    id: 'dragon-emperor',
    name: '龙帝',
    description: '龙族至尊的仙位，可化祖龙法相。',
    tier: 'golden',
    corePower: '祖龙法相',
    acquisitionCondition: '完成一级仙位考核，龙族至尊',
  },
  // ===== 神王仙位 (tier: 4, 神王级神考) =====
  {
    id: 'sword-ancestor',
    name: '剑祖',
    description: '剑道源头的仙位，万剑之祖，一剑可斩时空。',
    tier: 'ancestor',
    corePower: '万剑之祖',
    acquisitionCondition: '完成神王级考核，剑道源头',
  },
  {
    id: 'dao-ancestor',
    name: '道祖',
    description: '大道源头的仙位，与道同在，无处不在。',
    tier: 'ancestor',
    corePower: '与道同在',
    acquisitionCondition: '完成神王级考核，大道源头',
  },
  {
    id: 'immortal-emperor',
    name: '仙帝',
    description: '仙界至尊的仙位，统御万仙，威震三界。',
    tier: 'ancestor',
    corePower: '统御万仙',
    acquisitionCondition: '完成神王级考核，仙界至尊',
  },
  {
    id: 'demon-emperor',
    name: '魔帝',
    description: '魔道至尊的仙位，统御万魔，威震幽冥。',
    tier: 'ancestor',
    corePower: '统御万魔',
    acquisitionCondition: '完成神王级考核，魔道至尊',
  },
  {
    id: 'beast-emperor',
    name: '兽帝',
    description: '妖兽至尊的仙位，统御万兽，威震山河。',
    tier: 'ancestor',
    corePower: '统御万兽',
    acquisitionCondition: '完成神王级考核，妖兽至尊',
  },
  {
    id: 'chaos-ancestor',
    name: '混沌祖仙',
    description: '混沌源头的仙位，开天辟地，超脱一切。',
    tier: 'ancestor',
    corePower: '开天辟地',
    acquisitionCondition: '完成神王级考核，混沌源头',
  },
];

export function getImmortalPositionById(id: string): ImmortalPositionDef | undefined {
  return IMMORTAL_POSITIONS.find((p) => p.id === id);
}

export function getImmortalPositionsByTier(tier: string): ImmortalPositionDef[] {
  return IMMORTAL_POSITIONS.filter((p) => p.tier === tier);
}
