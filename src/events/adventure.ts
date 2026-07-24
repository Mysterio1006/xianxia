// src/events/adventure.ts
// 奇遇秘境事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const ADVENTURE_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'adv-spring',
    title: '灵泉发现',
    description: '你发现一处灵泉，灵气浓郁。',
    category: 'adventure',
    oneShot: true,
    realmRange: [1, 6],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-spring-bathe', text: '在灵泉中沐浴，洗毛伐髓', wheelLabel: '洗毛伐髓', weight: 80, effects: [fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'adv-spring-collect', text: '收集灵泉水', wheelLabel: '收集灵泉水', weight: 60, effects: [fx.addHerb('spirit-spring-water'), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'adv-spring-guardian', text: '灵泉有守护妖兽，被击退', wheelLabel: '被击退', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'adv-spring-leave', text: '灵泉气息诡异，谨慎退出', wheelLabel: '谨慎退出', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-fallen-cultivator',
    title: '陨落修士',
    description: '你发现一名陨落修士的尸体，身上似乎有宝物。',
    category: 'adventure',
    realmRange: [2, 7],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-fallen-loot', text: '获得遗物', wheelLabel: '获得遗物', weight: 80, effects: [fx.addArtifact({ artifact: { id: 'fallen-art', name: '陨落修士遗物', grade: 'spirit', years: 500, skills: ['灵力'] } }), fx.addSpiritStones(100)] }),
      makeResult({ id: 'adv-fallen-legacy', text: '获得传承', wheelLabel: '获得传承', weight: 30, effects: [fx.addTechnique('fallen-legacy'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'adv-fallen-trap', text: '尸体上有禁制，受伤', wheelLabel: '触发禁制', weight: 30, effects: [fx.setFlag('injured', true)] }),
      makeResult({ id: 'adv-fallen-leave', text: '不贪遗物，转身离开', wheelLabel: '转身离开', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-mysterious-old-man',
    title: '神秘老者',
    description: '路遇一名神秘老者，似乎想要指点你一二。',
    category: 'adventure',
    oneShot: true,
    realmRange: [1, 6],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.lacksFlag('metMysteriousOldMan')],
    results: [
      makeResult({ id: 'adv-old-man-teach', text: '老者传你一门功法', wheelLabel: '老者传法', weight: 60, effects: [fx.addTechnique('mysterious-old-man-technique'), fx.changeCultivationProgress(30), fx.setFlag('metMysteriousOldMan', true)] }),
      makeResult({ id: 'adv-old-man-test', text: '老者考验你', wheelLabel: '老者考验', weight: 50, effects: [fx.addTalent({ talentId: 'prodigy' }), fx.setFlag('metMysteriousOldMan', true)] }),
      makeResult({ id: 'adv-old-man-trap', text: '老者是邪修所化，险些被害', wheelLabel: '邪修陷害', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('metMysteriousOldMan', true)], riskLevel: 'risky' }),
      makeResult({ id: 'adv-old-man-decline', text: '婉拒老者，转身离去', wheelLabel: '婉拒离去', weight: 50, effects: [fx.setFlag('metMysteriousOldMan', true)] }),
    ],
  }),

  makeEvent({
    id: 'adv-fallen-immortal-cave',
    title: '仙人遗蜕',
    description: '你发现一处仙人遗蜕之地，传说其中有仙丹。',
    category: 'adventure',
    oneShot: true,
    realmRange: [5, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-immortal-pill', text: '获得仙丹', wheelLabel: '获得仙丹', weight: 30, effects: [fx.addPill('immortal-pill'), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'adv-immortal-legacy', text: '获得仙人传承', wheelLabel: '仙人传承', weight: 20, effects: [fx.addTechnique('immortal-legacy'), fx.changeCultivationProgress(80), fx.addTalent({ talentId: 'reincarnation-memory' })] }),
      makeResult({ id: 'adv-immortal-trap', text: '仙人遗蜕反噬', wheelLabel: '遗蜕反噬', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'adv-immortal-death', text: '陨落于仙人遗蜕', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于仙人遗蜕')], riskLevel: 'deadly' }),
      makeResult({ id: 'adv-immortal-leave', text: '见机不妙，谨慎退出', wheelLabel: '谨慎退出', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-ancient-ruins',
    title: '上古遗迹',
    description: '你发现一处上古修仙文明留下的遗迹。',
    category: 'adventure',
    oneShot: true,
    realmRange: [4, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-ruins-treasure', text: '获得上古宝物', wheelLabel: '上古宝物', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'ancient-ruins-art', name: '上古宝物', grade: 'immortal', years: 50000, skills: ['上古之力'] } })] }),
      makeResult({ id: 'adv-ruins-knowledge', text: '获得上古知识', wheelLabel: '上古知识', weight: 50, effects: [fx.addTechnique('ancient-knowledge'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'adv-ruins-monster', text: '遗迹中有守护妖兽', wheelLabel: '守护妖兽', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'adv-ruins-death', text: '陨落于遗迹', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于上古遗迹')], riskLevel: 'deadly' }),
      makeResult({ id: 'adv-ruins-leave', text: '遗迹过于凶险，谨慎退出', wheelLabel: '谨慎退出', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-auction',
    title: '拍卖大会',
    description: '万宝阁举办大型拍卖会，有各种珍稀宝物。',
    category: 'adventure',
    realmRange: [3, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-auction-buy', text: '拍到一件宝物', wheelLabel: '拍到宝物', weight: 60, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.addSpiritStones(-500), fx.addArtifact({ artifact: { id: 'auction-art', name: '拍卖所得', grade: 'treasure', years: 3000, skills: ['灵力'] } })] }),
      makeResult({ id: 'adv-auction-sell', text: '拍卖自己的宝物', wheelLabel: '拍卖宝物', weight: 60, effects: [fx.addSpiritStones(500)] }),
      makeResult({ id: 'adv-auction-miss', text: '未能拍到任何宝物', wheelLabel: '未能拍到', weight: 50, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'adv-auction-leave', text: '无心拍卖，转身离开', wheelLabel: '转身离开', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-strange-merchant',
    title: '神秘商人',
    description: '路遇一名神秘商人，售卖奇珍异宝。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-merchant-buy', text: '购买神秘商品', wheelLabel: '购买商品', weight: 60, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.addSpiritStones(-300), fx.addArtifact({ artifact: { id: 'mysterious-art', name: '神秘宝物', grade: 'treasure', years: 5000, skills: ['神秘之力'] } })] }),
      makeResult({ id: 'adv-merchant-trade', text: '以物易物', wheelLabel: '以物易物', weight: 50, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.addSpiritStones(-100), fx.addPill('mysterious-pill'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'adv-merchant-scam', text: '被骗', wheelLabel: '被骗', weight: 30, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.addSpiritStones(-200)] }),
      makeResult({ id: 'adv-merchant-leave', text: '不与商人交易，转身离去', wheelLabel: '转身离去', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-immortal-herb-garden',
    title: '仙药园',
    description: '你发现一处上古仙药园，里面种满了珍稀灵药。',
    category: 'adventure',
    oneShot: true,
    realmRange: [5, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-herb-harvest', text: '采摘灵药', wheelLabel: '采摘灵药', weight: 70, effects: [fx.addHerb('immortal-herb'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'adv-herb-guardian', text: '仙药园有守护者，被击退', wheelLabel: '被击退', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'adv-herb-death', text: '陨落于仙药园', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于仙药园')], riskLevel: 'deadly' }),
      makeResult({ id: 'adv-herb-leave', text: '见仙药园凶险，谨慎退出', wheelLabel: '谨慎退出', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-fallen-sect',
    title: '陨落宗门',
    description: '你发现一处陨落宗门的遗址，传说曾有元婴老祖坐镇。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 7],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-sect-treasure', text: '获得宗门遗宝', wheelLabel: '宗门遗宝', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'fallen-sect-art', name: '宗门遗宝', grade: 'treasure', years: 5000, skills: ['宗门之力'] } })] }),
      makeResult({ id: 'adv-sect-legacy', text: '获得宗门传承', wheelLabel: '宗门传承', weight: 30, effects: [fx.addTechnique('fallen-sect-legacy'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'adv-sect-trap', text: '触发宗门禁制', wheelLabel: '触发禁制', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'adv-sect-death', text: '陨落于宗门禁制', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于陨落宗门')], riskLevel: 'deadly' }),
      makeResult({ id: 'adv-sect-leave', text: '宗门遗址阴森，谨慎退出', wheelLabel: '谨慎退出', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'adv-time-portal',
    title: '时空裂缝',
    description: '你发现一处时空裂缝，可以窥见过去或未来。',
    category: 'adventure',
    oneShot: true,
    realmRange: [5, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'adv-portal-past', text: '窥见过去，感悟前世', wheelLabel: '窥见过去', weight: 30, effects: [fx.addTalent({ talentId: 'reincarnation-memory' }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'adv-portal-future', text: '窥见未来，预知天机', wheelLabel: '窥见未来', weight: 30, effects: [fx.addTalent({ talentId: 'prophecy' }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'adv-portal-confusion', text: '时空错乱，神智受损', wheelLabel: '神智受损', weight: 30, effects: [fx.setFlag('heart-demon-risk', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'adv-portal-death', text: '被时空裂缝吞噬', wheelLabel: '陨落', weight: 10, effects: [fx.death('被时空裂缝吞噬')], riskLevel: 'deadly' }),
      makeResult({ id: 'adv-portal-leave', text: '时空裂缝诡异，谨慎退出', wheelLabel: '谨慎退出', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),
];
