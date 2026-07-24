// src/events/initial-awakening.ts
// 角色创建后的初始觉醒事件 - 灵根/道体/天赋

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const INITIAL_AWAKENING_EVENTS: GameEvent[] = [
  // 第一步：灵根觉醒
  makeEvent({
    id: 'init-spiritual-root',
    title: '灵根觉醒',
    description: '六岁那年，你体内的灵根终于显现。这是修仙者最关键的资质。',
    category: 'awakening',
    oneShot: true,
    triggerConditions: [cond.hasFlag('cultivationStarted'), cond.lacksFlag('initRootAwakened')],
    results: [
      // 天灵根（5%）
      makeResult({ id: 'init-root-metal', text: '金灵根 - 天灵根（1%）', wheelLabel: '金灵根', weight: 5, effects: [fx.setSpiritualRoot({ root: '金灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-wood', text: '木灵根 - 天灵根（1%）', wheelLabel: '木灵根', weight: 5, effects: [fx.setSpiritualRoot({ root: '木灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-water', text: '水灵根 - 天灵根（1%）', wheelLabel: '水灵根', weight: 5, effects: [fx.setSpiritualRoot({ root: '水灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-fire', text: '火灵根 - 天灵根（1%）', wheelLabel: '火灵根', weight: 5, effects: [fx.setSpiritualRoot({ root: '火灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-earth', text: '土灵根 - 天灵根（1%）', wheelLabel: '土灵根', weight: 5, effects: [fx.setSpiritualRoot({ root: '土灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      // 变异天灵根（4%）
      makeResult({ id: 'init-root-thunder', text: '雷灵根 - 变异天灵根（0.8%）', wheelLabel: '雷灵根', weight: 4, effects: [fx.setSpiritualRoot({ root: '雷灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-wind', text: '风灵根 - 变异天灵根（0.8%）', wheelLabel: '风灵根', weight: 4, effects: [fx.setSpiritualRoot({ root: '风灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-ice', text: '冰灵根 - 变异天灵根（0.8%）', wheelLabel: '冰灵根', weight: 4, effects: [fx.setSpiritualRoot({ root: '冰灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-dark', text: '暗灵根 - 变异天灵根（0.8%）', wheelLabel: '暗灵根', weight: 4, effects: [fx.setSpiritualRoot({ root: '暗灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      makeResult({ id: 'init-root-light', text: '光灵根 - 变异天灵根（0.8%）', wheelLabel: '光灵根', weight: 4, effects: [fx.setSpiritualRoot({ root: '光灵根' }), fx.setFlag('initRootAwakened', true), fx.addTitle('heaven-root-owner')] }),
      // 真灵根（25%）
      makeResult({ id: 'init-root-true-mw', text: '金水真灵根（4%）', wheelLabel: '金水真灵根', weight: 20, effects: [fx.setSpiritualRoot({ root: '金水真灵根' }), fx.setFlag('initRootAwakened', true)] }),
      makeResult({ id: 'init-root-true-wf', text: '木火真灵根（4%）', wheelLabel: '木火真灵根', weight: 20, effects: [fx.setSpiritualRoot({ root: '木火真灵根' }), fx.setFlag('initRootAwakened', true)] }),
      makeResult({ id: 'init-root-true-three', text: '三属性真灵根（13%）', wheelLabel: '三属性真灵根', weight: 65, effects: [fx.setSpiritualRoot({ root: '三属性真灵根' }), fx.setFlag('initRootAwakened', true)] }),
      // 假灵根（30%）
      makeResult({ id: 'init-root-false', text: '四属性假灵根（15%）', wheelLabel: '四属性假灵根', weight: 75, effects: [fx.setSpiritualRoot({ root: '四属性假灵根' }), fx.setFlag('initRootAwakened', true)] }),
      makeResult({ id: 'init-root-mixed', text: '五行杂灵根（15%）', wheelLabel: '五行杂灵根', weight: 75, effects: [fx.setSpiritualRoot({ root: '五行杂灵根' }), fx.setFlag('initRootAwakened', true)], riskLevel: 'risky' }),
      // 变异灵根（1%）
      makeResult({ id: 'init-root-mutant-tf', text: '雷火变异灵根（0.3%）', wheelLabel: '雷火变异', weight: 1.5, effects: [fx.setSpiritualRoot({ root: '雷火变异灵根' }), fx.setFlag('initRootAwakened', true)] }),
      makeResult({ id: 'init-root-mutant-iw', text: '冰风变异灵根（0.3%）', wheelLabel: '冰风变异', weight: 1.5, effects: [fx.setSpiritualRoot({ root: '冰风变异灵根' }), fx.setFlag('initRootAwakened', true)] }),
      makeResult({ id: 'init-root-mutant-ld', text: '光暗变异灵根（0.3%）', wheelLabel: '光暗变异', weight: 1.5, effects: [fx.setSpiritualRoot({ root: '光暗变异灵根' }), fx.setFlag('initRootAwakened', true)] }),
      // 特殊灵根（0.4%）
      makeResult({ id: 'init-root-chaos', text: '混沌灵根 - 万古难寻（0.15%）', wheelLabel: '混沌灵根', weight: 0.75, effects: [fx.setSpiritualRoot({ root: '混沌灵根' }), fx.setFlag('initRootAwakened', true), fx.setFlag('isChaosRoot', true), fx.addTitle('chaos-root-owner')] }),
      makeResult({ id: 'init-root-hongmeng', text: '鸿蒙灵根 - 开天辟地（0.1%）', wheelLabel: '鸿蒙灵根', weight: 0.5, effects: [fx.setSpiritualRoot({ root: '鸿蒙灵根' }), fx.setFlag('initRootAwakened', true), fx.setFlag('isHongmengRoot', true), fx.addTitle('hongmeng-root-owner')] }),
      makeResult({ id: 'init-root-dao-body', text: '先天道体灵根 - 与天地法则相通（0.15%）', wheelLabel: '先天道体', weight: 0.75, effects: [fx.setSpiritualRoot({ root: '先天道体灵根' }), fx.setFlag('initRootAwakened', true), fx.setFlag('isInnateDaoBody', true), fx.setDaoBody({ id: 'innate-dao-body' }, 10), fx.addTitle('innate-dao-body-owner')] }),
    ],
  }),

  // 第二步：容貌评定
  makeEvent({
    id: 'init-appearance',
    title: '容貌初显',
    description: '随着你的成长，容貌也渐渐长成。',
    category: 'awakening',
    oneShot: true,
    triggerConditions: [cond.hasFlag('initRootAwakened'), cond.lacksFlag('initAppearanceSet')],
    results: [
      makeResult({ id: 'init-app-1', text: '貌不惊人（30%）', wheelLabel: '貌不惊人', weight: 150, effects: [fx.setAppearance({ description: '貌不惊人' }, 1), fx.setFlag('initAppearanceSet', true)] }),
      makeResult({ id: 'init-app-2', text: '端正清秀（35%）', wheelLabel: '端正清秀', weight: 175, effects: [fx.setAppearance({ description: '端正清秀' }, 2), fx.setFlag('initAppearanceSet', true)] }),
      makeResult({ id: 'init-app-3', text: '秀美可人（20%）', wheelLabel: '秀美可人', weight: 100, effects: [fx.setAppearance({ description: '秀美可人' }, 3), fx.setFlag('initAppearanceSet', true)] }),
      makeResult({ id: 'init-app-4', text: '清丽脱俗（10%）', wheelLabel: '清丽脱俗', weight: 50, effects: [fx.setAppearance({ description: '清丽脱俗' }, 4), fx.setFlag('initAppearanceSet', true)] }),
      makeResult({ id: 'init-app-5', text: '国色天香（4%）', wheelLabel: '国色天香', weight: 20, effects: [fx.setAppearance({ description: '国色天香' }, 5), fx.setFlag('initAppearanceSet', true)] }),
      makeResult({ id: 'init-app-6', text: '绝代风华（0.9%）', wheelLabel: '绝代风华', weight: 4.5, effects: [fx.setAppearance({ description: '绝代风华' }, 6), fx.setFlag('initAppearanceSet', true)] }),
      makeResult({ id: 'init-app-7', text: '倾国倾城（0.1%）', wheelLabel: '倾国倾城', weight: 0.5, effects: [fx.setAppearance({ description: '倾国倾城' }, 7), fx.setFlag('initAppearanceSet', true), fx.addTitle('peerless-beauty')] }),
    ],
  }),

  // 第三步：初始天赋觉醒
  makeEvent({
    id: 'init-talent',
    title: '天赋觉醒',
    description: '在修炼中，你体内某种沉睡的天赋即将觉醒。',
    category: 'talent',
    oneShot: true,
    triggerConditions: [cond.hasFlag('initAppearanceSet'), cond.lacksFlag('initTalentAwakened')],
    results: [
      makeResult({ id: 'init-tal-sharp', text: '心思敏捷 - 悟性提升', wheelLabel: '心思敏捷', weight: 100, effects: [fx.addTalent({ talentId: 'sharp-mind' }), fx.setFlag('initTalentAwakened', true)] }),
      makeResult({ id: 'init-tal-strong', text: '体魄强健 - 肉身增强', wheelLabel: '体魄强健', weight: 100, effects: [fx.addTalent({ talentId: 'strong-body' }), fx.setFlag('initTalentAwakened', true)] }),
      makeResult({ id: 'init-tal-lucky', text: '吉星高照 - 运势提升', wheelLabel: '吉星高照', weight: 60, effects: [fx.addTalent({ talentId: 'lucky-star' }), fx.setFlag('initTalentAwakened', true)] }),
      makeResult({ id: 'init-tal-prodigy', text: '绝世奇才 - 万年难遇的天才', wheelLabel: '绝世奇才', weight: 10, effects: [fx.addTalent({ talentId: 'prodigy' }), fx.setFlag('initTalentAwakened', true), fx.addTitle('prodigy')] }),
      makeResult({ id: 'init-tal-sword', text: '剑道奇才 - 剑法天赋异禀', wheelLabel: '剑道奇才', weight: 20, effects: [fx.addTalent({ talentId: 'sword-genius' }), fx.setFlag('initTalentAwakened', true)] }),
      makeResult({ id: 'init-tal-alchemy', text: '炼丹天赋 - 炼丹天赋异禀', wheelLabel: '炼丹天赋', weight: 20, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.setFlag('initTalentAwakened', true)] }),
      makeResult({ id: 'init-tal-formation', text: '阵法天赋 - 阵法天赋异禀', wheelLabel: '阵法天赋', weight: 20, effects: [fx.addTalent({ talentId: 'formation-talent' }), fx.setFlag('initTalentAwakened', true)] }),
      makeResult({ id: 'init-tal-refining', text: '炼器天赋 - 炼器天赋异禀', wheelLabel: '炼器天赋', weight: 20, effects: [fx.addTalent({ talentId: 'refining-talent' }), fx.setFlag('initTalentAwakened', true)] }),
      makeResult({ id: 'init-tal-prophecy', text: '先知 - 可窥探天机', wheelLabel: '先知', weight: 5, effects: [fx.addTalent({ talentId: 'prophecy' }), fx.setFlag('initTalentAwakened', true), fx.addTitle('prophet')] }),
      makeResult({ id: 'init-tal-heaven', text: '逆天改命 - 必死免死一次', wheelLabel: '逆天改命', weight: 5, effects: [fx.addTalent({ talentId: 'heaven-defying' }), fx.setFlag('initTalentAwakened', true), fx.addTitle('heaven-defier')] }),
    ],
  }),
];
