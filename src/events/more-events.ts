// src/events/more-events.ts
// 额外补充事件 - 丰富事件池

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const MORE_EVENTS: GameEvent[] = [
  // === 练气期补充 ===
  makeEvent({
    id: 'me-qc-1',
    title: '偶遇前辈',
    description: '在山道上偶遇一位前辈，他停下脚步打量你。',
    category: 'qi-condensation',
    realmRange: [1, 3],
    results: [
      makeResult({ id: 'me-qc-1-praise', text: '前辈赞你资质不错，赐你一枚丹药', wheelLabel: '前辈赐丹', weight: 50, effects: [fx.addPill('foundation-pill'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'me-qc-1-test', text: '前辈出言考验，你应对得当', wheelLabel: '应对得当', weight: 50, effects: [fx.addTalent({ talentId: 'sharp-mind' }), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'me-qc-1-ignore', text: '前辈冷哼离去，对你不感兴趣', wheelLabel: '前辈离去', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'me-qc-2',
    title: '山贼劫道',
    description: '途经一座山头，山贼拦路劫掠。',
    category: 'combat',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'me-qc-2-win', text: '击退山贼', wheelLabel: '击退山贼', weight: 80, effects: [fx.addSpiritStones(30), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'me-qc-2-pay', text: '献出财物消灾', wheelLabel: '破财消灾', weight: 50, effects: [fx.addSpiritStones(-30)] }),
      makeResult({ id: 'me-qc-2-recruit', text: '收服山贼为徒', wheelLabel: '收服山贼', weight: 20, effects: [fx.setFlag('has-disciple', true), fx.addSpiritStones(50), fx.addTrait('has-disciple')] }),
    ],
  }),

  makeEvent({
    id: 'me-qc-3',
    title: '集市淘宝',
    description: '路过一处凡人集市，看见一些有趣的东西。',
    category: 'special',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'me-qc-3-find', text: '捡漏买到宝物', wheelLabel: '捡漏', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'market-art', name: '集市淘宝', grade: 'spirit', years: 300, skills: ['灵力'] } }), fx.addSpiritStones(-30)] }),
      makeResult({ id: 'me-qc-3-miss', text: '没看到什么好东西', wheelLabel: '无所获', weight: 80, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'me-qc-3-scam', text: '被摊主欺骗', wheelLabel: '被骗', weight: 20, effects: [fx.addSpiritStones(-50)] }),
    ],
  }),

  makeEvent({
    id: 'me-qc-4',
    title: '荒野露营',
    description: '天色已晚，你在荒野中找地方过夜。',
    category: 'special',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'me-qc-4-rest', text: '平安过夜', wheelLabel: '平安过夜', weight: 80, effects: [fx.clearFlag('injured'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'me-qc-4-attack', text: '半夜被妖兽偷袭', wheelLabel: '被偷袭', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'me-qc-4-treasure', text: '夜半发现宝光', wheelLabel: '发现宝光', weight: 10, effects: [fx.addArtifact({ artifact: { id: 'night-art', name: '夜半所得', grade: 'spirit', years: 500, skills: ['灵力'] } })] }),
    ],
  }),

  makeEvent({
    id: 'me-qc-5',
    title: '偶遇同门',
    description: '在路上偶遇一位同门师兄弟。',
    category: 'sect',
    realmRange: [1, 6],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'me-qc-5-coop', text: '合作历练', wheelLabel: '合作历练', weight: 80, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'me-qc-5-info', text: '交流情报', wheelLabel: '交流情报', weight: 60, effects: [fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'me-qc-5-conflict', text: '因理念不合冲突', wheelLabel: '发生冲突', weight: 30, effects: [fx.setFlag('injured', true), fx.setFlag('hasEnemy', true)] }),
    ],
  }),

  // === 筑基期补充 ===
  makeEvent({
    id: 'me-fd-1',
    title: '灵脉争夺',
    description: '一处灵脉被发现，多方修士前来争夺。',
    category: 'combat',
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'me-fd-1-win', text: '击败对手，占据灵脉', wheelLabel: '占据灵脉', weight: 40, effects: [fx.setFlag('hasCave', true), fx.addSpiritStones(200), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'me-fd-1-share', text: '与对手共享灵脉', wheelLabel: '共享灵脉', weight: 50, effects: [fx.addSpiritStones(100), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'me-fd-1-lose', text: '不敌对手，被赶走', wheelLabel: '被赶走', weight: 30, effects: [fx.setFlag('injured', true)] }),
      makeResult({ id: 'me-fd-1-death', text: '陨落于灵脉争夺', wheelLabel: '陨落', weight: 5, effects: [fx.death('陨落于灵脉争夺')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'me-fd-2',
    title: '功法交换',
    description: '一位修士提议与你交换功法心得。',
    category: 'special',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'me-fd-2-success', text: '交换功法，双方受益', wheelLabel: '交换功法', weight: 60, effects: [fx.addTechnique('exchanged-technique'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'me-fd-2-scam', text: '对方以假功法骗你', wheelLabel: '被骗', weight: 30, effects: [fx.addSpiritStones(-50)] }),
      makeResult({ id: 'me-fd-2-refuse', text: '拒绝交换', wheelLabel: '拒绝', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'me-fd-3',
    title: '妖兽潮',
    description: '妖兽潮爆发，万兽奔腾，沿途生灵涂炭。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 6],
    triggerConditions: [cond.lacksFlag('beastTideResolved')],
    results: [
      makeResult({ id: 'me-fd-3-hero', text: '奋勇杀敌，保护一方百姓', wheelLabel: '奋勇杀敌', weight: 60, effects: [fx.addTitle('beast-tide-hero'), fx.changeCultivationProgress(40), fx.addSpiritStones(200), fx.setFlag('beastTideResolved', true)] }),
      makeResult({ id: 'me-fd-3-survive', text: '在妖兽潮中存活', wheelLabel: '存活', weight: 60, effects: [fx.setFlag('beastTideResolved', true), fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'me-fd-3-death', text: '陨落于妖兽潮', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于妖兽潮')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'me-fd-4',
    title: '拜会前辈',
    description: '你登门拜访一位前辈，希望获得指点。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 6],
    triggerConditions: [cond.lacksFlag('visitedSenior')],
    results: [
      makeResult({ id: 'me-fd-4-teach', text: '前辈传你功法', wheelLabel: '前辈传法', weight: 60, effects: [fx.addTechnique('senior-technique'), fx.setFlag('visitedSenior', true), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'me-fd-4-test', text: '前辈考验你，通过', wheelLabel: '通过考验', weight: 50, effects: [fx.addTalent({ talentId: 'sharp-mind' }), fx.setFlag('visitedSenior', true)] }),
      makeResult({ id: 'me-fd-4-reject', text: '前辈不见客', wheelLabel: '不见客', weight: 50, effects: [fx.setFlag('visitedSenior', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 金丹期补充 ===
  makeEvent({
    id: 'me-cf-1',
    title: '金丹异变',
    description: '你的金丹发生异变，可能更强也可能崩散。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 3],
    triggerConditions: [cond.lacksFlag('goldenCoreMutated')],
    results: [
      makeResult({ id: 'me-cf-1-success', text: '金丹异变成功，品质提升', wheelLabel: '金丹异变', weight: 50, effects: [fx.setFlag('goldenCoreMutated', true), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'prodigy' })] }),
      makeResult({ id: 'me-cf-1-fail', text: '金丹异变失败，险些崩散', wheelLabel: '金丹崩散', weight: 30, effects: [fx.setFlag('goldenCoreMutated', true), fx.changeCultivationProgress(-30), fx.setFlag('severelyInjured', true)], riskLevel: 'risky' }),
      makeResult({ id: 'me-cf-1-death', text: '金丹崩散，陨落', wheelLabel: '陨落', weight: 10, effects: [fx.death('金丹崩散')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'me-cf-2',
    title: '寻得古宝',
    description: '在一处秘境中，你寻得一件古宝。',
    category: 'adventure',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'me-cf-2-treasure', text: '获得古宝', wheelLabel: '获得古宝', weight: 60, effects: [fx.addArtifact({ artifact: { id: 'ancient-treasure', name: '古宝', grade: 'treasure', years: 5000, skills: ['古宝之力'] } })] }),
      makeResult({ id: 'me-cf-2-cursed', text: '古宝有诅咒，反噬', wheelLabel: '古宝反噬', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'me-cf-2-empty', text: '只是普通法器', wheelLabel: '普通法器', weight: 60, effects: [fx.addArtifact({ artifact: { id: 'common-art', name: '普通法器', grade: 'spirit', years: 500, skills: ['灵力'] } })] }),
    ],
  }),

  makeEvent({
    id: 'me-cf-3',
    title: '宗门危机',
    description: '宗门遭遇重大危机，需要长老们出力。',
    category: 'sect',
    oneShot: true,
    realmRange: [3, 7],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'me-cf-3-hero', text: '挺身而出，化解危机', wheelLabel: '化解危机', weight: 50, effects: [fx.addTitle('sect-savior'), fx.changeCultivationProgress(50), fx.addSpiritStones(500)] }),
      makeResult({ id: 'me-cf-3-contribute', text: '尽一份力', wheelLabel: '尽一份力', weight: 70, effects: [fx.changeCultivationProgress(20), fx.addSpiritStones(100)] }),
      makeResult({ id: 'me-cf-3-fail', text: '救援失败，宗门受损', wheelLabel: '救援失败', weight: 30, effects: [fx.setFlag('sect-declined', true), fx.setFlag('injured', true)] }),
    ],
  }),

  // === 元婴期补充 ===
  makeEvent({
    id: 'me-ns-1',
    title: '元婴出窍',
    description: '你尝试让元婴出窍，游历天地。',
    category: 'special',
    realmRange: [4, 7],
    results: [
      makeResult({ id: 'me-ns-1-success', text: '元婴出窍，感悟天地', wheelLabel: '元婴出窍', weight: 70, effects: [fx.changeCultivationProgress(40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'me-ns-1-treasure', text: '元婴游历中发现宝物', wheelLabel: '发现宝物', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'yuanying-art', name: '元婴所得', grade: 'treasure', years: 5000, skills: ['元婴之力'] } })] }),
      makeResult({ id: 'me-ns-1-danger', text: '元婴遭遇危险', wheelLabel: '遭遇危险', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'me-ns-2',
    title: '夺舍危机',
    description: '一名元婴老怪试图夺舍你。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 5],
    triggerConditions: [cond.lacksFlag('possessionCrisisResolved')],
    results: [
      makeResult({ id: 'me-ns-2-win', text: '反吞夺舍者，修为暴涨', wheelLabel: '反吞夺舍', weight: 30, effects: [fx.changeCultivationProgress(80), fx.addTalent({ talentId: 'prodigy' }), fx.setFlag('possessionCrisisResolved', true)] }),
      makeResult({ id: 'me-ns-2-resist', text: '勉强抵抗，但重伤', wheelLabel: '勉强抵抗', weight: 50, effects: [fx.setFlag('possessionCrisisResolved', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'me-ns-2-lose', text: '被夺舍，肉身易主', wheelLabel: '被夺舍', weight: 20, effects: [fx.death('被夺舍'), fx.ending('death-betrayal', '被夺舍', 'death')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'me-ns-3',
    title: '开宗立派',
    description: '修为有成，你考虑开宗立派。',
    category: 'sect',
    oneShot: true,
    realmRange: [4, 7],
    triggerConditions: [cond.lacksFlag('sectDecision')],
    results: [
      makeResult({ id: 'me-ns-3-establish', text: '开宗立派', wheelLabel: '开宗立派', weight: 50, effects: [fx.addTitle('sect-founder'), fx.setFlag('sectDecision', true), fx.setFaction({ faction: 'neutral' }), fx.addSpiritStones(1000), fx.addTrait('sect-leader')] }),
      makeResult({ id: 'me-ns-3-stay', text: '留在原宗门', wheelLabel: '留在原宗门', weight: 80, effects: [fx.setFlag('sectDecision', true), fx.changeCultivationProgress(20)] }),
    ],
  }),

  // === 化神期补充 ===
  makeEvent({
    id: 'me-dt-1',
    title: '法则感悟',
    description: '你尝试感悟天地法则。',
    category: 'talent',
    realmRange: [5, 8],
    results: [
      makeResult({ id: 'me-dt-1-insight', text: '感悟一种法则', wheelLabel: '感悟法则', weight: 50, effects: [fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'innate-domain' })] }),
      makeResult({ id: 'me-dt-1-partial', text: '略有感悟', wheelLabel: '略有感悟', weight: 70, effects: [fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'me-dt-1-fail', text: '未能感悟', wheelLabel: '未能感悟', weight: 30, effects: [fx.changeCultivationProgress(5)] }),
    ],
  }),

  makeEvent({
    id: 'me-dt-2',
    title: '天地大劫',
    description: '天地大劫降临，凡间生灵涂炭。',
    category: 'karma',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.lacksFlag('greatCalamityResolved')],
    results: [
      makeResult({ id: 'me-dt-2-hero', text: '化解大劫，名留青史', wheelLabel: '化解大劫', weight: 30, effects: [fx.addTitle('calamity-savior'), fx.addTalent({ talentId: 'immortal-emperor-fate' }), fx.setFlag('greatCalamityResolved', true), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'me-dt-2-survive', text: '在大劫中存活', wheelLabel: '大劫存活', weight: 50, effects: [fx.setFlag('greatCalamityResolved', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'me-dt-2-death', text: '陨落于大劫', wheelLabel: '陨落', weight: 20, effects: [fx.death('陨落于天地大劫')], riskLevel: 'deadly' }),
    ],
  }),

  // === 战斗事件补充 ===
  makeEvent({
    id: 'me-combat-1',
    title: '强敌来袭',
    description: '一名比你高一境界的强敌找上门来。',
    category: 'combat',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'me-combat-1-win', text: '越阶战胜强敌', wheelLabel: '越阶战胜', weight: 30, effects: [fx.addTitle('cross-realm-champion'), fx.changeCultivationProgress(50), fx.addSpiritStones(300)] }),
      makeResult({ id: 'me-combat-1-flee', text: '不敌逃走', wheelLabel: '不敌逃走', weight: 50, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'me-combat-1-lose', text: '被强敌击败', wheelLabel: '被击败', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.addSpiritStones(-100), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'me-combat-1-death', text: '陨落于强敌之手', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于强敌之手')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'me-combat-2',
    title: '路见不平',
    description: '路上看见有人正在欺负一名弱小修士。',
    category: 'combat',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'me-combat-2-help', text: '出手相助', wheelLabel: '出手相助', weight: 60, effects: [fx.addTrait('righteous-act'), fx.changeCultivationProgress(20), fx.addSpiritStones(50)] }),
      makeResult({ id: 'me-combat-2-ignore', text: '视而不见', wheelLabel: '视而不见', weight: 60, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'me-combat-2-join', text: '加入欺凌', wheelLabel: '加入欺凌', weight: 20, effects: [fx.addTrait('evil-act'), fx.addSpiritStones(80), fx.setFaction({ faction: 'demonic' })] }),
    ],
  }),

  makeEvent({
    id: 'me-combat-3',
    title: '比武大会',
    description: '一场比武大会即将开始，各路修士齐聚。',
    category: 'combat',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'me-combat-3-champion', text: '夺得比武大会冠军', wheelLabel: '比武冠军', weight: 30, effects: [fx.addTitle('tournament-champion'), fx.changeCultivationProgress(50), fx.addSpiritStones(500)] }),
      makeResult({ id: 'me-combat-3-top3', text: '进入前三', wheelLabel: '前三', weight: 50, effects: [fx.changeCultivationProgress(30), fx.addSpiritStones(200)] }),
      makeResult({ id: 'me-combat-3-normal', text: '表现平平', wheelLabel: '表现平平', weight: 80, effects: [fx.changeCultivationProgress(10), fx.addSpiritStones(50)] }),
      makeResult({ id: 'me-combat-3-fail', text: '首轮落败', wheelLabel: '首轮落败', weight: 30, effects: [fx.setFlag('injured', true)] }),
    ],
  }),

  // === 奇遇事件补充 ===
  makeEvent({
    id: 'me-adv-1',
    title: '天降祥瑞',
    description: '天降祥瑞，灵气汇聚。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'me-adv-1-bless', text: '祥瑞加持，修为大进', wheelLabel: '祥瑞加持', weight: 70, effects: [fx.changeCultivationProgress(60), fx.addTalent({ talentId: 'lucky-star' })] }),
      makeResult({ id: 'me-adv-1-treasure', text: '祥瑞带来宝物', wheelLabel: '祥瑞宝物', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'auspicious-art', name: '祥瑞之宝', grade: 'treasure', years: 5000, skills: ['祥瑞之力'] } })] }),
    ],
  }),

  makeEvent({
    id: 'me-adv-2',
    title: '神秘石碑',
    description: '你发现一块神秘的石碑，上面刻着古老文字。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('stoneTabletResolved')],
    results: [
      makeResult({ id: 'me-adv-2-insight', text: '参悟石碑，感悟法则', wheelLabel: '参悟石碑', weight: 50, effects: [fx.addTechnique('stone-tablet-technique'), fx.setFlag('stoneTabletResolved', true), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'me-adv-2-fail', text: '无法参悟', wheelLabel: '无法参悟', weight: 50, effects: [fx.setFlag('stoneTabletResolved', true), fx.changeCultivationProgress(10)] }),
    ],
  }),

  makeEvent({
    id: 'me-adv-3',
    title: '海底龙宫',
    description: '你潜入深海，发现一座龙宫遗迹。',
    category: 'adventure',
    oneShot: true,
    realmRange: [5, 9],
    results: [
      makeResult({ id: 'me-adv-3-treasure', text: '获得龙宫遗宝', wheelLabel: '龙宫遗宝', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'dragon-palace-art', name: '龙宫遗宝', grade: 'immortal', years: 50000, skills: ['龙族之力'] } }), fx.addBloodline('azure-dragon-blood')] }),
      makeResult({ id: 'me-adv-3-legacy', text: '获得龙族传承', wheelLabel: '龙族传承', weight: 20, effects: [fx.addTechnique('dragon-legacy'), fx.changeCultivationProgress(80), fx.addBloodline('true-dragon-blood')] }),
      makeResult({ id: 'me-adv-3-guardian', text: '龙宫守护者苏醒', wheelLabel: '守护者苏醒', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'me-adv-4',
    title: '星外飞剑',
    description: '一道飞剑从天而降，插在你面前。',
    category: 'adventure',
    oneShot: true,
    realmRange: [4, 8],
    results: [
      makeResult({ id: 'me-adv-4-sword', text: '获得星外飞剑', wheelLabel: '星外飞剑', weight: 40, effects: [fx.addArtifact({ artifact: { id: 'star-sword', name: '星外飞剑', grade: 'immortal', years: 50000, skills: ['星辰之力', '剑意'] } }), fx.addTalent({ talentId: 'sword-genius' })] }),
      makeResult({ id: 'me-adv-4-repel', text: '飞剑飞走', wheelLabel: '飞剑飞走', weight: 50, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'me-adv-4-attack', text: '飞剑攻击你', wheelLabel: '飞剑攻击', weight: 10, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 心境事件补充 ===
  makeEvent({
    id: 'me-mind-1',
    title: '红尘历练',
    description: '你化身凡人，体验红尘百态。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('redDustExperienced')],
    results: [
      makeResult({ id: 'me-mind-1-insight', text: '红尘历练，心境提升', wheelLabel: '红尘历练', weight: 70, effects: [fx.setFlag('redDustExperienced', true), fx.addTalent({ talentId: 'iron-will' }), fx.changeCultivationProgress(40), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'me-mind-1-stuck', text: '陷入红尘，无法自拔', wheelLabel: '陷入红尘', weight: 20, effects: [fx.setFlag('redDustExperienced', true), fx.changeCultivationProgress(-20), fx.advanceHumanTime(10)], riskLevel: 'risky' }),
      makeResult({ id: 'me-mind-1-fail', text: '红尘历练失败', wheelLabel: '历练失败', weight: 30, effects: [fx.setFlag('redDustExperienced', true), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'me-mind-2',
    title: '禅定悟道',
    description: '你进入禅定，尝试感悟大道。',
    category: 'talent',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'me-mind-2-success', text: '禅定悟道成功', wheelLabel: '禅定悟道', weight: 50, effects: [fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'me-mind-2-partial', text: '略有感悟', wheelLabel: '略有感悟', weight: 70, effects: [fx.changeCultivationProgress(25)] }),
      makeResult({ id: 'me-mind-2-fail', text: '未能悟道', wheelLabel: '未能悟道', weight: 30, effects: [fx.changeCultivationProgress(5)] }),
    ],
  }),

  // === 道侣事件补充 ===
  makeEvent({
    id: 'me-romance-1',
    title: '道侣同行',
    description: '与道侣一起外出历练。',
    category: 'romance',
    realmRange: [2, 8],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'me-romance-1-good', text: '道侣配合默契，收获颇丰', wheelLabel: '配合默契', weight: 80, effects: [fx.changeCultivationProgress(30), fx.addSpiritStones(100), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'me-romance-1-treasure', text: '道侣发现宝物', wheelLabel: '道侣献宝', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'couple-art', name: '道侣所获', grade: 'treasure', years: 3000, skills: ['情缘之力'] } })] }),
      makeResult({ id: 'me-romance-1-conflict', text: '因分配问题发生争执', wheelLabel: '发生争执', weight: 30, effects: [fx.advanceHumanTime(1), fx.addTrait('couple-conflict')] }),
    ],
  }),

  makeEvent({
    id: 'me-romance-2',
    title: '红颜知己',
    description: '你结识一位红颜知己。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('metConfidante'), cond.lacksFlag('hasCompanion')],
    results: [
      makeResult({ id: 'me-romance-2-fall', text: '坠入爱河', wheelLabel: '坠入爱河', weight: 50, effects: [fx.setFlag('metConfidante', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'me-romance-2-friend', text: '成为知己', wheelLabel: '成为知己', weight: 60, effects: [fx.setFlag('metConfidante', true), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'me-romance-2-miss', text: '擦肩而过', wheelLabel: '擦肩而过', weight: 50, effects: [fx.setFlag('metConfidante', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 修炼资源事件补充 ===
  makeEvent({
    id: 'me-res-1',
    title: '灵兽出现',
    description: '一只灵兽出现在你面前，似乎想跟随你。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 7],
    worldTypes: ['cultivation', 'xuanhuan', 'high-martial'],
    triggerConditions: [cond.lacksFlag('hasSpiritBeast'), cond.isHumanRoute()],
    results: [
      makeResult({ id: 'me-res-1-tame', text: '驯服灵兽，结为灵宠', wheelLabel: '驯服灵兽', weight: 50, effects: [fx.setFlag('hasSpiritBeast', true), fx.setFlag('beast-tamed', true), fx.setFlag('beast-acquired', true), fx.addTrait('spirit-pet-bond'), fx.addReputation(15), fx.changeCultivationProgress(20), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'me-res-1-pact', text: '以血契之，缔结契约', wheelLabel: '血契灵兽', weight: 30, effects: [fx.setFlag('hasSpiritBeast', true), fx.setFlag('beast-contracted', true), fx.setFlag('beast-acquired', true), fx.addTrait('spirit-pet-bond'), fx.addTrait('beast-tamer-trait'), fx.changeCultivationProgress(35), fx.addLifespan(40), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'me-res-1-fail', text: '灵兽受惊逃走，未能收服', wheelLabel: '灵兽逃走', weight: 50, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'me-res-2',
    title: '商会任务',
    description: '万宝阁委托你护送一批货物。',
    category: 'special',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'me-res-2-success', text: '护送成功', wheelLabel: '护送成功', weight: 70, effects: [fx.addSpiritStones(200), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'me-res-2-ambush', text: '途中遭遇袭击', wheelLabel: '遭遇袭击', weight: 30, effects: [fx.setFlag('injured', true), fx.addSpiritStones(50)] }),
      makeResult({ id: 'me-res-2-fail', text: '货物被劫', wheelLabel: '货物被劫', weight: 20, effects: [fx.addSpiritStones(-100)] }),
    ],
  }),

  // === 天劫事件补充 ===
  makeEvent({
    id: 'me-trib-1',
    title: '心魔劫',
    description: '心魔劫降临，考验你的道心。',
    category: 'karma',
    oneShot: true,
    realmRange: [4, 8],
    triggerConditions: [cond.lacksFlag('heartDemonTribulationPassed')],
    results: [
      makeResult({ id: 'me-trib-1-pass', text: '渡过心魔劫', wheelLabel: '渡过心魔劫', weight: 60, effects: [fx.setFlag('heartDemonTribulationPassed', true), fx.addTalent({ talentId: 'iron-will' }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'me-trib-1-struggle', text: '与心魔苦战', wheelLabel: '苦战', weight: 30, effects: [fx.setFlag('heartDemonTribulationPassed', true), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'me-trib-1-fail', text: '陨落于心魔劫', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于心魔劫'), fx.ending('death-heart-demon', '心魔劫', 'death')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'me-trib-2',
    title: '小天劫',
    description: '修炼过快引来小天劫。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('minorTribulationPassed')],
    results: [
      makeResult({ id: 'me-trib-2-pass', text: '渡过小天劫', wheelLabel: '渡过小天劫', weight: 70, effects: [fx.setFlag('minorTribulationPassed', true), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'iron-will' })] }),
      makeResult({ id: 'me-trib-2-struggle', text: '险渡小天劫', wheelLabel: '险渡', weight: 20, effects: [fx.setFlag('minorTribulationPassed', true), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'me-trib-2-fail', text: '陨落于小天劫', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于小天劫'), fx.ending('death-tribulation', '陨落于天劫', 'death')], riskLevel: 'deadly' }),
    ],
  }),

  // === 妖兽路线补充 ===
  makeEvent({
    id: 'me-beast-1',
    title: '妖兽迁徙',
    description: '你跟随兽群迁徙到新的领地。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({ id: 'me-beast-1-success', text: '迁徙成功，找到新领地', wheelLabel: '迁徙成功', weight: 70, effects: [fx.changeBeastYears(100), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'me-beast-1-die', text: '迁徙途中遭遇危险', wheelLabel: '遭遇危险', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'me-beast-2',
    title: '兽王挑战',
    description: '一只妖兽向你发起挑战，争夺领地。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({ id: 'me-beast-2-win', text: '击败挑战者', wheelLabel: '击败挑战者', weight: 60, effects: [fx.changeBeastYears(200), fx.addTrait('beast-king')] }),
      makeResult({ id: 'me-beast-2-flee', text: '不敌逃走', wheelLabel: '不敌逃走', weight: 30, effects: [fx.setFlag('injured', true)] }),
      makeResult({ id: 'me-beast-2-death', text: '被挑战者击杀', wheelLabel: '陨落', weight: 10, effects: [fx.death('被兽王击杀')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'me-beast-3',
    title: '化形前夕',
    description: '你的妖力已近化形之境。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(80000), cond.lacksFlag('preTransformReady')],
    results: [
      makeResult({ id: 'me-beast-3-ready', text: '准备化形，闭关修炼', wheelLabel: '准备化形', weight: 80, effects: [fx.setFlag('preTransformReady', true), fx.changeBeastYears(20000), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'me-beast-3-not-ready', text: '尚需积累', wheelLabel: '尚需积累', weight: 50, effects: [fx.setFlag('preTransformReady', true), fx.changeBeastYears(10000), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 散修事件补充 ===
  makeEvent({
    id: 'me-wild-1',
    title: '散修联盟',
    description: '一群散修组建联盟，邀请你加入。',
    category: 'wild',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('wildAllianceResolved')],
    results: [
      makeResult({ id: 'me-wild-1-join', text: '加入散修联盟', wheelLabel: '加入联盟', weight: 60, effects: [fx.setFlag('wildAllianceResolved', true), fx.addTitle('wild-alliance-member'), fx.addSpiritStones(100), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'me-wild-1-refuse', text: '婉拒邀请', wheelLabel: '婉拒', weight: 80, effects: [fx.setFlag('wildAllianceResolved', true), fx.changeCultivationProgress(10)] }),
    ],
  }),

  makeEvent({
    id: 'me-wild-2',
    title: '黑市交易',
    description: '你发现一处黑市，有各种见不得光的交易。',
    category: 'wild',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'me-wild-2-buy', text: '在黑市淘宝', wheelLabel: '黑市淘宝', weight: 60, effects: [fx.addSpiritStones(-300), fx.addArtifact({ artifact: { id: 'black-market-art', name: '黑市所得', grade: 'treasure', years: 3000, skills: ['神秘之力'] } })] }),
      makeResult({ id: 'me-wild-2-sell', text: '在黑市出售宝物', wheelLabel: '出售宝物', weight: 50, effects: [fx.addSpiritStones(300)] }),
      makeResult({ id: 'me-wild-2-raid', text: '黑市被围剿', wheelLabel: '被围剿', weight: 20, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
    ],
  }),
];
