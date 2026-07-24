// src/events/special.ts
// 特殊事件 - 奇遇、剧情推动、世界事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const SPECIAL_EVENTS: GameEvent[] = [
  // === 穿越者特有事件 ===
  makeEvent({
    id: 'sp-past-life-recall',
    title: '前世记忆',
    description: '修炼中，前世的记忆碎片涌上心头。',
    category: 'special',
    oneShot: true,
    triggerConditions: [cond.hasPastLife(), cond.lacksFlag('pastLifeRecalled')],
    results: [
      makeResult({ id: 'sp-recall-insight', text: '前世记忆带来修炼感悟', wheelLabel: '修炼感悟', weight: 80, effects: [fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'reincarnation-memory' }), fx.setFlag('pastLifeRecalled', true)] }),
      makeResult({ id: 'sp-recall-conflict', text: '前世记忆引发心境冲突', wheelLabel: '心境冲突', weight: 30, effects: [fx.changeCultivationProgress(-10), fx.setFlag('pastLifeRecalled', true), fx.setFlag('heart-demon-risk', true)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sp-past-life-technique',
    title: '前世功法',
    description: '你想起了前世修炼过的一门功法，可以尝试修炼。',
    category: 'special',
    oneShot: true,
    triggerConditions: [cond.hasPastLife(), cond.lacksFlag('pastLifeTechnique')],
    results: [
      makeResult({ id: 'sp-technique-success', text: '成功修炼前世功法', wheelLabel: '前世功法', weight: 60, effects: [fx.addTechnique('past-life-technique'), fx.changeCultivationProgress(50), fx.setFlag('pastLifeTechnique', true)] }),
      makeResult({ id: 'sp-technique-fail', text: '功法与今生不符，修炼失败', wheelLabel: '修炼失败', weight: 50, effects: [fx.setFlag('pastLifeTechnique', true), fx.changeCultivationProgress(-10)] }),
    ],
  }),

  makeEvent({
    id: 'sp-modern-knowledge',
    title: '现代知识',
    description: '前世的现代知识让你在某些方面有独特见解。',
    category: 'special',
    oneShot: true,
    triggerConditions: [cond.transmigrationIs('soul'), cond.lacksFlag('modernKnowledgeUsed')],
    results: [
      makeResult({ id: 'sp-modern-alchemy', text: '现代化学知识用于炼丹', wheelLabel: '炼丹创新', weight: 50, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.setFlag('modernKnowledgeUsed', true)] }),
      makeResult({ id: 'sp-modern-formation', text: '现代数学用于阵法', wheelLabel: '阵法创新', weight: 50, effects: [fx.addTalent({ talentId: 'formation-talent' }), fx.setFlag('modernKnowledgeUsed', true)] }),
      makeResult({ id: 'sp-modern-business', text: '现代商业知识', wheelLabel: '商业头脑', weight: 50, effects: [fx.addSpiritStones(500), fx.setFlag('modernKnowledgeUsed', true)] }),
    ],
  }),

  makeEvent({
    id: 'sp-rebirth-foreknowledge',
    title: '重生预知',
    description: '你想起前世记忆中的一处秘境即将开启，可以提前布局。',
    category: 'special',
    oneShot: true,
    triggerConditions: [cond.transmigrationIs('rebirth'), cond.lacksFlag('foreknowledgeUsed')],
    results: [
      makeResult({ id: 'sp-foreknowledge-success', text: '提前布局，抢占先机', wheelLabel: '抢占先机', weight: 80, effects: [fx.changeCultivationProgress(60), fx.addArtifact({ artifact: { id: 'foreknowledge-art', name: '预知所得', grade: 'treasure', years: 5000, skills: ['预知之力'] } }), fx.setFlag('foreknowledgeUsed', true)] }),
      makeResult({ id: 'sp-foreknowledge-butterfly', text: '蝴蝶效应，预知失效', wheelLabel: '蝴蝶效应', weight: 40, effects: [fx.setFlag('foreknowledgeUsed', true), fx.changeCultivationProgress(10), fx.setFlag('butterfly-effect', true)] }),
    ],
  }),

  // === 天道大事件 ===
  makeEvent({
    id: 'sp-world-calamity',
    title: '天地大劫',
    description: '天地大劫降临，万灵涂炭。这场劫难将改变世界格局。',
    category: 'karma',
    oneShot: true,
    realmRange: [4, 11],
    triggerConditions: [cond.lacksFlag('worldCalamityResolved')],
    results: [
      makeResult({ id: 'sp-calamity-hero', text: '挺身而出，化解劫难', wheelLabel: '化解劫难', weight: 30, effects: [fx.addTitle('savior-of-world'), fx.addTalent({ talentId: 'immortal-emperor-fate' }), fx.setFlag('worldCalamityResolved', true), fx.changeCultivationProgress(100)] }),
      makeResult({ id: 'sp-calamity-survive', text: '在劫难中存活', wheelLabel: '劫难存活', weight: 60, effects: [fx.setFlag('worldCalamityResolved', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'sp-calamity-benefit', text: '趁乱获利', wheelLabel: '趁乱获利', weight: 30, effects: [fx.setFlag('worldCalamityResolved', true), fx.addSpiritStones(2000), fx.addTrait('opportunist')] }),
      makeResult({ id: 'sp-calamity-death', text: '陨落于天地大劫', wheelLabel: '陨落', weight: 20, effects: [fx.death('陨落于天地大劫')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sp-demon-invasion',
    title: '魔道入侵',
    description: '魔道大举入侵正道领地，正魔大战爆发。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('demonInvasionResolved'), cond.factionIsNot('demonic')],
    results: [
      makeResult({ id: 'sp-invasion-hero', text: '奋勇杀敌，立下大功', wheelLabel: '奋勇杀敌', weight: 60, effects: [fx.addTitle('war-hero'), fx.changeCultivationProgress(40), fx.addSpiritStones(500), fx.setFlag('demonInvasionResolved', true)] }),
      makeResult({ id: 'sp-invasion-survive', text: '在战争中存活', wheelLabel: '战争存活', weight: 80, effects: [fx.setFlag('demonInvasionResolved', true), fx.setFlag('injured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sp-invasion-death', text: '战死于魔道入侵', wheelLabel: '陨落', weight: 30, effects: [fx.death('战死于魔道入侵')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sp-righteous-invasion',
    title: '正道讨伐',
    description: '正道联合讨伐魔道，正魔大战爆发。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('righteousInvasionResolved'), cond.factionIs('demonic')],
    results: [
      makeResult({ id: 'sp-righteous-hero', text: '奋勇杀敌，立下大功', wheelLabel: '奋勇杀敌', weight: 60, effects: [fx.addTitle('demon-war-hero'), fx.changeCultivationProgress(40), fx.addSpiritStones(500), fx.setFlag('righteousInvasionResolved', true)] }),
      makeResult({ id: 'sp-righteous-survive', text: '在战争中存活', wheelLabel: '战争存活', weight: 80, effects: [fx.setFlag('righteousInvasionResolved', true), fx.setFlag('injured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sp-righteous-death', text: '战死于正道讨伐', wheelLabel: '陨落', weight: 30, effects: [fx.death('战死于正道讨伐')], riskLevel: 'deadly' }),
    ],
  }),

  // === 奇遇秘境 ===
  makeEvent({
    id: 'sp-immortal-cave',
    title: '仙人洞府',
    description: '你发现一处上古仙人留下的洞府，传说其中有仙丹与仙器。',
    category: 'adventure',
    oneShot: true,
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'sp-immortal-cave-legacy', text: '获得仙人传承', wheelLabel: '仙人传承', weight: 30, effects: [fx.addTechnique('immortal-legacy'), fx.changeCultivationProgress(80), fx.addTalent({ talentId: 'reincarnation-memory' })] }),
      makeResult({ id: 'sp-immortal-cave-pill', text: '获得仙丹', wheelLabel: '获得仙丹', weight: 50, effects: [fx.addPill('immortal-pill'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sp-immortal-cave-art', text: '获得仙器', wheelLabel: '获得仙器', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'immortal-cave-art', name: '仙人遗宝', grade: 'immortal', years: 50000, skills: ['仙力加持'] } })] }),
      makeResult({ id: 'sp-immortal-cave-trap', text: '触发禁制，重伤', wheelLabel: '触发禁制', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'sp-immortal-cave-death', text: '陨落于禁制', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于仙人洞府')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sp-ancient-battlefield',
    title: '上古战场',
    description: '你来到一处上古战场遗迹，这里曾是仙魔大战之地。',
    category: 'adventure',
    oneShot: true,
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'sp-battlefield-treasure', text: '获得上古法宝', wheelLabel: '上古法宝', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'ancient-battle-art', name: '上古法宝', grade: 'immortal', years: 50000, skills: ['上古之力'] } })] }),
      makeResult({ id: 'sp-battlefield-legacy', text: '感悟上古战意', wheelLabel: '感悟战意', weight: 60, effects: [fx.changeCultivationProgress(60), fx.addTalent({ talentId: 'iron-will' })] }),
      makeResult({ id: 'sp-battlefield-ghost', text: '遭遇上古亡灵', wheelLabel: '遭遇亡灵', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'sp-battlefield-death', text: '被亡灵击杀', wheelLabel: '陨落', weight: 10, effects: [fx.death('被上古亡灵击杀')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sp-dragon-palace',
    title: '龙宫遗宝',
    description: '海底深处，你发现一座古老的龙宫，里面似乎有龙族遗宝。',
    category: 'adventure',
    oneShot: true,
    realmRange: [5, 9],
    results: [
      makeResult({ id: 'sp-dragon-palace-treasure', text: '获得龙族遗宝', wheelLabel: '龙族遗宝', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'dragon-palace-art', name: '龙族遗宝', grade: 'immortal', years: 100000, skills: ['龙族之力'] } }), fx.addBloodline('true-dragon-blood')] }),
      makeResult({ id: 'sp-dragon-palace-legacy', text: '获得龙族传承', wheelLabel: '龙族传承', weight: 20, effects: [fx.addTechnique('dragon-legacy'), fx.changeCultivationProgress(80), fx.addBloodline('true-dragon-blood')] }),
      makeResult({ id: 'sp-dragon-palace-guardian', text: '遭遇龙宫守护者', wheelLabel: '遭遇守护者', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  // === 道侣事件 ===
  makeEvent({
    id: 'sp-companion-cultivate',
    title: '与道侣双修',
    description: '与道侣一起修炼，可大幅提升修为。',
    category: 'romance',
    realmRange: [2, 8],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'sp-companion-cultivate-good', text: '双修顺利，修为大进', wheelLabel: '双修顺利', weight: 100, effects: [fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sp-companion-cultivate-normal', text: '双修平稳', wheelLabel: '双修平稳', weight: 80, effects: [fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'sp-companion-conflict',
    title: '道侣离心',
    description: '与道侣因修炼理念不合，发生冲突。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('companionConflictResolved')],
    results: [
      makeResult({ id: 'sp-companion-reconcile', text: '化解矛盾，感情更深', wheelLabel: '化解矛盾', weight: 60, effects: [fx.setFlag('companionConflictResolved', true), fx.addTrait('deep-bond'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'sp-companion-separate', text: '暂时分居', wheelLabel: '暂时分居', weight: 50, effects: [fx.setFlag('companionConflictResolved', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sp-companion-breakup', text: '决裂分手', wheelLabel: '决裂分手', weight: 20, effects: [fx.setFlag('companionConflictResolved', true), fx.clearFlag('hasCompanion'), fx.addTrait('heartbroken')] }),
    ],
  }),

  makeEvent({
    id: 'sp-companion-death',
    title: '道侣陨落',
    description: '你的道侣在一次外出中遭遇不测，陨落身亡。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('companionDeathResolved')],
    results: [
      makeResult({ id: 'sp-companion-revenge', text: '誓为道侣报仇', wheelLabel: '誓要报仇', weight: 60, effects: [fx.setFlag('companionDeathResolved', true), fx.addTrait('revenge'), fx.clearFlag('hasCompanion')] }),
      makeResult({ id: 'sp-companion-grief', text: '悲痛欲绝，但强忍伤痛', wheelLabel: '强忍伤痛', weight: 80, effects: [fx.setFlag('companionDeathResolved', true), fx.clearFlag('hasCompanion'), fx.addTrait('grief'), fx.changeCultivationProgress(-20)] }),
      makeResult({ id: 'sp-companion-revive', text: '誓要复活道侣', wheelLabel: '誓要复活', weight: 20, effects: [fx.setFlag('companionDeathResolved', true), fx.addTitle('reviver'), fx.addTrait('revive-quest'), fx.clearFlag('hasCompanion')] }),
    ],
  }),

  // === 师徒事件 ===
  makeEvent({
    id: 'sp-take-disciple',
    title: '收徒',
    description: '一位资质不错的少年请求拜你为师。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.lacksFlag('hasDisciple')],
    results: [
      makeResult({ id: 'sp-disciple-accept', text: '收为弟子', wheelLabel: '收为弟子', weight: 80, effects: [fx.setFlag('hasDisciple', true), fx.addTitle('master'), fx.addTrait('has-disciple')] }),
      makeResult({ id: 'sp-disciple-reject', text: '婉拒', wheelLabel: '婉拒', weight: 60, effects: [fx.setFlag('hasDisciple', true), fx.changeCultivationProgress(10)] }),
    ],
  }),

  makeEvent({
    id: 'sp-disciple-treason',
    title: '弟子叛师',
    description: '你发现弟子暗中背叛，偷学禁术，甚至勾结外人。',
    category: 'special',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('discipleTreasonResolved')],
    results: [
      makeResult({ id: 'sp-disciple-kill', text: '清理门户', wheelLabel: '清理门户', weight: 60, effects: [fx.setFlag('discipleTreasonResolved', true), fx.clearFlag('hasDisciple'), fx.addTrait('ruthless')] }),
      makeResult({ id: 'sp-disciple-forgive', text: '宽恕弟子', wheelLabel: '宽恕弟子', weight: 30, effects: [fx.setFlag('discipleTreasonResolved', true), fx.addTrait('merciful')] }),
      makeResult({ id: 'sp-disciple-kill-me', text: '弟子反杀', wheelLabel: '陨落', weight: 10, effects: [fx.death('被弟子反杀')], riskLevel: 'deadly' }),
    ],
  }),

  // === 心境与道心 ===
  makeEvent({
    id: 'sp-dao-heart-test',
    title: '道心考验',
    description: '天道考验你的道心，看你能否坚守本心。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.lacksFlag('daoHeartTested')],
    results: [
      makeResult({ id: 'sp-dao-heart-pass', text: '坚守本心，道心更坚', wheelLabel: '坚守本心', weight: 70, effects: [fx.addTalent({ talentId: 'iron-will' }), fx.setFlag('daoHeartTested', true), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sp-dao-heart-fail', text: '道心动摇，修为倒退', wheelLabel: '道心动摇', weight: 30, effects: [fx.setFlag('daoHeartTested', true), fx.changeCultivationProgress(-30), fx.setFlag('heart-demon-risk', true)], riskLevel: 'risky' }),
    ],
  }),

  // === 寿命事件 ===
  makeEvent({
    id: 'sp-lifespan-worry',
    title: '寿元之忧',
    description: '你感到寿元将尽，需要尽快突破。',
    category: 'karma',
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('lifespanWorried')],
    results: [
      makeResult({ id: 'sp-lifespan-breakthrough', text: '拼命修炼，强行突破', wheelLabel: '强行突破', weight: 50, effects: [fx.changeCultivationProgress(50), fx.setFlag('lifespanWorried', true)], riskLevel: 'risky' }),
      makeResult({ id: 'sp-lifespan-pill', text: '寻找延寿丹药', wheelLabel: '寻找丹药', weight: 60, effects: [fx.addPill('longevity-pill'), fx.setFlag('lifespanWorried', true), fx.addSpiritStones(-200)] }),
      makeResult({ id: 'sp-lifespan-accept', text: '顺其自然', wheelLabel: '顺其自然', weight: 40, effects: [fx.setFlag('lifespanWorried', true), fx.changeCultivationProgress(20)] }),
    ],
  }),

  // === 仙界飞升后事件 ===
  makeEvent({
    id: 'sp-immortal-realm-arrive',
    title: '初到仙界',
    description: '飞升仙界后，你需要适应仙界环境，重新建立根基。',
    category: 'true-immortal',
    oneShot: true,
    realmRange: [9, 11],
    triggerConditions: [cond.hasFlag('ascended'), cond.lacksFlag('immortalRealmArrived')],
    results: [
      makeResult({ id: 'sp-arrive-sect', text: '加入仙界宗门', wheelLabel: '加入仙宗', weight: 80, effects: [fx.setFlag('immortalRealmArrived', true), fx.addTitle('immortal-sect-disciple'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sp-arrive-wild', text: '独自闯荡仙界', wheelLabel: '独自闯荡', weight: 60, effects: [fx.setFlag('immortalRealmArrived', true), fx.addTitle('wild-immortal'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sp-arrive-conflict', text: '遭遇仙界强敌', wheelLabel: '遭遇强敌', weight: 30, effects: [fx.setFlag('immortalRealmArrived', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(10)] }),
    ],
  }),

  makeEvent({
    id: 'sp-immortal-war',
    title: '仙界大战',
    description: '仙界爆发大战，各方势力角逐。',
    category: 'karma',
    realmRange: [9, 11],
    results: [
      makeResult({ id: 'sp-immortal-war-hero', text: '在仙战中立功', wheelLabel: '仙战立功', weight: 50, effects: [fx.addTitle('immortal-war-hero'), fx.changeCultivationProgress(60), fx.addSpiritStones(2000)] }),
      makeResult({ id: 'sp-immortal-war-survive', text: '在仙战中存活', wheelLabel: '仙战存活', weight: 80, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'sp-immortal-war-death', text: '陨落于仙战', wheelLabel: '陨落', weight: 20, effects: [fx.death('陨落于仙界大战')], riskLevel: 'deadly' }),
    ],
  }),
];
