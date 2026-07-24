// src/events/formation-events.ts
// 阵法事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const FORMATION_EVENTS: GameEvent[] = [
  // === 阵法学习·入门启蒙 ===
  makeEvent({
    id: 'fm-learn-1',
    title: '阵法启蒙·识得阵旗',
    description: '你在宗门藏经阁中偶然翻到一卷《初阶阵图概览》，书中详述阵旗、阵盘、阵眼之理。虽是入门读物，却令你对阵法之道生起几分好奇。',
    category: 'formation',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'fm-learn-1-skip', text: '草草翻阅，无意深究', wheelLabel: '草草翻阅', weight: 60, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-learn-1-study', text: '闭关研读，记下要点', wheelLabel: '闭关研读', weight: 70, effects: [fx.addTechnique('basic-formation-manual'), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-learn-1-practice', text: '以 100 灵石购阵旗试布小阵', wheelLabel: '购旗试布', weight: 50, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addTechnique('basic-formation-manual'), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-learn-1-fail', text: '强记阵理，神识略损', wheelLabel: '神识略损', weight: 25, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'fm-learn-2',
    title: '阵法入门·布设聚灵小阵',
    description: '你欲在洞府布设一座最基础的聚灵阵，以助日常修习。须购入数杆阵旗与一方阵盘，按图索骥，方能成阵。',
    category: 'formation',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'fm-learn-2-poor', text: '灵石不足，无材布阵', wheelLabel: '无材布阵', weight: 100, conditions: [cond.spiritStonesBelow(150)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-learn-2-cheap', text: '以 150 灵石购劣质阵旗', wheelLabel: '劣质阵旗', weight: 70, conditions: [cond.spiritStonesAtLeast(150)], effects: [fx.spendSpiritStones(150), fx.setFlag('injured', true), fx.advanceHumanTime(2)], riskLevel: 'risky', resultDescription: '阵旗崩断，灵气反噬受伤' }),
      makeResult({ id: 'fm-learn-2-mid', text: '以 400 灵石购中品阵盘', wheelLabel: '中品阵盘', weight: 50, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.addTechnique('spirit-gathering-formation'), fx.setFlag('hasSpiritGatheringArray', true), fx.changeCultivationProgress(35), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-learn-2-high', text: '以 1000 灵石购上品阵盘', wheelLabel: '上品阵盘', weight: 22, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.addTechnique('spirit-gathering-formation'), fx.addTalent({ talentId: 'formation-talent' }), fx.setFlag('hasSpiritGatheringArray', true), fx.changeCultivationProgress(60), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'fm-learn-3',
    title: '阵法进阶·攻防阵纹',
    description: '基础阵法已了然于心，你欲研习攻防阵纹之道。然此阵纹涉及灵气运行之妙，须有名师指点或精研古图方能贯通。',
    category: 'formation',
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'fm-learn-3-self', text: '独自推演，闭关苦研', wheelLabel: '闭关苦研', weight: 60, effects: [fx.addTechnique('attack-defense-formation'), fx.changeCultivationProgress(40), fx.setFlag('injured', true), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-learn-3-teacher', text: '以 800 灵石延请阵师指点', wheelLabel: '延请阵师', weight: 50, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addTechnique('attack-defense-formation'), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(70), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-learn-3-tournament', text: '前往仙城阵法堂旁听', wheelLabel: '阵法堂旁听', weight: 35, effects: [fx.addTechnique('attack-defense-formation'), fx.addReputation(10), fx.changeCultivationProgress(45), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-learn-3-fail', text: '阵理冲突，险走火入魔', wheelLabel: '险走火入魔', weight: 25, effects: [fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'fm-learn-4',
    title: '阵法深造·四象大阵',
    description: '四象大阵乃中阶阵法之冠，以青龙白虎朱雀玄武四灵为阵眼，攻防一体。布阵须四杆灵阶阵旗与一方宝阶阵盘，代价不菲。',
    category: 'formation',
    realmRange: [3, 7],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmLearn4Done')],
    results: [
      makeResult({ id: 'fm-learn-4-poor', text: '阵材难求，暂且搁置', wheelLabel: '暂且搁置', weight: 100, conditions: [cond.spiritStonesBelow(2000)], effects: [fx.setFlag('fmLearn4Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-learn-4-low', text: '以 2000 灵石购入普通阵材', wheelLabel: '普通阵材', weight: 65, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.setFlag('injured', true), fx.setFlag('fmLearn4Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky', resultDescription: '四灵失衡，阵法反噬受伤' }),
      makeResult({ id: 'fm-learn-4-mid', text: '以 5000 灵石购入上等阵材', wheelLabel: '上等阵材', weight: 35, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addTechnique('four-symbols-formation'), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(80), fx.setFlag('fmLearn4Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-learn-4-top', text: '以 12000 灵石购入极品阵材', wheelLabel: '极品阵材', weight: 12, conditions: [cond.spiritStonesAtLeast(12000)], effects: [fx.spendSpiritStones(12000), fx.addTechnique('four-symbols-formation'), fx.addTalent({ talentId: 'formation-talent' }), fx.addTitle('four-symbols-master'), fx.changeCultivationProgress(160), fx.setFlag('fmLearn4Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-learn-4-boom', text: '四灵失控，阵盘崩裂', wheelLabel: '阵盘崩裂', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('fmLearn4Done', true), fx.changeCultivationProgress(-40), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 阵法布设 ===
  makeEvent({
    id: 'fm-setup-1',
    title: '洞府布阵·护山阵法',
    description: '你的洞府近来时有异修窥探，须布设一座护山阵法以保平安。可选小迷阵、聚灵护阵或大型禁制，代价各异。',
    category: 'formation',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'fm-setup-1-poor', text: '灵石不足，仅布简陋阵', wheelLabel: '简陋阵', weight: 100, conditions: [cond.spiritStonesBelow(300)], effects: [fx.advanceHumanTime(2), fx.setFlag('weakCaveArray', true)] }),
      makeResult({ id: 'fm-setup-1-maze', text: '以 300 灵石布小迷阵', wheelLabel: '布小迷阵', weight: 70, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.setFlag('hasCaveArray', true), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-setup-1-guard', text: '以 1000 灵石布聚灵护阵', wheelLabel: '聚灵护阵', weight: 45, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.setFlag('hasCaveArray', true), fx.setFlag('hasSpiritGatheringArray', true), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-setup-1-grand', text: '以 3000 灵石布大型禁制', wheelLabel: '大型禁制', weight: 18, conditions: [cond.spiritStonesAtLeast(3000), cond.hasTalent('formation-talent')], effects: [fx.spendSpiritStones(3000), fx.setFlag('hasGrandCaveArray', true), fx.addTitle('cave-formation-master'), fx.changeCultivationProgress(80), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'fm-setup-2',
    title: '城池大阵·万民护佑',
    description: '一座仙城遭魔修围困，城主恳请你主持布设城池护阵。须征调万民之力，并以阵法统御全城灵脉，方能护佑一城生灵。',
    category: 'formation',
    realmRange: [5, 10],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmSetup2Done')],
    results: [
      makeResult({ id: 'fm-setup-2-refuse', text: '婉拒城主，明哲保身', wheelLabel: '明哲保身', weight: 50, effects: [fx.addKarma(-15), fx.addReputation(-20), fx.setFlag('fmSetup2Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-setup-2-help', text: '主持布阵，护佑全城', wheelLabel: '护佑全城', weight: 60, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addKarma(50), fx.addReputation(120), fx.addTitle('city-formation-guardian'), fx.addSpiritStones(2000), fx.changeCultivationProgress(120), fx.setFlag('fmSetup2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-setup-2-pay', text: '以 5000 灵石购阵材助阵', wheelLabel: '购材助阵', weight: 35, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addKarma(60), fx.addReputation(180), fx.addTitle('city-formation-savior'), fx.addLifespan(80), fx.changeCultivationProgress(200), fx.setFlag('fmSetup2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-setup-2-fail', text: '布阵失败，城破人亡', wheelLabel: '城破人亡', weight: 25, effects: [fx.addKarma(-40), fx.addReputation(-80), fx.setFlag('severelyInjured', true), fx.setFlag('fmSetup2Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  // === 阵法破解 ===
  makeEvent({
    id: 'fm-break-1',
    title: '破解小阵·入门闯阵',
    description: '宗门阵法堂设有一座入门闯阵阵关，破阵者可得宗门贡献与一份阵法奖励。你欲一试身手。',
    category: 'formation',
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'fm-break-1-skip', text: '自知阵理不精，放弃', wheelLabel: '放弃闯阵', weight: 60, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-break-1-pass', text: '细察阵眼，稳步破阵', wheelLabel: '稳步破阵', weight: 55, effects: [fx.addSpiritStones(100), fx.addTechnique('basic-formation-manual'), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-break-1-shine', text: '以阵破阵，惊艳监阵长老', wheelLabel: '惊艳长老', weight: 25, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addSpiritStones(300), fx.addTechnique('attack-defense-formation'), fx.addTitle('young-formation-master'), fx.addReputation(40), fx.changeCultivationProgress(60), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-break-1-trap', text: '误触阵眼，被困半日', wheelLabel: '被困半日', weight: 30, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(-10), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'fm-break-2',
    title: '破解中阵·古修禁制',
    description: '你在古修遗迹中发现一道中阶禁制，禁制之后似有宝光流转。须以阵理推演其破法，或以蛮力强行破开。',
    category: 'formation',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'fm-break-2-study', text: '细推阵理，巧破禁制', wheelLabel: '巧破禁制', weight: 50, effects: [fx.addSpiritStones(500), fx.addHerb('rare-herb'), fx.addTechnique('ancient-formation-fragment'), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-break-2-force', text: '强催灵力，硬破禁制', wheelLabel: '硬破禁制', weight: 45, effects: [fx.setFlag('injured', true), fx.addSpiritStones(300), fx.addHerb('rare-herb'), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-break-2-pay', text: '以 1500 灵石购破阵符', wheelLabel: '购破阵符', weight: 30, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.addArtifact({ artifact: { id: 'ancient-relic-art', name: '古修遗宝', grade: 'treasure', years: 2000, skills: ['古韵', '通灵'] } }), fx.addTechnique('ancient-formation-fragment'), fx.changeCultivationProgress(80), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-break-2-trap', text: '禁制反噬，重伤困阵', wheelLabel: '重伤困阵', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-30), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'fm-break-3',
    title: '破解大阵·魔门封印',
    description: '一座魔门封印大阵现于荒野，阵内封有上古魔物。正道盟主号召众修共破此阵，你亦受邀参与。',
    category: 'formation',
    realmRange: [5, 9],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmBreak3Done')],
    results: [
      makeResult({ id: 'fm-break-3-lead', text: '主持破阵，统领群修', wheelLabel: '主持破阵', weight: 35, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addKarma(40), fx.addReputation(150), fx.addTitle('demon-seal-breaker'), fx.addArtifact({ artifact: { id: 'demon-seal-relic', name: '封魔遗宝', grade: 'immortal', years: 8000, skills: ['封魔', '神威', '通灵'] } }), fx.changeCultivationProgress(180), fx.setFlag('fmBreak3Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-break-3-aid', text: '助阵破封，合力成功', wheelLabel: '合力破封', weight: 55, effects: [fx.addKarma(25), fx.addReputation(60), fx.addSpiritStones(800), fx.addTechnique('demon-seal-formation'), fx.changeCultivationProgress(90), fx.setFlag('fmBreak3Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-break-3-hurt', text: '破阵时遭反噬，重伤退下', wheelLabel: '反噬重伤', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-50), fx.setFlag('fmBreak3Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-break-3-release', text: '破阵失误，魔物破封而出', wheelLabel: '魔物破封', weight: 20, effects: [fx.addKarma(-60), fx.addReputation(-100), fx.setFlag('severelyInjured', true), fx.setFlag('demonReleased', true), fx.setFlag('fmBreak3Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'fm-break-4',
    title: '破阵失误·反噬受创',
    description: '一次破阵时，你误判阵眼方位，触发阵法反噬。灵气暴走，神识被冲击，须当机立断化解。',
    category: 'formation',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'fm-break-4-flee', text: '弃阵而退，保命要紧', wheelLabel: '弃阵而退', weight: 70, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(-15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-break-4-stabilize', text: '强稳阵脚，化解反噬', wheelLabel: '化解反噬', weight: 40, conditions: [cond.hasTalent('formation-talent')], effects: [fx.clearNegativeFlags(), fx.addTechnique('formation-counter-manual'), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-break-4-pay', text: '以 800 灵石请阵师解救', wheelLabel: '请阵师解救', weight: 50, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.restoreHealth({ clearSevere: true }), fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-break-4-hurt', text: '反噬深重，神识大伤', wheelLabel: '神识大伤', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-60), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 阵法感应 ===
  makeEvent({
    id: 'fm-sense-1',
    title: '阵纹感应·天地共鸣',
    description: '一次静坐中，你忽然对周围灵气的流动产生异于常人的感应，仿佛能看见天地间无数隐形的阵纹在流转。这是阵道天赋觉醒之兆。',
    category: 'talent',
    realmRange: [1, 6],
    oneShot: true,
    triggerConditions: [cond.lacksTalent('formation-talent'), cond.lacksFlag('fmSense1Done')],
    results: [
      makeResult({ id: 'fm-sense-1-awaken', text: '深度冥想，稳固天赋', wheelLabel: '稳固天赋', weight: 70, effects: [fx.addTalent({ talentId: 'formation-talent' }), fx.addTitle('innate-formation-talent'), fx.changeCultivationProgress(40), fx.setFlag('fmSense1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-sense-1-show', text: '当众展示，惊动阵法前辈', wheelLabel: '惊动前辈', weight: 35, effects: [fx.addTalent({ talentId: 'formation-talent' }), fx.addReputation(60), fx.addSpiritStones(300), fx.setFlag('fmSense1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-sense-1-fade', text: '灵光一现后归于平庸', wheelLabel: '归于平庸', weight: 25, effects: [fx.setFlag('fmSense1Done', true), fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 阵法大成 ===
  makeEvent({
    id: 'fm-mastery-1',
    title: '阵法大成·以阵悟道',
    description: '数十年研习阵法，你渐有所悟。一座寻常阵法在你手中竟现阵灵之兆，阵纹自行流转，与天地灵气共鸣，似有阵道真意显现。',
    category: 'talent',
    realmRange: [3, 8],
    oneShot: true,
    triggerConditions: [cond.hasTalent('formation-talent'), cond.lacksFlag('fmMastery1Done')],
    results: [
      makeResult({ id: 'fm-mastery-1-enlighten', text: '闭关体悟阵道真意', wheelLabel: '体悟真意', weight: 60, effects: [fx.addTitle('formation-grandmaster'), fx.addTalent({ talentId: 'formation-talent' }), fx.addLifespan(100), fx.changeCultivationProgress(120), fx.setFlag('fmMastery1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-mastery-1-share', text: '出关传授弟子阵道', wheelLabel: '传授弟子', weight: 40, effects: [fx.addTitle('formation-grandmaster'), fx.addReputation(80), fx.addKarma(20), fx.changeCultivationProgress(80), fx.setFlag('fmMastery1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-mastery-1-fail', text: '阵道反噬，走火入魔', wheelLabel: '走火入魔', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-40), fx.setFlag('fmMastery1Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'fm-mastery-2',
    title: '阵道宗师·开宗立派',
    description: '你的阵道修为已达宗师之境，四方阵修前来求教。你欲自立阵道宗门，传道天下，然开宗须巨资与名望兼备。',
    category: 'formation',
    realmRange: [5, 10],
    oneShot: true,
    triggerConditions: [cond.hasTitle('formation-grandmaster'), cond.lacksFlag('fmMastery2Done')],
    results: [
      makeResult({ id: 'fm-mastery-2-poor', text: '财力不足，开宗延期', wheelLabel: '开宗延期', weight: 100, conditions: [cond.spiritStonesBelow(5000)], effects: [fx.setFlag('fmMastery2Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-mastery-2-modest', text: '以 5000 灵石立小宗门', wheelLabel: '立小宗门', weight: 55, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addTitle('formation-sect-founder'), fx.addReputation(150), fx.addKarma(30), fx.addSpiritStones(800), fx.changeCultivationProgress(100), fx.setFlag('hasFormationSect', true), fx.setFlag('fmMastery2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-mastery-2-grand', text: '以 20000 灵石立大宗门', wheelLabel: '立大宗门', weight: 22, conditions: [cond.spiritStonesAtLeast(20000)], effects: [fx.spendSpiritStones(20000), fx.addTitle('formation-sect-patriarch'), fx.addReputation(300), fx.addKarma(60), fx.addLifespan(150), fx.addSpiritStones(3000), fx.changeCultivationProgress(250), fx.setFlag('hasFormationSect', true), fx.setFlag('fmMastery2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-mastery-2-fail', text: '开宗遇阻，宗门被毁', wheelLabel: '宗门被毁', weight: 18, effects: [fx.addReputation(-80), fx.setFlag('fmMastery2Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'fm-mastery-3',
    title: '万阵归一·道阵相融',
    description: '阵道之巅，万阵归一。你于静坐中悟得阵道本源，可与天地大阵相融，一念之间便可催动方圆千里灵气。然此境须以神识为引，凶险异常。',
    category: 'talent',
    realmRange: [7, 11],
    oneShot: true,
    triggerConditions: [cond.hasTitle('formation-sect-patriarch'), cond.lacksFlag('fmMastery3Done')],
    results: [
      makeResult({ id: 'fm-mastery-3-fuse', text: '与天地大阵相融', wheelLabel: '阵道相融', weight: 35, effects: [fx.addTitle('formation-daoist-lord'), fx.addDomain({ domain: { id: 'formation-domain', name: '万阵归一域' } }), fx.addLifespan(300), fx.changeCultivationProgress(400), fx.setFlag('fmMastery3Done', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'fm-mastery-3-enlighten', text: '体悟道阵真意，稳固境界', wheelLabel: '稳固境界', weight: 50, effects: [fx.addTitle('formation-daoist-sage'), fx.addLifespan(200), fx.changeCultivationProgress(250), fx.setFlag('fmMastery3Done', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'fm-mastery-3-fail', text: '神识被天地大阵吞噬', wheelLabel: '神识被吞', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-150), fx.setFlag('fmMastery3Done', true), fx.advanceHumanTime(10)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-mastery-3-dead', text: '道阵崩溃，魂飞魄散', wheelLabel: '魂飞魄散', weight: 15, effects: [fx.death('道阵相融时神识崩溃而亡'), fx.setFlag('fmMastery3Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 阵法师传承 ===
  makeEvent({
    id: 'fm-inherit-1',
    title: '阵法师收徒·入门传承',
    description: '一位隐居多年的阵道前辈观你有阵道之资，欲收你为关门弟子，传其毕生阵道。须以三拜九叩之礼入门。',
    category: 'formation',
    realmRange: [2, 7],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmInherit1Done'), cond.lacksTalent('formation-talent')],
    results: [
      makeResult({ id: 'fm-inherit-1-accept', text: '拜师入门，承阵道一脉', wheelLabel: '拜师入门', weight: 65, effects: [fx.addTalent({ talentId: 'formation-talent' }), fx.addTechnique('master-formation-manual'), fx.addTitle('formation-disciple'), fx.addSpiritStones(200), fx.changeCultivationProgress(60), fx.setFlag('hasFormationMaster', true), fx.setFlag('fmInherit1Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-inherit-1-decline', text: '婉拒好意，自立阵道', wheelLabel: '自立阵道', weight: 30, effects: [fx.addReputation(10), fx.changeCultivationProgress(15), fx.setFlag('fmInherit1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-inherit-1-test', text: '请求先试布一阵再定', wheelLabel: '先试一阵', weight: 25, effects: [fx.addTalent({ talentId: 'formation-talent' }), fx.addTechnique('basic-formation-manual'), fx.changeCultivationProgress(25), fx.setFlag('fmInherit1Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'fm-inherit-2',
    title: '阵道前辈·临终传道',
    description: '你的阵道恩师寿元将尽，临终前将毕生心得倾囊相授，并交予一卷毕生心血所著的阵经。须用心承接，莫负师恩。',
    category: 'formation',
    realmRange: [4, 9],
    oneShot: true,
    triggerConditions: [cond.hasFlag('hasFormationMaster'), cond.lacksFlag('fmInherit2Done')],
    results: [
      makeResult({ id: 'fm-inherit-2-inherit', text: '跪受阵经，承师遗志', wheelLabel: '承师遗志', weight: 70, effects: [fx.addTechnique('master-formation-manual'), fx.addTechnique('grandmaster-formation-secret'), fx.addTitle('formation-lineage-inheritor'), fx.addLifespan(80), fx.changeCultivationProgress(120), fx.addReputation(60), fx.setFlag('fmInherit2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-inherit-2-mourn', text: '悲痛过度，闭关平复', wheelLabel: '闭关平复', weight: 35, effects: [fx.addTechnique('master-formation-manual'), fx.addTitle('formation-lineage-inheritor'), fx.changeCultivationProgress(50), fx.setFlag('fmInherit2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-inherit-2-spread', text: '遵师遗愿，公开阵道', wheelLabel: '公开阵道', weight: 25, effects: [fx.addTechnique('master-formation-manual'), fx.addTitle('formation-lineage-inheritor'), fx.addReputation(150), fx.addKarma(40), fx.changeCultivationProgress(80), fx.setFlag('fmInherit2Done', true), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 阵法大会 ===
  makeEvent({
    id: 'fm-tournament-1',
    title: '阵法大会·百阵争锋',
    description: '百年一届的阵法大会初赛开始。各路阵修齐聚仙城，比试基础阵法的布设与破解。你亦报名参赛。',
    category: 'formation',
    realmRange: [2, 6],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmTournament1Done')],
    results: [
      makeResult({ id: 'fm-tournament-1-out', text: '紧张失手，初赛出局', wheelLabel: '初赛出局', weight: 50, effects: [fx.addReputation(-5), fx.setFlag('fmTournament1Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-tournament-1-pass', text: '稳定发挥，晋级复赛', wheelLabel: '晋级复赛', weight: 50, effects: [fx.addReputation(20), fx.addSpiritStones(300), fx.addTechnique('attack-defense-formation'), fx.changeCultivationProgress(25), fx.setFlag('fmTournament1Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-tournament-1-shine', text: '阵灵现世，惊艳四座', wheelLabel: '惊艳四座', weight: 20, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addReputation(50), fx.addTitle('young-formation-master'), fx.addSpiritStones(800), fx.addTechnique('four-symbols-formation'), fx.changeCultivationProgress(60), fx.setFlag('fmTournament1Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'fm-tournament-2',
    title: '仙阵大赏·仙人评阵',
    description: '化神以上境界的阵修方能参加的仙阵大赏，由数位化神老祖亲自品评。胜者可得名山洞府与古阵传承。',
    category: 'formation',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.hasTitle('formation-grandmaster'), cond.lacksFlag('fmTournament2Done')],
    results: [
      makeResult({ id: 'fm-tournament-2-lose', text: '仙阵难成，黯然退场', wheelLabel: '黯然退场', weight: 50, effects: [fx.addReputation(40), fx.changeCultivationProgress(50), fx.setFlag('fmTournament2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-tournament-2-mid', text: '布出半仙之阵，得老祖赞赏', wheelLabel: '老祖赞赏', weight: 35, effects: [fx.addTechnique('immortal-formation-fragment'), fx.addTitle('immortal-formation-candidate'), fx.addReputation(120), fx.addLifespan(100), fx.changeCultivationProgress(150), fx.setFlag('fmTournament2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-tournament-2-win', text: '仙阵成而现阵神之兆，夺魁', wheelLabel: '仙阵夺魁', weight: 12, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('immortal-formation-manual'), fx.addTitle('immortal-formation-master'), fx.addReputation(300), fx.addLifespan(500), fx.addSpiritStones(5000), fx.changeCultivationProgress(300), fx.setFlag('fmTournament2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-tournament-2-dead', text: '仙阵失控，阵灵反噬而亡', wheelLabel: '阵灵反噬身亡', weight: 18, effects: [fx.death('仙阵大赏阵灵反噬而亡'), fx.setFlag('fmTournament2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 古阵复苏 ===
  makeEvent({
    id: 'fm-ancient-1',
    title: '古阵复苏·尘封万年',
    description: '你在荒野中发现一座尘封万年的古阵遗迹，阵纹虽已斑驳，却仍隐隐运转。似有古修传承隐于阵中。',
    category: 'adventure',
    realmRange: [3, 8],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmAncient1Done')],
    results: [
      makeResult({ id: 'fm-ancient-1-study', text: '细研古阵，体悟阵理', wheelLabel: '体悟阵理', weight: 55, effects: [fx.addTechnique('ancient-formation-fragment'), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(80), fx.setFlag('fmAncient1Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-ancient-1-trigger', text: '尝试催动古阵', wheelLabel: '催动古阵', weight: 35, effects: [fx.setFlag('injured', true), fx.addSpiritStones(500), fx.addHerb('rare-herb'), fx.addTechnique('ancient-formation-fragment'), fx.changeCultivationProgress(40), fx.setFlag('fmAncient1Done', true), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-ancient-1-pay', text: '以 3000 灵石购阵材修复', wheelLabel: '购材修复', weight: 25, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.addTechnique('ancient-formation-manual'), fx.addArtifact({ artifact: { id: 'ancient-formation-relic', name: '古阵遗宝', grade: 'treasure', years: 5000, skills: ['古韵', '通灵', '威压'] } }), fx.addTitle('ancient-formation-inheritor'), fx.changeCultivationProgress(150), fx.setFlag('fmAncient1Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-ancient-1-fail', text: '触发古阵禁制，重伤退下', wheelLabel: '触发禁制', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-30), fx.setFlag('fmAncient1Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'fm-ancient-2',
    title: '远古杀阵·天地惊变',
    description: '一座远古杀阵在地脉深处苏醒，天地灵气为之变色。杀阵覆盖方圆百里，无数妖兽被困其中，哀嚎不绝。',
    category: 'formation',
    realmRange: [5, 10],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmAncient2Done')],
    results: [
      makeResult({ id: 'fm-ancient-2-study', text: '远观阵理，体悟杀阵之道', wheelLabel: '远观阵理', weight: 45, effects: [fx.addTechnique('ancient-killing-formation'), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(100), fx.setFlag('fmAncient2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-ancient-2-enter', text: '冒险入阵，搜寻阵眼', wheelLabel: '冒险入阵', weight: 30, conditions: [cond.hasTalent('formation-talent')], effects: [fx.setFlag('severelyInjured', true), fx.addArtifact({ artifact: { id: 'killing-formation-core', name: '杀阵阵核', grade: 'immortal', years: 10000, skills: ['杀意', '神威', '不灭'] } }), fx.addTechnique('ancient-killing-formation'), fx.addTitle('killing-formation-survivor'), fx.changeCultivationProgress(200), fx.setFlag('fmAncient2Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-ancient-2-seal', text: '联合群修，封印杀阵', wheelLabel: '封印杀阵', weight: 25, effects: [fx.addKarma(50), fx.addReputation(180), fx.addTitle('killing-formation-sealer'), fx.addSpiritStones(2000), fx.changeCultivationProgress(150), fx.setFlag('fmAncient2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-ancient-2-dead', text: '入阵被困，万剑穿心而亡', wheelLabel: '万剑穿心', weight: 20, effects: [fx.death('远古杀阵万剑穿心而亡'), fx.setFlag('fmAncient2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'fm-ancient-3',
    title: '仙阵残片·重布仙阵',
    description: '你偶得一枚仙阵残片，内含上古仙阵之影。欲重布仙阵须投入巨量灵材，并需以神识引导阵灵归位。',
    category: 'formation',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.hasTalent('formation-talent'), cond.lacksFlag('fmAncient3Done')],
    results: [
      makeResult({ id: 'fm-ancient-3-poor', text: '重布代价太大，暂且封存', wheelLabel: '暂且封存', weight: 100, conditions: [cond.spiritStonesBelow(8000)], effects: [fx.setFlag('fmAncient3Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-ancient-3-fail', text: '以 8000 灵石重布，阵灵不归', wheelLabel: '阵灵不归', weight: 40, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-50), fx.setFlag('fmAncient3Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-ancient-3-success', text: '以 8000 灵石重布，仙阵重现', wheelLabel: '仙阵重现', weight: 30, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.addTechnique('immortal-formation-manual'), fx.addArtifact({ artifact: { id: 'restored-immortal-array', name: '重布仙阵', grade: 'immortal', years: 15000, skills: ['仙气环绕', '神威', '不灭', '通灵', '阵灵归位'] } }), fx.addTitle('immortal-formation-restorer'), fx.addReputation(150), fx.changeCultivationProgress(200), fx.setFlag('fmAncient3Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-ancient-3-divine', text: '以 25000 灵石灌注，神阵现世', wheelLabel: '神阵现世', weight: 8, conditions: [cond.spiritStonesAtLeast(25000)], effects: [fx.spendSpiritStones(25000), fx.addTechnique('divine-formation-manual'), fx.addArtifact({ artifact: { id: 'restored-divine-array', name: '远古神阵', grade: 'divine', years: 50000, skills: ['神威', '不灭', '通灵', '识主', '神识共鸣', '阵灵'] } }), fx.addTitle('divine-formation-grandmaster'), fx.addReputation(300), fx.addLifespan(500), fx.changeCultivationProgress(400), fx.setFlag('fmAncient3Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-ancient-3-dead', text: '仙气暴走，肉身湮灭', wheelLabel: '肉身湮灭', weight: 15, effects: [fx.death('重布仙阵时仙气暴走而亡'), fx.setFlag('fmAncient3Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 杀阵考验 ===
  makeEvent({
    id: 'fm-kill-1',
    title: '杀阵考验·十死一生',
    description: '宗门阵法堂设有一座杀阵考验，破阵者可获阵法奖励与晋阶资历。然此阵杀机毕露，每年皆有弟子陨落其中。',
    category: 'formation',
    realmRange: [3, 7],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmKill1Done')],
    results: [
      makeResult({ id: 'fm-kill-1-skip', text: '自知不济，放弃考验', wheelLabel: '放弃考验', weight: 50, effects: [fx.setFlag('fmKill1Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'fm-kill-1-pass', text: '巧避杀机，破阵而出', wheelLabel: '破阵而出', weight: 45, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('killing-formation-manual'), fx.addSpiritStones(500), fx.addTitle('killing-formation-survivor'), fx.changeCultivationProgress(80), fx.setFlag('fmKill1Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-kill-1-hurt', text: '触杀机受伤，险险脱出', wheelLabel: '险险脱出', weight: 40, effects: [fx.setFlag('severelyInjured', true), fx.addTechnique('killing-formation-manual'), fx.changeCultivationProgress(20), fx.setFlag('fmKill1Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-kill-1-dead', text: '杀机临身，陨落阵中', wheelLabel: '陨落阵中', weight: 25, effects: [fx.death('杀阵考验中陨落'), fx.setFlag('fmKill1Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'fm-kill-2',
    title: '古杀阵·万剑穿心',
    description: '你误入一座上古剑杀大阵，阵中万剑齐鸣，剑气纵横，每一缕剑气都足以斩杀金丹修士。须速寻生门，否则必死无疑。',
    category: 'formation',
    realmRange: [5, 9],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmKill2Done')],
    results: [
      makeResult({ id: 'fm-kill-2-dodge', text: '细察剑理，巧避剑气', wheelLabel: '巧避剑气', weight: 35, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('sword-formation-manual'), fx.addArtifact({ artifact: { id: 'sword-array-core', name: '剑阵阵核', grade: 'immortal', years: 8000, skills: ['剑意', '神威', '通灵'] } }), fx.addTitle('sword-formation-survivor'), fx.changeCultivationProgress(180), fx.setFlag('fmKill2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-kill-2-rush', text: '强催法宝，硬冲生门', wheelLabel: '硬冲生门', weight: 40, effects: [fx.setFlag('severelyInjured', true), fx.addTechnique('sword-formation-fragment'), fx.changeCultivationProgress(50), fx.setFlag('fmKill2Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-kill-2-hurt', text: '剑气加身，重伤垂死', wheelLabel: '重伤垂死', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-80), fx.setFlag('fmKill2Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-kill-2-dead', text: '万剑穿心，魂飞魄散', wheelLabel: '万剑穿心', weight: 25, effects: [fx.death('古杀阵万剑穿心而亡'), fx.setFlag('fmKill2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'fm-kill-3',
    title: '仙杀阵·魂飞魄散',
    description: '一座仙杀阵在仙界遗迹中复苏，阵中蕴含仙人杀意，连化神老祖入阵亦难全身而退。然阵中似有仙阶宝物流转。',
    category: 'formation',
    realmRange: [7, 11],
    oneShot: true,
    triggerConditions: [cond.hasTalent('formation-talent'), cond.lacksFlag('fmKill3Done')],
    results: [
      makeResult({ id: 'fm-kill-3-study', text: '远观仙阵，体悟仙杀之道', wheelLabel: '体悟仙杀', weight: 45, effects: [fx.addTechnique('immortal-killing-formation'), fx.addTitle('immortal-formation-observer'), fx.changeCultivationProgress(150), fx.setFlag('fmKill3Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-kill-3-enter', text: '冒险入阵，夺仙阶宝物', wheelLabel: '夺仙宝', weight: 25, conditions: [cond.hasTitle('formation-grandmaster')], effects: [fx.setFlag('severelyInjured', true), fx.addArtifact({ artifact: { id: 'immortal-killing-core', name: '仙杀阵阵核', grade: 'divine', years: 30000, skills: ['仙杀', '神威', '不灭', '通灵', '阵灵'] } }), fx.addTechnique('immortal-killing-formation'), fx.addTitle('immortal-killing-survivor'), fx.addLifespan(200), fx.changeCultivationProgress(300), fx.setFlag('fmKill3Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-kill-3-hurt', text: '仙杀临身，神识重创', wheelLabel: '神识重创', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-150), fx.setFlag('fmKill3Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-kill-3-dead', text: '仙杀加身，魂飞魄散', wheelLabel: '魂飞魄散', weight: 25, effects: [fx.death('仙杀阵仙杀加身而亡'), fx.setFlag('fmKill3Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 迷阵迷踪 ===
  makeEvent({
    id: 'fm-maze-1',
    title: '迷阵迷踪·入阵难出',
    description: '你在山林中遇一座天然迷阵，阵中景象虚实难分，方向感全无。须静心推演阵理，方能寻得出口。',
    category: 'formation',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'fm-maze-1-calm', text: '静心推演，寻得出口', wheelLabel: '寻得出口', weight: 60, effects: [fx.addTechnique('maze-formation-manual'), fx.addSpiritStones(200), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-maze-1-force', text: '强催灵力，蛮力破阵', wheelLabel: '蛮力破阵', weight: 40, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-maze-1-lost', text: '迷失方向，困阵数日', wheelLabel: '困阵数日', weight: 30, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(-15), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-maze-1-treasure', text: '误入阵眼，得古修遗物', wheelLabel: '得古修遗物', weight: 18, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addSpiritStones(500), fx.addHerb('rare-herb'), fx.addTechnique('maze-formation-manual'), fx.changeCultivationProgress(60), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'fm-maze-2',
    title: '古迷阵·寻觅出口',
    description: '你被困于一座古修迷阵之中，阵中千回百转，似有阵灵戏弄。须以阵理破阵，或寻得阵眼方能脱困。',
    category: 'formation',
    realmRange: [3, 8],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmMaze2Done')],
    results: [
      makeResult({ id: 'fm-maze-2-study', text: '细推古阵，巧破阵眼', wheelLabel: '巧破阵眼', weight: 50, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('ancient-maze-formation'), fx.addArtifact({ artifact: { id: 'maze-array-relic', name: '古迷阵阵宝', grade: 'treasure', years: 3000, skills: ['迷踪', '通灵', '古韵'] } }), fx.addSpiritStones(800), fx.changeCultivationProgress(100), fx.setFlag('fmMaze2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-maze-2-force', text: '强催法宝，硬破阵壁', wheelLabel: '硬破阵壁', weight: 45, effects: [fx.setFlag('severelyInjured', true), fx.addSpiritStones(300), fx.changeCultivationProgress(30), fx.setFlag('fmMaze2Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-maze-2-trap', text: '误入死门，险些陨落', wheelLabel: '误入死门', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-60), fx.setFlag('fmMaze2Done', true), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-maze-2-dead', text: '困阵至死，灵气耗尽而亡', wheelLabel: '困阵而亡', weight: 18, effects: [fx.death('困于古迷阵灵气耗尽而亡'), fx.setFlag('fmMaze2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'fm-maze-3',
    title: '仙迷阵·时光倒错',
    description: '你误入一座仙迷阵，阵中时光错乱，一步百年，一步瞬息。你看见过去的自己，亦见未来之影，道心大受冲击。',
    category: 'formation',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmMaze3Done')],
    results: [
      makeResult({ id: 'fm-maze-3-enlighten', text: '观时光流转，悟道心真意', wheelLabel: '悟道心', weight: 35, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('immortal-maze-formation'), fx.addTitle('time-maze-enlightened'), fx.addLifespan(200), fx.changeCultivationProgress(250), fx.setFlag('fmMaze3Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-maze-3-escape', text: '强稳道心，寻隙脱出', wheelLabel: '寻隙脱出', weight: 50, effects: [fx.addTechnique('immortal-maze-fragment'), fx.setFlag('injured', true), fx.changeCultivationProgress(60), fx.setFlag('fmMaze3Done', true), fx.advanceHumanTime(5)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-maze-3-confuse', text: '道心失守，时光错乱', wheelLabel: '道心失守', weight: 30, effects: [fx.setFlag('qiDeviation', true), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-100), fx.setFlag('fmMaze3Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-maze-3-dead', text: '永困仙阵，肉身化为尘土', wheelLabel: '永困仙阵', weight: 20, effects: [fx.death('永困仙迷阵肉身化为尘土'), fx.setFlag('fmMaze3Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 幻阵幻象 ===
  makeEvent({
    id: 'fm-illusion-1',
    title: '幻阵幻象·真假难辨',
    description: '你误入一座低阶幻阵，阵中景象与现实无二，却能勾起心底最深的执念。须以道心破幻，方能脱困。',
    category: 'formation',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'fm-illusion-1-break', text: '道心稳固，一念破幻', wheelLabel: '一念破幻', weight: 55, effects: [fx.addTechnique('illusion-formation-manual'), fx.addSpiritStones(200), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-illusion-1-talent', text: '以阵破幻，反控阵眼', wheelLabel: '反控阵眼', weight: 30, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('illusion-formation-manual'), fx.addArtifact({ artifact: { id: 'illusion-array-core', name: '幻阵阵核', grade: 'spirit', years: 500, skills: ['幻象', '通灵'] } }), fx.addSpiritStones(500), fx.changeCultivationProgress(80), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'fm-illusion-1-trap', text: '陷入幻象，半日方出', wheelLabel: '陷入幻象', weight: 40, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-illusion-1-confuse', text: '幻象勾心，神识受损', wheelLabel: '神识受损', weight: 25, effects: [fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-30), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'fm-illusion-2',
    title: '心魔幻阵·道心拷问',
    description: '一座以心魔为引的幻阵将你困住，阵中幻化出你最深处的执念与恐惧。须以道心斩魔，方能脱困，否则心魔深陷，永无超脱。',
    category: 'formation',
    realmRange: [4, 9],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmIllusion2Done')],
    results: [
      makeResult({ id: 'fm-illusion-2-sever', text: '道心斩魔，破阵而出', wheelLabel: '道心斩魔', weight: 40, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('heart-demon-formation'), fx.addTitle('heart-demon-severer'), fx.addLifespan(100), fx.addSpiritStones(800), fx.changeCultivationProgress(150), fx.setFlag('fmIllusion2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'fm-illusion-2-endure', text: '强忍心魔，缓慢脱困', wheelLabel: '缓慢脱困', weight: 50, effects: [fx.setFlag('injured', true), fx.addTechnique('heart-demon-fragment'), fx.changeCultivationProgress(40), fx.setFlag('fmIllusion2Done', true), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-illusion-2-fall', text: '心魔深陷，险些入魔', wheelLabel: '险些入魔', weight: 30, effects: [fx.setFlag('qiDeviation', true), fx.setFlag('severelyInjured', true), fx.addKarma(-20), fx.changeCultivationProgress(-80), fx.setFlag('fmIllusion2Done', true), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-illusion-2-dead', text: '心魔吞神，化为阵中傀儡', wheelLabel: '化为傀儡', weight: 20, effects: [fx.death('心魔幻阵吞神化为傀儡'), fx.setFlag('fmIllusion2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'fm-illusion-3',
    title: '仙幻阵·真假仙界',
    description: '你误入一座仙幻大阵，阵中幻化出一整座仙界，仙乐飘飘，仙人接引。然真伪难辨，若误认幻为真，永困阵中。',
    category: 'formation',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('fmIllusion3Done')],
    results: [
      makeResult({ id: 'fm-illusion-3-pierce', text: '慧眼识幻，破阵而出', wheelLabel: '慧眼识幻', weight: 35, conditions: [cond.hasTalent('formation-talent')], effects: [fx.addTechnique('immortal-illusion-formation'), fx.addTitle('immortal-illusion-piercer'), fx.addLifespan(200), fx.addSpiritStones(2000), fx.changeCultivationProgress(250), fx.setFlag('fmIllusion3Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'fm-illusion-3-escape', text: '强稳神识，艰难脱困', wheelLabel: '艰难脱困', weight: 50, effects: [fx.setFlag('severelyInjured', true), fx.addTechnique('immortal-illusion-fragment'), fx.changeCultivationProgress(80), fx.setFlag('fmIllusion3Done', true), fx.advanceHumanTime(5)], riskLevel: 'normal' }),
      makeResult({ id: 'fm-illusion-3-trap', text: '误认幻为真，沉沦数载', wheelLabel: '沉沦数载', weight: 30, effects: [fx.setFlag('qiDeviation', true), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-120), fx.setFlag('fmIllusion3Done', true), fx.advanceHumanTime(6)], riskLevel: 'risky' }),
      makeResult({ id: 'fm-illusion-3-dead', text: '永困仙幻，魂归虚妄', wheelLabel: '魂归虚妄', weight: 22, effects: [fx.death('永困仙幻阵魂归虚妄'), fx.setFlag('fmIllusion3Done', true)], riskLevel: 'deadly' }),
    ],
  }),
];
