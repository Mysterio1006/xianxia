// src/events/foundation.ts
// 筑基期事件 - 金丹之前的过渡阶段

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const FOUNDATION_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'fd-meditation',
    title: '筑基吐纳',
    description: '筑基之后，灵力凝实，修炼速度大增。',
    category: 'foundation',
    realmRange: [2, 2],
    results: [
      makeResult({ id: 'fd-meditation-good', text: '修炼顺利，灵力大增', wheelLabel: '修炼顺利', weight: 100, effects: [fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fd-meditation-normal', text: '修炼平稳，略有进境', wheelLabel: '略有进境', weight: 80, effects: [fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fd-meditation-stuck', text: '修为停滞不前', wheelLabel: '停滞不前', weight: 40, effects: [fx.changeCultivationProgress(3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'fd-spirit-vein',
    title: '寻得灵脉',
    description: '你在一处深山中寻得一处灵脉，灵气浓郁，是修炼佳地。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 4],
    results: [
      makeResult({ id: 'fd-spirit-vein-cultivate', text: '闭关修炼，修为大进', wheelLabel: '闭关修炼', weight: 100, effects: [fx.changeCultivationProgress(40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fd-spirit-vein-claim', text: '占据灵脉，建立洞府', wheelLabel: '建立洞府', weight: 60, effects: [fx.changeCultivationProgress(20), fx.addSpiritStones(100), fx.setFlag('hasCave', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fd-spirit-vein-conflict', text: '灵脉已被他人占据，发生冲突', wheelLabel: '发生冲突', weight: 30, effects: [fx.changeCultivationProgress(-10), fx.advanceHumanTime(1), fx.setFlag('injured', true)] }),
    ],
  }),

  makeEvent({
    id: 'fd-spirit-beast-egg',
    title: '妖兽蛋',
    description: '你在山中捡到一枚妖兽蛋，里面似乎有生命迹象。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'fd-beast-egg-hatch', text: '孵化成功，获得灵宠', wheelLabel: '孵化成功', weight: 60, effects: [fx.addTalent({ talentId: 'beast-tamer' }), fx.setFlag('has-beast-pet', true)] }),
      makeResult({ id: 'fd-beast-egg-eat', text: '直接吞食，增加修为', wheelLabel: '吞食妖兽蛋', weight: 40, effects: [fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'fd-beast-egg-sell', text: '卖给商会，换取灵石', wheelLabel: '换取灵石', weight: 30, effects: [fx.addSpiritStones(200)] }),
      makeResult({ id: 'fd-beast-egg-fail', text: '孵化失败，蛋碎了', wheelLabel: '孵化失败', weight: 30, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'fd-merchant',
    title: '商会相遇',
    description: '路遇万宝阁的商队，正在售卖各种修仙物资。',
    category: 'special',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'fd-merchant-buy-herb', text: '购买灵药', wheelLabel: '购买灵药', weight: 80, effects: [fx.addSpiritStones(-50), fx.addHerb('century-ginseng'), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'fd-merchant-buy-artifact', text: '购买法器', wheelLabel: '购买法器', weight: 60, effects: [fx.addSpiritStones(-200), fx.addArtifact({ artifact: { id: 'merchant-artifact', name: '商会法器', grade: 'spirit', years: 300, skills: ['灵力护体'] } })] }),
      makeResult({ id: 'fd-merchant-sell', text: '出售多余物资', wheelLabel: '出售物资', weight: 80, effects: [fx.addSpiritStones(100)] }),
      makeResult({ id: 'fd-merchant-scam', text: '被骗买假货，损失灵石', wheelLabel: '被骗', weight: 20, effects: [fx.addSpiritStones(-100)] }),
    ],
  }),

  makeEvent({
    id: 'fd-tournament',
    title: '论道大会',
    description: '附近几大宗门联合举办论道大会，邀请各路修士参加。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'fd-tournament-win', text: '论道夺魁，名震四方', wheelLabel: '论道夺魁', weight: 50, effects: [fx.addTitle('dao-debate-champion'), fx.addSpiritStones(300), fx.changeCultivationProgress(30), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'fd-tournament-good', text: '表现出色，受大宗关注', wheelLabel: '表现出色', weight: 80, effects: [fx.addSpiritStones(150), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'fd-tournament-normal', text: '平平无奇', wheelLabel: '平平无奇', weight: 100, effects: [fx.addSpiritStones(30), fx.changeCultivationProgress(5)] }),
      makeResult({ id: 'fd-tournament-conflict', text: '与人发生冲突，激斗一场', wheelLabel: '发生冲突', weight: 30, effects: [fx.advanceHumanTime(1), fx.setFlag('injured', true), fx.addSpiritStones(50)] }),
    ],
  }),

  makeEvent({
    id: 'fd-secret-realm',
    title: '秘境开启',
    description: '一处上古秘境即将开启，传闻其中有大量宝物与机缘。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'fd-secret-realm-treasure', text: '获得秘境中的宝物', wheelLabel: '获得宝物', weight: 80, effects: [fx.addArtifact({ artifact: { id: 'secret-realm-art', name: '秘境宝物', grade: 'treasure', years: 1000, skills: ['神秘力量'] } }), fx.addSpiritStones(300), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'fd-secret-realm-legacy', text: '获得上古传承', wheelLabel: '上古传承', weight: 30, effects: [fx.addTechnique('ancient-secret-legacy'), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'prodigy' })] }),
      makeResult({ id: 'fd-secret-realm-conflict', text: '与人争夺宝物，发生激斗', wheelLabel: '发生激斗', weight: 50, effects: [fx.setFlag('injured', true), fx.addSpiritStones(100), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'fd-secret-realm-trap', text: '误入禁地，险象环生', wheelLabel: '误入禁地', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'fd-secret-realm-death', text: '陨落于秘境之中', wheelLabel: '陨落', weight: 5, effects: [fx.death('陨落于秘境')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'fd-mortal-family',
    title: '凡间眷属',
    description: '你想起凡间的家人，他们已近年迈。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 8],
    triggerConditions: [cond.lacksFlag('mortalFamilyResolved'), cond.lacksFlag('orphanChildhood')],
    results: [
      makeResult({ id: 'fd-mortal-family-visit', text: '回家探望，留下灵药', wheelLabel: '回家探望', weight: 100, effects: [fx.addHerb('longevity-pill'), fx.setFlag('mortalFamilyResolved', true), fx.changeCultivationProgress(5), fx.addTrait('filial-piety')] }),
      makeResult({ id: 'fd-mortal-family-ignore', text: '断绝尘缘，专心修炼', wheelLabel: '断绝尘缘', weight: 80, effects: [fx.setFlag('mortalFamilyResolved', true), fx.changeCultivationProgress(15), fx.addTrait('ruthless')] }),
      makeResult({ id: 'fd-mortal-family-help', text: '将家人接到身边，护佑他们', wheelLabel: '护佑家人', weight: 60, effects: [fx.setFlag('mortalFamilyResolved', true), fx.addSpiritStones(-50), fx.addTrait('compassionate')] }),
    ],
  }),

  makeEvent({
    id: 'fd-bloodline-awaken',
    title: '血脉觉醒',
    description: '在修炼中，你体内沉睡的血脉开始觉醒。',
    category: 'bloodline',
    oneShot: true,
    realmRange: [2, 6],
    triggerConditions: [cond.lacksFlag('bloodlineAwakened')],
    results: [
      makeResult({ id: 'fd-blood-fox', text: '觉醒灵狐血脉', wheelLabel: '灵狐血脉', weight: 60, effects: [fx.addBloodline('spirit-fox-blood'), fx.setFlag('bloodlineAwakened', true)] }),
      makeResult({ id: 'fd-blood-wolf', text: '觉醒灵狼血脉', wheelLabel: '灵狼血脉', weight: 60, effects: [fx.addBloodline('spirit-wolf-blood'), fx.setFlag('bloodlineAwakened', true)] }),
      makeResult({ id: 'fd-blood-bear', text: '觉醒灵熊血脉', wheelLabel: '灵熊血脉', weight: 60, effects: [fx.addBloodline('spirit-bear-blood'), fx.setFlag('bloodlineAwakened', true)] }),
      makeResult({ id: 'fd-blood-azure-dragon', text: '觉醒青龙血脉', wheelLabel: '青龙血脉', weight: 15, effects: [fx.addBloodline('azure-dragon-blood'), fx.setFlag('bloodlineAwakened', true), fx.addTalent({ talentId: 'lucky-star' })] }),
      makeResult({ id: 'fd-blood-white-tiger', text: '觉醒白虎血脉', wheelLabel: '白虎血脉', weight: 15, effects: [fx.addBloodline('white-tiger-blood'), fx.setFlag('bloodlineAwakened', true)] }),
      makeResult({ id: 'fd-blood-vermillion', text: '觉醒朱雀血脉', wheelLabel: '朱雀血脉', weight: 15, effects: [fx.addBloodline('vermillion-bird-blood'), fx.setFlag('bloodlineAwakened', true)] }),
      makeResult({ id: 'fd-blood-tortoise', text: '觉醒玄武血脉', wheelLabel: '玄武血脉', weight: 15, effects: [fx.addBloodline('black-tortoise-blood'), fx.setFlag('bloodlineAwakened', true)] }),
      makeResult({ id: 'fd-blood-none', text: '未能觉醒任何血脉', wheelLabel: '无血脉', weight: 100, effects: [fx.setFlag('bloodlineAwakened', true)] }),
    ],
  }),

  makeEvent({
    id: 'fd-dao-body-awaken',
    title: '道体觉醒',
    description: '你的肉身发生了奇异变化，似乎觉醒了某种道体。',
    category: 'talent',
    oneShot: true,
    realmRange: [2, 6],
    triggerConditions: [cond.lacksFlag('daoBodyAwakened'), cond.lacksFlag('isInnateDaoBody')],
    results: [
      makeResult({ id: 'fd-dao-sword', text: '觉醒先天剑体', wheelLabel: '先天剑体', weight: 30, conditions: [cond.hasSpiritualRoot('metal')], effects: [fx.setDaoBody({ id: 'innate-sword-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-flame', text: '觉醒先天火灵体', wheelLabel: '火灵体', weight: 30, conditions: [cond.hasSpiritualRoot('fire')], effects: [fx.setDaoBody({ id: 'innate-flame-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-ice', text: '觉醒冰肌玉骨体', wheelLabel: '冰肌玉骨', weight: 30, conditions: [cond.anyOf(cond.hasSpiritualRoot('ice'), cond.hasSpiritualRoot('water'))], effects: [fx.setDaoBody({ id: 'ice-jade-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-thunder', text: '觉醒雷帝之体', wheelLabel: '雷帝之体', weight: 15, conditions: [cond.hasSpiritualRoot('thunder')], effects: [fx.setDaoBody({ id: 'thunder-emperor-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-wind', text: '觉醒风灵之体', wheelLabel: '风灵之体', weight: 30, conditions: [cond.hasSpiritualRoot('wind')], effects: [fx.setDaoBody({ id: 'wind-spirit-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-poison', text: '觉醒万毒不侵体', wheelLabel: '万毒不侵', weight: 15, effects: [fx.setDaoBody({ id: 'ten-thousand-poison-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-wood', text: '觉醒木灵之体', wheelLabel: '木灵之体', weight: 30, conditions: [cond.hasSpiritualRoot('wood')], effects: [fx.setDaoBody({ id: 'wood-spirit-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-water', text: '觉醒水灵之体', wheelLabel: '水灵之体', weight: 30, conditions: [cond.hasSpiritualRoot('water')], effects: [fx.setDaoBody({ id: 'water-spirit-body' }), fx.setFlag('daoBodyAwakened', true)] }),
      makeResult({ id: 'fd-dao-none', text: '未能觉醒道体', wheelLabel: '无道体', weight: 100, effects: [fx.setFlag('daoBodyAwakened', true)] }),
    ],
  }),

  makeEvent({
    id: 'fd-artifact-refine',
    title: '炼制法器',
    description: '你获得了足够的材料，可以尝试炼制一件本命法器。',
    category: 'artifact',
    oneShot: true,
    realmRange: [2, 6],
    triggerConditions: [cond.lacksFlag('refinedArtifact')],
    results: [
      makeResult({ id: 'fd-refine-success', text: '炼制成功，获得灵器级法器', wheelLabel: '炼制成功', weight: 80, effects: [fx.addArtifact({ artifact: { id: 'refined-art', name: '本命法器', grade: 'spirit', years: 500, skills: ['灵力护体'] } }), fx.setFlag('refinedArtifact', true)] }),
      makeResult({ id: 'fd-refine-great', text: '炼制极佳，获得宝器级法器', wheelLabel: '宝器法器', weight: 20, effects: [fx.addArtifact({ artifact: { id: 'refined-art-great', name: '极品本命法器', grade: 'treasure', years: 1000, skills: ['灵力护体', '元素亲和'] } }), fx.setFlag('refinedArtifact', true), fx.addTalent({ talentId: 'refining-talent' })] }),
      makeResult({ id: 'fd-refine-fail', text: '炼制失败，材料报废', wheelLabel: '炼制失败', weight: 30, effects: [fx.addSpiritStones(-100), fx.setFlag('refinedArtifact', true)] }),
    ],
  }),

  makeEvent({
    id: 'fd-enemy',
    title: '结怨仇敌',
    description: '在一次冲突中，你与一位同阶修士结下了梁子。',
    category: 'karma',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('hasEnemy')],
    results: [
      makeResult({ id: 'fd-enemy-kill', text: '斩草除根，将其击杀', wheelLabel: '斩草除根', weight: 50, effects: [fx.setFlag('hasEnemy', true), fx.addTrait('ruthless'), fx.addSpiritStones(100), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'fd-enemy-spare', text: '放他一马，希望他改过', wheelLabel: '放他一马', weight: 60, effects: [fx.setFlag('hasEnemy', true), fx.addTrait('merciful')] }),
      makeResult({ id: 'fd-enemy-flee', text: '不敌逃走，留下后患', wheelLabel: '不敌逃走', weight: 30, effects: [fx.setFlag('hasEnemy', true), fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'fd-enemy-revenge',
    title: '仇敌复仇',
    description: '曾经结怨的仇敌修炼有成，找上门来寻仇。',
    category: 'karma',
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('hasEnemy'), cond.lacksFlag('enemyResolved')],
    results: [
      makeResult({ id: 'fd-revenge-win', text: '击杀仇敌，了结恩怨', wheelLabel: '击杀仇敌', weight: 60, effects: [fx.setFlag('enemyResolved', true), fx.changeCultivationProgress(20), fx.addSpiritStones(100)] }),
      makeResult({ id: 'fd-revenge-lose', text: '不敌仇敌，重伤逃走', wheelLabel: '重伤逃走', weight: 25, effects: [fx.setFlag('enemyResolved', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'fd-revenge-death', text: '被仇敌所杀', wheelLabel: '陨落', weight: 10, effects: [fx.death('被仇敌所杀')], riskLevel: 'deadly' }),
      makeResult({ id: 'fd-revenge-reconcile', text: '化解恩怨，结为好友', wheelLabel: '化解恩怨', weight: 15, effects: [fx.setFlag('enemyResolved', true), fx.addTrait('reconciled'), fx.addTalent({ talentId: 'iron-will' })] }),
    ],
  }),
];
