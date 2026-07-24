// src/data/bloodlines.ts
// 血脉系统

import type { BloodlineDef } from '../types/data';

export const BLOODLINES: BloodlineDef[] = [
  // ===== mortal 凡级血脉 =====
  {
    id: 'mortal-blood',
    name: '凡人血脉',
    description: '普通凡人的血脉，无特殊加成。',
    tier: 'mortal',
    bonuses: [],
  },
  // ===== spirit 灵级血脉 =====
  {
    id: 'spirit-fox-blood',
    name: '灵狐血脉',
    description: '蕴含灵狐之血，魅惑能力增强，幻术威力提升。',
    tier: 'spirit',
    bonuses: ['魅惑+50%', '幻术+30%'],
    awakeningCondition: '筑基期可觉醒',
  },
  {
    id: 'spirit-wolf-blood',
    name: '灵狼血脉',
    description: '蕴含灵狼之血，速度与嗅觉大增。',
    tier: 'spirit',
    bonuses: ['速度+30%', '感知+40%'],
    awakeningCondition: '筑基期可觉醒',
  },
  {
    id: 'spirit-bear-blood',
    name: '灵熊血脉',
    description: '蕴含灵熊之血，肉身强度提升。',
    tier: 'spirit',
    bonuses: ['肉身强度+40%', '防御+30%'],
    awakeningCondition: '筑基期可觉醒',
  },
  // ===== earth 地级血脉 =====
  {
    id: 'azure-dragon-blood',
    name: '青龙血脉',
    description: '蕴含青龙血脉，木属性亲和大增，可施展龙族神通。',
    tier: 'earth',
    bonuses: ['木属性亲和+100%', '龙族神通', '威压+50%'],
    awakeningCondition: '金丹期可觉醒',
  },
  {
    id: 'white-tiger-blood',
    name: '白虎血脉',
    description: '蕴含白虎血脉，金属性亲和大增，攻伐无双。',
    tier: 'earth',
    bonuses: ['金属性亲和+100%', '攻伐+80%', '杀伐之气'],
    awakeningCondition: '金丹期可觉醒',
  },
  {
    id: 'vermillion-bird-blood',
    name: '朱雀血脉',
    description: '蕴含朱雀血脉，火属性亲和大增，可涅槃重生。',
    tier: 'earth',
    bonuses: ['火属性亲和+100%', '涅槃重生', '南明离火'],
    awakeningCondition: '金丹期可觉醒',
  },
  {
    id: 'black-tortoise-blood',
    name: '玄武血脉',
    description: '蕴含玄武血脉，水属性亲和大增，防御无双。',
    tier: 'earth',
    bonuses: ['水属性亲和+100%', '防御+100%', '长寿'],
    awakeningCondition: '金丹期可觉醒',
  },
  // ===== heaven 天级血脉 =====
  {
    id: 'true-dragon-blood',
    name: '真龙血脉',
    description: '蕴含真龙血脉，肉身强度极高，可化真龙法相，威压震慑万族。',
    tier: 'heaven',
    bonuses: ['真龙法相', '肉身+150%', '龙威压制'],
    awakeningCondition: '元婴期可觉醒',
  },
  {
    id: 'true-phoenix-blood',
    name: '真凤血脉',
    description: '蕴含真凤血脉，可涅槃重生，火焰亲和无匹。',
    tier: 'heaven',
    bonuses: ['凤凰法相', '涅槃重生', '南明离火'],
    awakeningCondition: '元婴期可觉醒',
  },
  {
    id: 'qilin-blood',
    name: '麒麟血脉',
    description: '蕴含麒麟血脉，瑞兽之血，运势大增，可镇压气运。',
    tier: 'heaven',
    bonuses: ['运势+200%', '镇压气运', '瑞兽之血'],
    awakeningCondition: '元婴期可觉醒',
  },
  {
    id: 'kunpeng-blood',
    name: '鲲鹏血脉',
    description: '蕴含鲲鹏血脉，可化鲲鹏，速度无双，吞天噬地。',
    tier: 'heaven',
    bonuses: ['鲲鹏法相', '速度+200%', '吞噬天地'],
    awakeningCondition: '元婴期可觉醒',
  },
  // ===== divine 神级血脉 =====
  {
    id: 'chaos-dragon-blood',
    name: '混沌龙血脉',
    description: '混沌中诞生的真龙血脉，超脱五行，威力无穷。',
    tier: 'divine',
    bonuses: ['混沌龙法相', '超脱五行', '威力无穷'],
    awakeningCondition: '化神期可觉醒',
  },
  {
    id: 'primordial-phoenix-blood',
    name: '太古凤凰血脉',
    description: '太古时代的凤凰血脉，可九转涅槃，焚天煮海。',
    tier: 'divine',
    bonuses: ['九转涅槃', '焚天煮海', '凤凰真火'],
    awakeningCondition: '化神期可觉醒',
  },
  // ===== chaos 混沌血脉 =====
  {
    id: 'chaos-god-blood',
    name: '混沌神血脉',
    description: '开天辟地前的混沌神血脉，与道同在，无处不在。',
    tier: 'chaos',
    bonuses: ['与道同在', '无处不在', '超脱法则'],
    awakeningCondition: '渡劫期可觉醒',
  },
  {
    id: 'hongmeng-blood',
    name: '鸿蒙血脉',
    description: '鸿蒙初开时的血脉，超脱一切，可创世。',
    tier: 'chaos',
    bonuses: ['可创世', '超脱一切', '鸿蒙紫气'],
    awakeningCondition: '渡劫期可觉醒',
  },
];

export function getBloodlineById(id: string): BloodlineDef | undefined {
  return BLOODLINES.find((b) => b.id === id);
}
