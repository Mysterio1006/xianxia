// src/data/dao-bodies.ts
// 道体/特殊体质系统

import type { DaoBodyDef } from '../types/data';

export const DAO_BODIES: DaoBodyDef[] = [
  // ===== 剑体类 =====
  {
    id: 'innate-sword-body',
    name: '先天剑体',
    category: 'sword',
    description: '天生剑骨，与剑相通。修炼剑诀速度加倍，剑法威力大增。',
    rank: 9,
    requiredElements: ['metal'],
    bonuses: ['剑法修炼速度+100%', '剑法威力+50%', '剑意感悟+30%'],
    tags: ['剑修首选', '先天道体', 'metal'],
  },
  {
    id: 'undying-sword-body',
    name: '不灭剑体',
    category: 'sword',
    description: '人剑合一，肉身即剑。受伤可化为剑气修复，难以彻底消灭。',
    rank: 10,
    requiredElements: ['metal'],
    bonuses: ['肉身即剑', '受伤修复+200%', '剑气护体'],
    tags: ['顶级剑体', '不灭', 'metal'],
  },
  // ===== 火体类 =====
  {
    id: 'innate-flame-body',
    name: '先天火灵体',
    category: 'flame',
    description: '天生亲和火焰，可吞噬万火为己用。修炼火系功法速度加倍。',
    rank: 9,
    requiredElements: ['fire'],
    bonuses: ['火法修炼速度+100%', '火法威力+50%', '免疫普通火焰'],
    tags: ['火修首选', '先天道体', 'fire'],
  },
  {
    id: 'nine-sun-body',
    name: '九阳之体',
    category: 'flame',
    description: '体内蕴含九阳真火，至阳至刚。可炼化一切阴邪，但易走火入魔。',
    rank: 10,
    requiredElements: ['fire', 'light'],
    bonuses: ['至阳真火', '克制阴邪', '威能惊天'],
    tags: ['顶级火体', '九阳', 'fire', 'light'],
  },
  // ===== 冰体类 =====
  {
    id: 'ice-jade-body',
    name: '冰肌玉骨体',
    category: 'ice',
    description: '天生冰肌玉骨，至阴至寒。修炼冰系功法速度加倍，免疫寒毒。',
    rank: 9,
    requiredElements: ['ice', 'water'],
    bonuses: ['冰法修炼速度+100%', '免疫寒毒', '冰法威力+50%'],
    tags: ['冰修首选', '先天道体', 'ice'],
  },
  {
    id: 'nine-yin-body',
    name: '九阴之体',
    category: 'ice',
    description: '体内蕴含九阴真水，至阴至柔。可冰封万里，但易阴气过盛。',
    rank: 10,
    requiredElements: ['ice', 'water'],
    bonuses: ['九阴真水', '冰封万里', '至阴'],
    tags: ['顶级冰体', '九阴', 'ice'],
  },
  // ===== 雷体类 =====
  {
    id: 'thunder-emperor-body',
    name: '雷帝之体',
    category: 'thunder',
    description: '天生雷帝血脉，掌控万雷。修炼雷系功法速度加倍，渡劫有奇效。',
    rank: 10,
    requiredElements: ['thunder'],
    bonuses: ['雷法修炼速度+100%', '渡劫成功率+30%', '雷法威力+60%'],
    tags: ['雷修首选', '顶级道体', 'thunder'],
  },
  {
    id: 'wind-spirit-body',
    name: '风灵之体',
    category: 'spirit',
    description: '天生风灵，身轻如燕。速度无双，可御风而行。',
    rank: 8,
    requiredElements: ['wind'],
    bonuses: ['速度+80%', '御风而行', '风法威力+40%'],
    tags: ['风修首选', '速度', 'wind'],
  },
  // ===== 毒体类 =====
  {
    id: 'ten-thousand-poison-body',
    name: '万毒不侵体',
    category: 'poison',
    description: '万毒不侵之体，可吞噬万毒。修炼毒功速度加倍，自身免疫剧毒。',
    rank: 9,
    bonuses: ['万毒不侵', '毒功修炼+100%', '可吞噬剧毒'],
    tags: ['毒修首选', '万毒不侵'],
  },
  {
    id: 'heaven-poison-body',
    name: '天毒之体',
    category: 'poison',
    description: '天毒入体，所到之处寸草不生。至毒之物，但易遭天妒。',
    rank: 10,
    bonuses: ['天毒之体', '所到之处寸草不生', '毒功威力+200%'],
    tags: ['顶级毒体', '天毒'],
  },
  // ===== 混沌/虚空类 =====
  {
    id: 'chaos-body',
    name: '混沌道体',
    category: 'chaos',
    description: '开天辟地前的混沌道体，包容万物。可修炼一切功法，无瓶颈。',
    rank: 10,
    bonuses: ['可修炼一切功法', '无瓶颈', '修炼速度+200%'],
    tags: ['顶级道体', '混沌'],
  },
  {
    id: 'void-body',
    name: '虚空之体',
    category: 'void',
    description: '与虚空相通，可自由穿梭空间。修炼空间法术速度加倍。',
    rank: 10,
    bonuses: ['空间穿梭', '空间法术+100%', '难以锁定'],
    tags: ['顶级道体', '虚空'],
  },
  // ===== 兽体类 =====
  {
    id: 'dragon-blood-body',
    name: '真龙之体',
    category: 'beast',
    description: '蕴含真龙血脉的肉身，龙威浩荡。肉身强度极高，可化真龙法相。',
    rank: 10,
    bonuses: ['真龙血脉', '肉身强度+150%', '龙威压制'],
    tags: ['顶级兽体', '真龙血脉'],
  },
  {
    id: 'phoenix-body',
    name: '凤凰之体',
    category: 'beast',
    description: '蕴含凤凰血脉的肉身，可涅槃重生。受致命伤有几率浴火重生。',
    rank: 10,
    bonuses: ['凤凰血脉', '涅槃重生', '火焰亲和'],
    tags: ['顶级兽体', '凤凰血脉'],
  },
  // ===== 灵体类 =====
  {
    id: 'spirit-eye-body',
    name: '天眼之体',
    category: 'spirit',
    description: '天生天眼，可窥破虚妄。神识远超同阶，可看穿一切伪装。',
    rank: 9,
    bonuses: ['天眼通', '神识+200%', '看破虚妄'],
    tags: ['灵体', '天眼'],
  },
  {
    id: 'spirit-tongue-body',
    name: '灵舌之体',
    category: 'spirit',
    description: '天生灵舌，可辨万味。炼丹师首选，丹药品质+1阶。',
    rank: 8,
    bonuses: ['辨万味', '炼丹成功率+30%', '丹药品质+1阶'],
    tags: ['灵体', '炼丹'],
  },
  {
    id: 'spirit-heart-body',
    name: '灵心之体',
    category: 'spirit',
    description: '天生灵心，心志坚定。心魔难生，修炼稳固。',
    rank: 8,
    bonuses: ['心志坚定', '心魔值-50%', '渡劫成功率+20%'],
    tags: ['灵体', '心志'],
  },
  // ===== 木体/水体 =====
  {
    id: 'wood-spirit-body',
    name: '木灵之体',
    category: 'wood',
    description: '天生木灵，生机盎然。寿元绵长，恢复力极强。',
    rank: 8,
    requiredElements: ['wood'],
    bonuses: ['寿元+50%', '恢复力+200%', '木法+50%'],
    tags: ['木修首选', '寿元'],
  },
  {
    id: 'water-spirit-body',
    name: '水灵之体',
    category: 'water',
    description: '天生水灵，柔韧灵动。可操控万水，恢复力强。',
    rank: 8,
    requiredElements: ['water'],
    bonuses: ['水法+50%', '恢复力+100%', '御水'],
    tags: ['水修首选', '柔韧'],
  },
];

export function getDaoBodyById(id: string): DaoBodyDef | undefined {
  return DAO_BODIES.find((b) => b.id === id);
}

export function getDaoBodiesByElement(element: string): DaoBodyDef[] {
  return DAO_BODIES.filter((b) => b.requiredElements?.includes(element as any));
}
