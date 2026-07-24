// src/events/mid-high-realms.ts
// 中高境界事件 - 金丹到渡劫

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

// ============== 金丹期事件 ==============
export const CORE_FORMATION_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'cf-meditation',
    title: '金丹吐纳',
    description: '金丹已成，灵力凝实，修炼速度倍增。',
    category: 'core-formation',
    realmRange: [3, 3],
    results: [
      makeResult({ id: 'cf-meditation-good', text: '修炼顺利，金丹愈发凝实', wheelLabel: '修炼顺利', weight: 100, effects: [fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'cf-meditation-normal', text: '修炼平稳', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeCultivationProgress(12), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'cf-meditation-stuck', text: '遇到瓶颈', wheelLabel: '遇到瓶颈', weight: 40, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'cf-pill-refine',
    title: '炼丹修行',
    description: '你尝试炼制一炉丹药，借此提升修为。',
    category: 'alchemy',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'cf-pill-success', text: '炼丹成功，获得上品丹药', wheelLabel: '炼丹成功', weight: 80, effects: [fx.addPill('foundation-pill'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'cf-pill-great', text: '炼出极品丹药，受丹道大师关注', wheelLabel: '极品丹药', weight: 20, effects: [fx.addPill('heaven-foundation-pill'), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'alchemy-talent' })] }),
      makeResult({ id: 'cf-pill-fail', text: '炼丹失败，丹炉炸裂', wheelLabel: '炼丹失败', weight: 30, effects: [fx.addSpiritStones(-50), fx.setFlag('injured', true)] }),
    ],
  }),

  makeEvent({
    id: 'cf-old-tomb',
    title: '古修洞府',
    description: '你发现一处上古修士留下的洞府，似乎有禁制守护。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 6],
    results: [
      makeResult({ id: 'cf-tomb-legacy', text: '获得古修传承', wheelLabel: '古修传承', weight: 30, effects: [fx.addTechnique('ancient-tomb-legacy'), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'prodigy' })] }),
      makeResult({ id: 'cf-tomb-treasure', text: '获得古修遗宝', wheelLabel: '古修遗宝', weight: 80, effects: [fx.addArtifact({ artifact: { id: 'tomb-art', name: '古修遗宝', grade: 'treasure', years: 2000, skills: ['古修之力'] } }), fx.addSpiritStones(500)] }),
      makeResult({ id: 'cf-tomb-trap', text: '触发禁制，重伤逃出', wheelLabel: '触发禁制', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'cf-tomb-death', text: '陨落于禁制', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于古修洞府')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'cf-domain-form',
    title: '领域雏形',
    description: '修为精进，你感悟到天地法则的雏形，领域初成。',
    category: 'talent',
    oneShot: true,
    realmRange: [3, 6],
    triggerConditions: [cond.lacksFlag('domainFormed')],
    results: [
      makeResult({ id: 'cf-domain-form-success', text: '领域雏形成形', wheelLabel: '领域雏形', weight: 60, effects: [fx.addDomain({ domain: { id: 'domain-prototype', name: '领域雏形' } }), fx.setFlag('domainFormed', true), fx.addTalent({ talentId: 'domain-prototype' })] }),
      makeResult({ id: 'cf-domain-form-fail', text: '领悟失败', wheelLabel: '领悟失败', weight: 100, effects: [fx.setFlag('domainFormed', true), fx.changeCultivationProgress(5)] }),
    ],
  }),

  makeEvent({
    id: 'cf-sect-elder',
    title: '晋升长老',
    description: '因功绩卓著，宗门有意提拔你为长老。',
    category: 'sect',
    oneShot: true,
    realmRange: [3, 6],
    requiredBranch: 1,
    triggerConditions: [cond.lacksFlag('becameElder')],
    results: [
      makeResult({ id: 'cf-elder-yes', text: '接受长老之位', wheelLabel: '接受长老', weight: 100, effects: [fx.addTitle('sect-elder'), fx.setFlag('becameElder', true), fx.addSpiritStones(500), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'cf-elder-no', text: '婉拒，专心修炼', wheelLabel: '婉拒', weight: 60, effects: [fx.setFlag('becameElder', true), fx.changeCultivationProgress(30)] }),
    ],
  }),

  makeEvent({
    id: 'cf-demonic-raid',
    title: '魔道来袭',
    description: '魔道宗门大举入侵，宗门陷入危机。',
    category: 'combat',
    oneShot: true,
    realmRange: [3, 7],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'cf-raid-hero', text: '奋勇杀敌，立下大功', wheelLabel: '奋勇杀敌', weight: 80, effects: [fx.addTitle('war-hero'), fx.addSpiritStones(300), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'cf-raid-normal', text: '参与战斗，表现平平', wheelLabel: '表现平平', weight: 100, effects: [fx.addSpiritStones(50), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'cf-raid-injured', text: '重伤退场', wheelLabel: '重伤退场', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'cf-raid-death', text: '战死沙场', wheelLabel: '陨落', weight: 10, effects: [fx.death('战死于魔道入侵')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'cf-trial-ground',
    title: '试炼之地',
    description: '宗门开启试炼之地，门下弟子可入内历练。',
    category: 'sect',
    oneShot: true,
    realmRange: [3, 6],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'cf-trial-success', text: '试炼圆满，收获丰厚', wheelLabel: '试炼圆满', weight: 80, effects: [fx.changeCultivationProgress(30), fx.addSpiritStones(200), fx.addArtifact({ artifact: { id: 'trial-art', name: '试炼战利品', grade: 'spirit', years: 800, skills: ['灵力护体'] } })] }),
      makeResult({ id: 'cf-trial-normal', text: '试炼完成', wheelLabel: '试炼完成', weight: 100, effects: [fx.changeCultivationProgress(15), fx.addSpiritStones(50)] }),
      makeResult({ id: 'cf-trial-fail', text: '试炼失败', wheelLabel: '试炼失败', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'cf-cross-realm-fight',
    title: '越阶挑战',
    description: '你向一位元婴期修士发起挑战，企图越阶胜之。',
    category: 'combat',
    oneShot: true,
    realmRange: [3, 6],
    triggerConditions: [cond.lacksFlag('crossRealmFought')],
    results: [
      makeResult({ id: 'cf-cross-win', text: '越阶取胜，名震四方', wheelLabel: '越阶取胜', weight: 30, effects: [fx.addTitle('cross-realm-champion'), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'prodigy' }), fx.setFlag('crossRealmFought', true)] }),
      makeResult({ id: 'cf-cross-tie', text: '战成平手', wheelLabel: '战成平手', weight: 50, effects: [fx.changeCultivationProgress(20), fx.setFlag('crossRealmFought', true)] }),
      makeResult({ id: 'cf-cross-lose', text: '完败，重伤', wheelLabel: '完败重伤', weight: 50, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('crossRealmFought', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'cf-cross-death', text: '被元婴修士击杀', wheelLabel: '陨落', weight: 10, effects: [fx.death('越阶挑战失败身死')], riskLevel: 'deadly' }),
    ],
  }),
];

// ============== 元婴期事件 ==============
export const NASCENT_SOUL_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'ns-meditation',
    title: '元婴吐纳',
    description: '元婴已成，神通大显，修炼已入佳境。',
    category: 'nascent-soul',
    realmRange: [4, 4],
    results: [
      makeResult({ id: 'ns-meditation-good', text: '元婴稳固，修为大进', wheelLabel: '元婴稳固', weight: 100, effects: [fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ns-meditation-normal', text: '修炼平稳', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ns-meditation-stuck', text: '遇到瓶颈', wheelLabel: '遇到瓶颈', weight: 40, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'ns-establish-sect',
    title: '开宗立派',
    description: '修为有成，你考虑是自立门户，还是继续依附宗门。',
    category: 'sect',
    oneShot: true,
    realmRange: [4, 7],
    triggerConditions: [cond.lacksFlag('sectDecision')],
    results: [
      makeResult({ id: 'ns-establish-yes', text: '自立门户，开宗立派', wheelLabel: '开宗立派', weight: 60, effects: [fx.addTitle('sect-founder'), fx.setFlag('sectDecision', true), fx.setFaction({ faction: 'neutral' }), fx.addSpiritStones(1000), fx.addTrait('sect-leader')] }),
      makeResult({ id: 'ns-establish-no', text: '留在宗门，专心修炼', wheelLabel: '留在宗门', weight: 80, effects: [fx.setFlag('sectDecision', true), fx.changeCultivationProgress(20)] }),
    ],
  }),

  makeEvent({
    id: 'ns-immortal-trial-begin',
    title: '仙位考核降临',
    description: '天道降下感召，你有资格参与仙位考核。这是成就仙位的第一步。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 8],
    triggerConditions: [cond.lacksImmortalPosition(), cond.lacksImmortalTrial()],
    results: [
      makeResult({ id: 'ns-trial-tier3', text: '开启三级仙位考核', wheelLabel: '三级仙考', weight: 100, effects: [fx.startImmortalTrial(1, 9, {}), fx.addTrait('immortal-trial')] }),
      makeResult({ id: 'ns-trial-skip', text: '暂时放弃，专心修炼', wheelLabel: '暂时放弃', weight: 80, effects: [fx.changeCultivationProgress(20)] }),
    ],
  }),

  makeEvent({
    id: 'ns-immortal-trial-progress',
    title: '仙位考核',
    description: '仙位考核正在进行，你需要通过一道道考验。',
    category: 'special',
    realmRange: [4, 9],
    triggerConditions: [cond.hasImmortalTrial(), cond.immortalTrialStatusIs('active')],
    results: [
      makeResult({ id: 'ns-trial-pass', text: '通过考核，获得奖励', wheelLabel: '通过考核', weight: 80, effects: [fx.advanceImmortalTrialStage({}), fx.changeCultivationProgress(30), fx.addSpiritStones(500)] }),
      makeResult({ id: 'ns-trial-perfect', text: '完美通过，获得双倍奖励', wheelLabel: '完美通过', weight: 30, effects: [fx.advanceImmortalTrialStage({}), fx.claimImmortalTrialReward(0, {}), fx.changeCultivationProgress(60), fx.addSpiritStones(1000), fx.addArtifact({ artifact: { id: 'trial-reward', name: '考核奖励', grade: 'treasure', years: 3000, skills: ['仙力加持'] } })] }),
      makeResult({ id: 'ns-trial-fail', text: '考核失败，进度倒退', wheelLabel: '考核失败', weight: 30, effects: [fx.changeCultivationProgress(-20)] }),
      makeResult({ id: 'ns-trial-death', text: '陨落于考核', wheelLabel: '陨落', weight: 5, effects: [fx.death('陨落于仙位考核')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ns-immortal-trial-deity',
    title: '仙位选择',
    description: '考核进行到一半，你需要选择追求的仙位。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasImmortalTrial(), cond.lacksFlag('deityChosen')],
    results: [
      makeResult({ id: 'ns-deity-sword', text: '追求剑仙之位', wheelLabel: '剑仙', weight: 60, effects: [fx.setImmortalTrialDeity('sword-immortal', '剑仙', {}), fx.setFlag('deityChosen', true)] }),
      makeResult({ id: 'ns-deity-pill', text: '追求丹仙之位', wheelLabel: '丹仙', weight: 60, effects: [fx.setImmortalTrialDeity('pill-immortal', '丹仙', {}), fx.setFlag('deityChosen', true)] }),
      makeResult({ id: 'ns-deity-formation', text: '追求阵仙之位', wheelLabel: '阵仙', weight: 60, effects: [fx.setImmortalTrialDeity('formation-immortal', '阵仙', {}), fx.setFlag('deityChosen', true)] }),
      makeResult({ id: 'ns-deity-artifact', text: '追求器仙之位', wheelLabel: '器仙', weight: 60, effects: [fx.setImmortalTrialDeity('artifact-immortal', '器仙', {}), fx.setFlag('deityChosen', true)] }),
      makeResult({ id: 'ns-deity-beast', text: '追求兽仙之位', wheelLabel: '兽仙', weight: 60, effects: [fx.setImmortalTrialDeity('beast-immortal', '兽仙', {}), fx.setFlag('deityChosen', true)] }),
      makeResult({ id: 'ns-deity-thunder', text: '追求雷仙之位', weight: 30, wheelLabel: '雷仙', effects: [fx.setImmortalTrialDeity('thunder-immortal', '雷仙', {}), fx.setFlag('deityChosen', true)] }),
      makeResult({ id: 'ns-deity-fire', text: '追求火仙之位', wheelLabel: '火仙', weight: 30, effects: [fx.setImmortalTrialDeity('fire-immortal', '火仙', {}), fx.setFlag('deityChosen', true)] }),
      makeResult({ id: 'ns-deity-dragon', text: '追求龙仙之位', wheelLabel: '龙仙', weight: 15, effects: [fx.setImmortalTrialDeity('dragon-immortal', '龙仙', {}), fx.setFlag('deityChosen', true)] }),
    ],
  }),

  makeEvent({
    id: 'ns-domain-master',
    title: '领域大成',
    description: '你的领域雏形已经成熟，可以化形为完整领域。',
    category: 'talent',
    oneShot: true,
    realmRange: [4, 7],
    triggerConditions: [cond.hasFlag('domainFormed'), cond.lacksFlag('domainMastered')],
    results: [
      makeResult({ id: 'ns-domain-success', text: '领域大成', wheelLabel: '领域大成', weight: 60, effects: [fx.addDomain({ domain: { id: 'complete-domain', name: '完整领域' } }), fx.setFlag('domainMastered', true), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'ns-domain-fail', text: '领悟失败', wheelLabel: '领悟失败', weight: 60, effects: [fx.setFlag('domainMastered', true), fx.changeCultivationProgress(10)] }),
    ],
  }),

  makeEvent({
    id: 'ns-spirit-bone-find',
    title: '获得灵骨',
    description: '在战斗中，你击杀了一名强敌，从其体内获得了一块灵骨。',
    category: 'artifact',
    oneShot: true,
    realmRange: [4, 7],
    results: [
      makeResult({ id: 'ns-bone-weapon', text: '获得本命灵骨', wheelLabel: '本命灵骨', weight: 100, effects: [fx.addSpiritBone({ id: 'spirit-bone-weapon', name: '强敌灵骨', slot: 'weapon', years: 3000, skill: '灵骨之力' }), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'ns-bone-armor', text: '获得防御灵骨', wheelLabel: '防御灵骨', weight: 80, effects: [fx.addSpiritBone({ id: 'spirit-bone-armor', name: '强敌灵骨', slot: 'armor', years: 3000, skill: '灵骨护体' }), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'ns-bone-soul', text: '获得元神灵骨', wheelLabel: '元神灵骨', weight: 30, effects: [fx.addSpiritBone({ id: 'spirit-bone-soul', name: '元神灵骨', slot: 'soul', years: 5000, skill: '元神护体' }), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'lucky-star' })] }),
    ],
  }),

  makeEvent({
    id: 'ns-mortal-calamity',
    title: '凡间大劫',
    description: '凡间发生大劫难，生灵涂炭。',
    category: 'karma',
    oneShot: true,
    realmRange: [4, 8],
    results: [
      makeResult({ id: 'ns-calamity-help', text: '出手相救，普度众生', wheelLabel: '普度众生', weight: 60, effects: [fx.addTitle('savior'), fx.addTrait('savior'), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'prophecy' })] }),
      makeResult({ id: 'ns-calamity-ignore', text: '视而不见', wheelLabel: '视而不见', weight: 80, effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ns-calamity-benefit', text: '趁火打劫，从中获利', wheelLabel: '趁火打劫', weight: 30, effects: [fx.addSpiritStones(1000), fx.addTrait('evil-act'), fx.setFaction({ faction: 'demonic' })] }),
    ],
  }),
];

// ============== 化神期事件 ==============
export const DEITY_TRANSFORM_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'dt-meditation',
    title: '化神吐纳',
    description: '元婴化为元神，初步掌握天地法则。修炼已入化境。',
    category: 'deity-transform',
    realmRange: [5, 5],
    results: [
      makeResult({ id: 'dt-meditation-good', text: '法则感悟大进', wheelLabel: '法则感悟', weight: 100, effects: [fx.changeCultivationProgress(35), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dt-meditation-normal', text: '修炼平稳', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dt-meditation-stuck', text: '法则难悟', wheelLabel: '法则难悟', weight: 40, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'dt-law-comprehend',
    title: '法则感悟',
    description: '你在一处灵气浓郁之地闭关，试图感悟天地法则。',
    category: 'talent',
    oneShot: true,
    realmRange: [5, 8],
    triggerConditions: [cond.lacksFlag('lawComprehended')],
    results: [
      makeResult({ id: 'dt-law-success', text: '感悟一种法则', wheelLabel: '感悟法则', weight: 60, effects: [fx.addTalent({ talentId: 'innate-domain' }), fx.setFlag('lawComprehended', true), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'dt-law-fail', text: '未能感悟', wheelLabel: '未能感悟', weight: 100, effects: [fx.setFlag('lawComprehended', true), fx.changeCultivationProgress(10)] }),
    ],
  }),

  makeEvent({
    id: 'dt-immortal-trial-tier2',
    title: '二级仙位考核',
    description: '完成三级考核后，你有资格挑战二级仙位考核。',
    category: 'special',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.lacksImmortalPosition(), cond.hasFlag('deityChosen')],
    results: [
      makeResult({ id: 'dt-trial2-start', text: '开启二级仙位考核', wheelLabel: '二级仙考', weight: 80, effects: [fx.startImmortalTrial(2, 9, {})] }),
      makeResult({ id: 'dt-trial2-skip', text: '暂时放弃', wheelLabel: '暂时放弃', weight: 50, effects: [fx.changeCultivationProgress(20)] }),
    ],
  }),

  makeEvent({
    id: 'dt-bloodline-upgrade',
    title: '血脉进阶',
    description: '体内血脉觉醒更深，进入更高品阶。',
    category: 'bloodline',
    oneShot: true,
    realmRange: [5, 8],
    triggerConditions: [cond.hasFlag('bloodlineAwakened'), cond.lacksFlag('bloodlineUpgraded')],
    results: [
      makeResult({ id: 'dt-blood-true-dragon', text: '觉醒真龙血脉', wheelLabel: '真龙血脉', weight: 20, effects: [fx.addBloodline('true-dragon-blood'), fx.setFlag('bloodlineUpgraded', true)] }),
      makeResult({ id: 'dt-blood-true-phoenix', text: '觉醒真凤血脉', wheelLabel: '真凤血脉', weight: 20, effects: [fx.addBloodline('true-phoenix-blood'), fx.setFlag('bloodlineUpgraded', true)] }),
      makeResult({ id: 'dt-blood-qilin', text: '觉醒麒麟血脉', wheelLabel: '麒麟血脉', weight: 15, effects: [fx.addBloodline('qilin-blood'), fx.setFlag('bloodlineUpgraded', true)] }),
      makeResult({ id: 'dt-blood-kunpeng', text: '觉醒鲲鹏血脉', wheelLabel: '鲲鹏血脉', weight: 10, effects: [fx.addBloodline('kunpeng-blood'), fx.setFlag('bloodlineUpgraded', true)] }),
      makeResult({ id: 'dt-blood-none', text: '未能进阶', wheelLabel: '未能进阶', weight: 100, effects: [fx.setFlag('bloodlineUpgraded', true)] }),
    ],
  }),

  makeEvent({
    id: 'dt-world-travel',
    title: '游历天下',
    description: '你决定游历天下，增长见闻。',
    category: 'special',
    realmRange: [5, 9],
    results: [
      makeResult({ id: 'dt-travel-insight', text: '游历中悟道', wheelLabel: '游历悟道', weight: 80, effects: [fx.changeCultivationProgress(40), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'dt-travel-treasure', text: '游历中寻得宝物', wheelLabel: '寻得宝物', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'travel-art', name: '游历所得', grade: 'treasure', years: 5000, skills: ['法则之力'] } }), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dt-travel-conflict', text: '游历中与人冲突', wheelLabel: '发生冲突', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'dt-immortal-artifact',
    title: '获得仙器',
    description: '在一处秘境中，你发现了一件仙器级的法宝。',
    category: 'artifact',
    oneShot: true,
    realmRange: [5, 9],
    results: [
      makeResult({ id: 'dt-immortal-art-success', text: '获得仙器', wheelLabel: '获得仙器', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'immortal-art', name: '仙器', grade: 'immortal', years: 10000, skills: ['仙力加持', '法则之力'] } }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'dt-immortal-art-fail', text: '被仙器反噬，重伤', wheelLabel: '被仙器反噬', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'dt-immortal-art-death', text: '被仙器击杀', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于仙器反噬')], riskLevel: 'deadly' }),
    ],
  }),
];

// ============== 合体期事件 ==============
export const INTEGRATION_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'ig-meditation',
    title: '合体吐纳',
    description: '元神与肉身合为一体，法力大涨。修炼已臻化境。',
    category: 'integration',
    realmRange: [6, 6],
    results: [
      makeResult({ id: 'ig-meditation-good', text: '法力大涨', wheelLabel: '法力大涨', weight: 100, effects: [fx.changeCultivationProgress(40), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'ig-meditation-normal', text: '修炼平稳', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeCultivationProgress(20), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'ig-immortal-trial-tier1',
    title: '一级仙位考核',
    description: '完成二级考核后，你有资格挑战一级仙位考核。',
    category: 'special',
    oneShot: true,
    realmRange: [6, 9],
    triggerConditions: [cond.lacksImmortalPosition(), cond.hasFlag('deityChosen')],
    results: [
      makeResult({ id: 'ig-trial1-start', text: '开启一级仙位考核', wheelLabel: '一级仙考', weight: 80, effects: [fx.startImmortalTrial(3, 9, {})] }),
      makeResult({ id: 'ig-trial1-skip', text: '暂时放弃', weight: 50, effects: [fx.changeCultivationProgress(20)] }),
    ],
  }),

  makeEvent({
    id: 'ig-divine-artifact',
    title: '获得神器',
    description: '在一处上古遗迹中，你发现了一件神器级的法宝。',
    category: 'artifact',
    oneShot: true,
    realmRange: [6, 9],
    results: [
      makeResult({ id: 'ig-divine-success', text: '获得神器', wheelLabel: '获得神器', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'divine-art', name: '神器', grade: 'divine', years: 100000, skills: ['神力加持', '法则之主'] } }), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'ig-divine-fail', text: '神器自爆，重伤', wheelLabel: '神器自爆', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'ig-divine-death', text: '被神器击杀', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于神器')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ig-realm-guardian',
    title: '一方守护',
    description: '你已成为一方强者，可以考虑守护一方安宁。',
    category: 'special',
    oneShot: true,
    realmRange: [6, 9],
    triggerConditions: [cond.lacksFlag('guardianDecision')],
    results: [
      makeResult({ id: 'ig-guardian-yes', text: '成为一方守护者', wheelLabel: '一方守护', weight: 60, effects: [fx.addTitle('realm-guardian'), fx.setFlag('guardianDecision', true), fx.addTrait('guardian'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'ig-guardian-no', text: '专心修炼，不问世事', wheelLabel: '专心修炼', weight: 80, effects: [fx.setFlag('guardianDecision', true), fx.changeCultivationProgress(40)] }),
    ],
  }),
];

// ============== 大乘期事件 ==============
export const MAHAYANA_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'mh-meditation',
    title: '大乘吐纳',
    description: '大道将成，法力通天。距离飞升仅一步之遥。',
    category: 'mahayana',
    realmRange: [7, 7],
    results: [
      makeResult({ id: 'mh-meditation-good', text: '法力通天', wheelLabel: '法力通天', weight: 100, effects: [fx.changeCultivationProgress(45), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'mh-meditation-normal', text: '修炼平稳', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeCultivationProgress(20), fx.advanceHumanTime(10)] }),
    ],
  }),

  makeEvent({
    id: 'mh-immortal-trial-tier4',
    title: '神王级考核',
    description: '完成一级考核后，你有资格挑战最高等级的神王级考核。',
    category: 'special',
    oneShot: true,
    realmRange: [7, 9],
    triggerConditions: [cond.lacksImmortalPosition(), cond.hasFlag('deityChosen')],
    results: [
      makeResult({ id: 'mh-trial4-start', text: '开启神王级考核', wheelLabel: '神王考核', weight: 50, effects: [fx.startImmortalTrial(4, 9, {})] }),
      makeResult({ id: 'mh-trial4-skip', text: '暂时放弃', weight: 80, effects: [fx.changeCultivationProgress(20)] }),
    ],
  }),

  makeEvent({
    id: 'mh-chaos-artifact',
    title: '混沌灵宝',
    description: '你感应到一件混沌灵宝即将现世，前去争夺。',
    category: 'artifact',
    oneShot: true,
    realmRange: [7, 9],
    results: [
      makeResult({ id: 'mh-chaos-success', text: '获得混沌灵宝', wheelLabel: '混沌灵宝', weight: 15, effects: [fx.addArtifact({ artifact: { id: 'chaos-art', name: '混沌灵宝', grade: 'chaos', years: 1000000, skills: ['混沌之力', '创世之力'] } }), fx.changeCultivationProgress(100), fx.addTalent({ talentId: 'chaos-physique' })] }),
      makeResult({ id: 'mh-chaos-fail', text: '争夺失败', wheelLabel: '争夺失败', weight: 50, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'mh-chaos-death', text: '陨落于争夺', wheelLabel: '陨落', weight: 20, effects: [fx.death('陨落于混沌灵宝争夺')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'mh-tribulation-prepare',
    title: '渡劫准备',
    description: '你即将迎来飞升天劫，需要做好准备。',
    category: 'tribulation',
    oneShot: true,
    realmRange: [7, 8],
    triggerConditions: [cond.lacksFlag('tribulationPrepared')],
    results: [
      makeResult({ id: 'mh-trib-prepare-success', text: '准备充分，渡劫成功率提升', wheelLabel: '准备充分', weight: 80, effects: [fx.setFlag('tribulationPrepared', true), fx.addTrait('tribulation-buff'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'mh-trib-prepare-normal', text: '准备一般', wheelLabel: '准备一般', weight: 60, effects: [fx.setFlag('tribulationPrepared', true), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'mh-trib-prepare-fail', text: '准备被打扰，未能完成', wheelLabel: '准备被打扰', weight: 30, effects: [fx.setFlag('tribulationPrepared', true)] }),
    ],
  }),
];

// ============== 渡劫期事件 ==============
export const TRIBULATION_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'tr-tribulation',
    title: '飞升天劫',
    description: '九重天劫降临，渡之则飞升仙界，败之则灰飞烟灭。',
    category: 'tribulation',
    oneShot: true,
    realmRange: [8, 8],
    triggerConditions: [cond.hasFlag('tribulationPrepared')],
    results: [
      makeResult({ id: 'tr-trib-success', text: '渡劫成功，飞升仙界！', wheelLabel: '渡劫成功', weight: 60, effects: [fx.changeRealm(1), fx.addTitle('ascended-immortal'), fx.setFlag('ascended', true)] }),
      makeResult({ id: 'tr-trib-fail', text: '渡劫失败，魂飞魄散', wheelLabel: '渡劫失败', weight: 30, effects: [fx.death('陨落于天劫')], riskLevel: 'deadly' }),
      makeResult({ id: 'tr-trib-reincarnate', text: '渡劫失败，元神转世', wheelLabel: '元神转世', weight: 10, effects: [fx.ending('reincarnation-rebirth', '转世重生', 'reincarnation')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'tr-immortal-emperor-trial',
    title: '仙帝考核',
    description: '若已成就一级仙位，可挑战仙帝考核。',
    category: 'special',
    oneShot: true,
    realmRange: [8, 11],
    triggerConditions: [cond.hasImmortalPosition()],
    results: [
      makeResult({ id: 'tr-emperor-start', text: '开启仙帝考核', wheelLabel: '仙帝考核', weight: 50, effects: [fx.startImmortalTrial(4, 9, {}), fx.setFlag('emperorTrialStarted', true)] }),
      makeResult({ id: 'tr-emperor-skip', text: '暂时放弃', weight: 80, effects: [fx.changeCultivationProgress(30)] }),
    ],
  }),
];

// ============== 真仙及以上事件 ==============
export const TRUE_IMMORTAL_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'ti-meditation',
    title: '仙界吐纳',
    description: '飞升仙界后，灵气浓郁，修炼速度倍增。',
    category: 'true-immortal',
    realmRange: [9, 11],
    results: [
      makeResult({ id: 'ti-meditation-good', text: '仙力大进', wheelLabel: '仙力大进', weight: 100, effects: [fx.changeCultivationProgress(50), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'ti-meditation-normal', text: '修炼平稳', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeCultivationProgress(25), fx.advanceHumanTime(20)] }),
    ],
  }),

  makeEvent({
    id: 'ti-immortal-position-grant',
    title: '成就仙位',
    description: '完成仙位考核，正式成就仙位。',
    category: 'special',
    oneShot: true,
    realmRange: [9, 11],
    triggerConditions: [cond.hasImmortalTrial(), cond.immortalTrialStatusIs('completed'), cond.lacksImmortalPosition()],
    results: [
      makeResult({ id: 'ti-grant-sword', text: '成就剑仙', wheelLabel: '剑仙', weight: 80, effects: [fx.grantImmortalPosition('sword-immortal'), fx.ending('ending-sword-immortal', '剑仙之位', 'immortal')] }),
      makeResult({ id: 'ti-grant-pill', text: '成就丹仙', wheelLabel: '丹仙', weight: 80, effects: [fx.grantImmortalPosition('pill-immortal'), fx.ending('ending-pill-immortal', '丹仙之位', 'immortal')] }),
      makeResult({ id: 'ti-grant-formation', text: '成就阵仙', wheelLabel: '阵仙', weight: 80, effects: [fx.grantImmortalPosition('formation-immortal'), fx.ending('ending-formation-immortal', '阵仙之位', 'immortal')] }),
      makeResult({ id: 'ti-grant-artifact', text: '成就器仙', wheelLabel: '器仙', weight: 80, effects: [fx.grantImmortalPosition('artifact-immortal'), fx.ending('ending-artifact-immortal', '器仙之位', 'immortal')] }),
      makeResult({ id: 'ti-grant-beast', text: '成就兽仙', wheelLabel: '兽仙', weight: 80, effects: [fx.grantImmortalPosition('beast-immortal'), fx.ending('ending-beast-immortal', '兽仙之位', 'immortal')] }),
      makeResult({ id: 'ti-grant-thunder', text: '成就雷仙', wheelLabel: '雷仙', weight: 60, effects: [fx.grantImmortalPosition('thunder-immortal'), fx.ending('ending-thunder-immortal', '雷仙之位', 'immortal')] }),
      makeResult({ id: 'ti-grant-fire', text: '成就火仙', wheelLabel: '火仙', weight: 60, effects: [fx.grantImmortalPosition('fire-immortal'), fx.ending('ending-fire-immortal', '火仙之位', 'immortal')] }),
      makeResult({ id: 'ti-grant-dragon', text: '成就龙仙', wheelLabel: '龙仙', weight: 40, effects: [fx.grantImmortalPosition('dragon-immortal'), fx.ending('ending-dragon-immortal', '龙仙之位', 'immortal')] }),
    ],
  }),

  makeEvent({
    id: 'ti-immortal-emperor',
    title: '仙帝之位',
    description: '完成神王级考核，成就仙帝之位。',
    category: 'special',
    oneShot: true,
    realmRange: [10, 11],
    triggerConditions: [cond.hasImmortalTrial(), cond.immortalTrialStatusIs('completed')],
    results: [
      makeResult({ id: 'ti-emperor-success', text: '成就仙帝之位', wheelLabel: '仙帝', weight: 60, effects: [fx.grantImmortalPosition('immortal-emperor'), fx.ending('ending-immortal-emperor', '仙帝之位', 'immortal')] }),
      makeResult({ id: 'ti-dao-ancestor', text: '成就道祖之位', wheelLabel: '道祖', weight: 30, effects: [fx.grantImmortalPosition('dao-ancestor'), fx.ending('ending-dao-ancestor', '道祖之位', 'immortal')] }),
      makeResult({ id: 'ti-chaos-ancestor', text: '成就混沌祖仙', wheelLabel: '混沌祖仙', weight: 10, effects: [fx.grantImmortalPosition('chaos-ancestor'), fx.ending('ending-chaos-ancestor', '混沌祖仙', 'immortal')] }),
    ],
  }),

  makeEvent({
    id: 'ti-transcend',
    title: '超脱大道',
    description: '仙帝之上，可超脱大道，跳出三界外，不在五行中。',
    category: 'special',
    oneShot: true,
    realmRange: [11, 11],
    triggerConditions: [cond.hasImmortalPosition(), cond.lacksFlag('transcended')],
    results: [
      makeResult({ id: 'ti-transcend-success', text: '超脱大道，逍遥天地', wheelLabel: '超脱大道', weight: 30, effects: [fx.setFlag('transcended', true), fx.ending('transcend-dao', '超脱大道', 'transcend')] }),
      makeResult({ id: 'ti-transcend-fail', text: '超脱失败，重伤', wheelLabel: '超脱失败', weight: 60, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(50)] }),
      makeResult({ id: 'ti-transcend-death', text: '超脱失败，形神俱灭', wheelLabel: '形神俱灭', weight: 20, effects: [fx.death('超脱失败，形神俱灭')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ti-seclusion',
    title: '归隐山林',
    description: '修为有成，你考虑归隐山林，潜心修炼。',
    category: 'special',
    oneShot: true,
    realmRange: [9, 11],
    triggerConditions: [cond.lacksFlag('secluded')],
    results: [
      makeResult({ id: 'ti-seclusion-yes', text: '归隐山林，潜心修炼', wheelLabel: '归隐山林', weight: 60, effects: [fx.setFlag('secluded', true), fx.ending('seclusion-hermit', '归隐山林', 'seclusion')] }),
      makeResult({ id: 'ti-seclusion-no', text: '继续修炼', wheelLabel: '继续修炼', weight: 80, effects: [fx.setFlag('secluded', true), fx.changeCultivationProgress(40)] }),
    ],
  }),
];
