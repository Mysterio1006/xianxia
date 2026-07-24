// src/data/talents.ts
// 天赋系统

import type { TalentDef } from '../types/data';

export const TALENTS: TalentDef[] = [
  // ===== common 普通天赋 =====
  {
    id: 'sharp-mind',
    name: '心思敏捷',
    description: '心智较常人更为敏捷，悟性略高。',
    tier: 'common',
    bonuses: ['悟性+10%'],
    stackable: true,
    tags: ['悟性'],
  },
  {
    id: 'strong-body',
    name: '体魄强健',
    description: '天生体魄强健，肉身略强于常人。',
    tier: 'common',
    bonuses: ['肉身强度+15%'],
    stackable: true,
    tags: ['肉身'],
  },
  {
    id: 'lucky-star',
    name: '吉星高照',
    description: '运势较好，奇遇概率略高。',
    tier: 'common',
    bonuses: ['奇遇概率+10%'],
    stackable: true,
    tags: ['运势'],
  },
  {
    id: 'quick-recovery',
    name: '恢复力强',
    description: '灵力恢复速度较常人快。',
    tier: 'common',
    bonuses: ['灵力恢复+20%'],
    stackable: true,
    tags: ['恢复'],
  },
  {
    id: 'keen-senses',
    name: '感知敏锐',
    description: '神识较常人敏锐，可感应危险。',
    tier: 'common',
    bonuses: ['神识+15%', '危险感知'],
    stackable: true,
    tags: ['神识'],
  },
  // ===== rare 稀有天赋 =====
  {
    id: 'prodigy',
    name: '绝世奇才',
    description: '万年难遇的绝世奇才，悟性远超常人。',
    tier: 'rare',
    bonuses: ['悟性+50%', '修炼速度+30%'],
    stackable: false,
    tags: ['悟性', '修炼'],
  },
  {
    id: 'iron-will',
    name: '钢铁意志',
    description: '意志如钢铁般坚定，心魔难以入侵。',
    tier: 'rare',
    bonuses: ['心魔值-50%', '渡劫成功率+15%'],
    stackable: false,
    tags: ['心志', '渡劫'],
  },
  {
    id: 'beast-tamer',
    name: '驯兽天赋',
    description: '天生亲和妖兽，可驯服妖兽为坐骑或灵宠。',
    tier: 'rare',
    bonuses: ['妖兽亲和+50%', '可驯服妖兽'],
    stackable: false,
    tags: ['驯兽'],
  },
  {
    id: 'alchemy-talent',
    name: '炼丹天赋',
    description: '炼丹天赋异禀，丹药成功率与品质均有提升。',
    tier: 'rare',
    bonuses: ['炼丹成功率+30%', '丹药品质+1阶'],
    stackable: false,
    tags: ['炼丹'],
  },
  {
    id: 'refining-talent',
    name: '炼器天赋',
    description: '炼器天赋异禀，法器品质与成功率均有提升。',
    tier: 'rare',
    bonuses: ['炼器成功率+30%', '法器品质+1阶'],
    stackable: false,
    tags: ['炼器'],
  },
  {
    id: 'formation-talent',
    name: '阵法天赋',
    description: '阵法天赋异禀，可布设高阶阵法。',
    tier: 'rare',
    bonuses: ['阵法威力+50%', '可布设高阶阵法'],
    stackable: false,
    tags: ['阵法'],
  },
  {
    id: 'sword-genius',
    name: '剑道奇才',
    description: '剑道天赋异禀，剑法感悟速度极快。',
    tier: 'rare',
    bonuses: ['剑法修炼+50%', '剑意感悟+30%'],
    stackable: false,
    tags: ['剑道'],
  },
  // ===== epic 史诗天赋 =====
  {
    id: 'prophecy',
    name: '先知',
    description: '可窥探天机，预知未来大势。但泄露天机有反噬。',
    tier: 'epic',
    bonuses: ['预知未来', '奇遇概率+50%'],
    stackable: false,
    tags: ['天机', '预知'],
  },
  {
    id: 'heaven-defying',
    name: '逆天改命',
    description: '命格不凡，可在必死之局中侥幸逃生一次。',
    tier: 'epic',
    bonuses: ['必死免死一次', '运势+50%'],
    stackable: true,
    tags: ['命运', '免死'],
  },
  {
    id: 'domain-prototype',
    name: '先天领域雏形',
    description: '天生具有领域雏形，可在战斗中压制对手。',
    tier: 'epic',
    bonuses: ['先天领域', '压制同阶'],
    stackable: false,
    tags: ['领域'],
  },
  {
    id: 'spirit-root-mutation',
    name: '灵根异变',
    description: '灵根发生异变，可能获得变异灵根。',
    tier: 'epic',
    bonuses: ['灵根可能异变'],
    stackable: false,
    tags: ['灵根'],
  },
  {
    id: 'bloodline-awakening',
    name: '血脉觉醒',
    description: '体内蕴含远古血脉，可在机缘下觉醒。',
    tier: 'epic',
    bonuses: ['远古血脉', '可觉醒'],
    stackable: false,
    tags: ['血脉'],
  },
  {
    id: 'innate-domain',
    name: '先天领域',
    description: '天生具有完整领域，可碾压同阶。',
    tier: 'epic',
    bonuses: ['完整领域', '碾压同阶'],
    stackable: false,
    tags: ['领域'],
  },
  // ===== legendary 传说天赋 =====
  {
    id: 'chaos-physique',
    name: '混沌体质',
    description: '开天辟地前的混沌体质，包容万物。可修炼一切功法，无瓶颈。',
    tier: 'legendary',
    bonuses: ['混沌体质', '修炼速度+200%', '无瓶颈'],
    stackable: false,
    tags: ['混沌'],
  },
  {
    id: 'immortal-emperor-fate',
    name: '仙帝命格',
    description: '命格通天，注定成就仙帝之位。',
    tier: 'legendary',
    bonuses: ['仙帝命格', '渡劫成功率+50%', '运势+100%'],
    stackable: false,
    tags: ['命格'],
  },
  {
    id: 'reincarnation-memory',
    name: '前世记忆',
    description: '拥有前世的修炼记忆，可直接修炼高深功法。',
    tier: 'legendary',
    bonuses: ['前世记忆', '可修炼高深功法', '悟性+100%'],
    stackable: false,
    tags: ['记忆'],
  },
  // ===== mythic 神话天赋 =====
  {
    id: 'dao-ancestor-fate',
    name: '道祖命格',
    description: '命格通天，注定成就道祖之位，与道同在。',
    tier: 'mythic',
    bonuses: ['道祖命格', '与道同在', '渡劫成功率+80%'],
    stackable: false,
    tags: ['命格', '道祖'],
  },
  {
    id: 'primordial-spirit',
    name: '先天元神',
    description: '天生具有先天元神，无需修炼即可神识通天。',
    tier: 'mythic',
    bonuses: ['先天元神', '神识+500%', '无需修炼元神'],
    stackable: false,
    tags: ['元神'],
  },
];

export function getTalentById(id: string): TalentDef | undefined {
  return TALENTS.find((t) => t.id === id);
}

/** 按品阶获取天赋 */
export function getTalentsByTier(tier: string): TalentDef[] {
  return TALENTS.filter((t) => t.tier === tier);
}

/** 随机生成天赋 */
export function rollTalent(): TalentDef {
  const roll = Math.random();
  // 60% common, 25% rare, 10% epic, 4% legendary, 1% mythic
  if (roll < 0.01) return getTalentsByTier('mythic')[Math.floor(Math.random() * getTalentsByTier('mythic').length)];
  if (roll < 0.05) return getTalentsByTier('legendary')[Math.floor(Math.random() * getTalentsByTier('legendary').length)];
  if (roll < 0.15) return getTalentsByTier('epic')[Math.floor(Math.random() * getTalentsByTier('epic').length)];
  if (roll < 0.40) return getTalentsByTier('rare')[Math.floor(Math.random() * getTalentsByTier('rare').length)];
  return getTalentsByTier('common')[Math.floor(Math.random() * getTalentsByTier('common').length)];
}
