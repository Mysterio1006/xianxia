// src/events/alchemy-events.ts
// 炼丹炼器深度事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const ALCHEMY_EVENTS: GameEvent[] = [
  // === 丹方学习 / 初级炼丹 ===
  makeEvent({
    id: 'al-pill-refine-1',
    title: '初次炼丹·聚气散',
    description: '你在丹房前犹豫良久，终于决定首次开炉炼制最基础的聚气散。手边仅有一些低阶灵材，丹炉也是宗门共用之物。',
    category: 'alchemy',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'al-pill-refine-1-no-mat', text: '灵石不足，无材可炼', wheelLabel: '无材可炼', weight: 100, conditions: [cond.spiritStonesBelow(30)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-refine-1-cheap', text: '以 30 灵石购入粗料尝试', wheelLabel: '粗料试炼', weight: 90, conditions: [cond.spiritStonesAtLeast(30)], effects: [fx.spendSpiritStones(30), fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'risky', resultDescription: '炉温失控，丹炉炸裂，被烫伤' }),
      makeResult({ id: 'al-pill-refine-1-good', text: '以 100 灵石购入中品灵材', wheelLabel: '中品灵材', weight: 55, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addPill('qi-gathering-pill'), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-refine-1-perfect', text: '以 300 灵石购入上品灵材', wheelLabel: '上品灵材', weight: 25, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addPill('qi-gathering-pill'), fx.addPill('qi-gathering-pill'), fx.addPill('qi-gathering-pill'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-refine-1-stop', text: '谨慎起见，先观摩他人', wheelLabel: '观摩他人', weight: 30, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'al-pill-refine-2',
    title: '筑基丹炼制',
    description: '筑基期是修行第一关，筑基丹的需求极大。你欲亲炼一炉筑基丹，但灵材价格不菲，丹火也需精心调控。',
    category: 'alchemy',
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'al-pill-refine-2-poor', text: '灵石不足，无法开炉', wheelLabel: '无法开炉', weight: 100, conditions: [cond.spiritStonesBelow(200)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-refine-2-low', text: '以 200 灵石购入寻常灵材', wheelLabel: '寻常灵材', weight: 75, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.setFlag('injured', true), fx.advanceHumanTime(2)], riskLevel: 'risky', resultDescription: '炉压骤升，丹液喷溅，重伤手部' }),
      makeResult({ id: 'al-pill-refine-2-mid', text: '以 600 灵石购入上等灵材', wheelLabel: '上等灵材', weight: 45, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.addPill('foundation-pill'), fx.changeCultivationProgress(35), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-pill-refine-2-high', text: '以 1500 灵石购入极品灵材', wheelLabel: '极品灵材', weight: 18, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.addPill('heaven-foundation-pill'), fx.addPill('heaven-foundation-pill'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(70), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-pill-refine-2-boom', text: '强行催火，丹炉炸裂', wheelLabel: '丹炉炸裂', weight: 22, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'al-pill-refine-3',
    title: '金丹丹药炼制',
    description: '凝练金丹所需的金元丹，乃修士晋升的关键。其方涉及数十种珍稀灵药，火候稍有差池便是前功尽弃。',
    category: 'alchemy',
    realmRange: [4, 7],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('alPillRefine3Done')],
    results: [
      makeResult({ id: 'al-pill-refine-3-poor', text: '珍稀灵材难求，暂且搁置', wheelLabel: '暂且搁置', weight: 100, conditions: [cond.spiritStonesBelow(1500)], effects: [fx.setFlag('alPillRefine3Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-refine-3-low', text: '以 1500 灵石购入次等灵药', wheelLabel: '次等灵药', weight: 65, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.setFlag('severelyInjured', true), fx.setFlag('alPillRefine3Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky', resultDescription: '凝丹之际丹气反噬，七窍流血' }),
      makeResult({ id: 'al-pill-refine-3-mid', text: '以 4000 灵石购入上等灵药', wheelLabel: '上等灵药', weight: 35, conditions: [cond.spiritStonesAtLeast(4000)], effects: [fx.spendSpiritStones(4000), fx.addPill('golden-core-pill'), fx.changeCultivationProgress(80), fx.setFlag('alPillRefine3Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-pill-refine-3-top', text: '以 10000 灵石购入极品灵药', wheelLabel: '极品灵药', weight: 12, conditions: [cond.spiritStonesAtLeast(10000)], effects: [fx.spendSpiritStones(10000), fx.addPill('premium-golden-pill'), fx.addPill('premium-golden-pill'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.addTitle('golden-pill-master'), fx.changeCultivationProgress(160), fx.setFlag('alPillRefine3Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-pill-refine-3-boom', text: '凝丹失败，丹气炸炉重伤', wheelLabel: '凝丹炸炉', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('alchemyFailure', true), fx.setFlag('alPillRefine3Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 丹道大成突破 ===
  makeEvent({
    id: 'al-pill-mastery-1',
    title: '丹道大成·心药相通',
    description: '数十年研习丹道，你渐有所悟。一炉寻常丹药在你手中竟凝出丹纹，丹房异香扑鼻，似有丹神显化之兆。',
    category: 'talent',
    realmRange: [4, 10],
    oneShot: true,
    triggerConditions: [cond.hasTalent('alchemy-talent'), cond.lacksFlag('alPillMastery1Done')],
    results: [
      makeResult({ id: 'al-pill-mastery-1-enlighten', text: '闭关体悟丹道真意', wheelLabel: '体悟真意', weight: 60, effects: [fx.addTitle('alchemy-grandmaster'), fx.addTalent({ talentId: 'pill-resistance' }), fx.addLifespan(100), fx.changeCultivationProgress(120), fx.setFlag('alPillMastery1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-pill-mastery-1-share', text: '出关传授弟子丹道', wheelLabel: '传授弟子', weight: 40, effects: [fx.addTitle('alchemy-grandmaster'), fx.addReputation(80), fx.addKarma(20), fx.changeCultivationProgress(80), fx.setFlag('alPillMastery1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-pill-mastery-1-fail', text: '走火入魔，丹道反噬', wheelLabel: '丹道反噬', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-40), fx.setFlag('alPillMastery1Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  // === 丹炉保养 ===
  makeEvent({
    id: 'al-pill-furnace-care-1',
    title: '丹炉保养·炉火淬炼',
    description: '你的丹炉历经多次炼制，炉壁丹垢渐厚，火眼亦有堵塞。若不及时保养，下次开炉必生祸患。',
    category: 'alchemy',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'al-pill-furnace-care-1-skip', text: '不以为意，继续使用', wheelLabel: '继续使用', weight: 60, effects: [fx.setFlag('furnaceDirty', true), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'al-pill-furnace-care-1-self', text: '自行清理炉垢', wheelLabel: '自行清理', weight: 70, effects: [fx.clearFlag('furnaceDirty'), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-furnace-care-1-pay', text: '以 200 灵石请名匠保养', wheelLabel: '请名匠保养', weight: 50, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.clearFlag('furnaceDirty'), fx.setFlag('furnaceExcellent', true), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 灵药辨析 ===
  makeEvent({
    id: 'al-pill-identify-1',
    title: '灵药辨析·真假难分',
    description: '一游商登门兜售数株灵药，声称皆是珍稀之物。然你观其形色，似有真有假，须细细辨析。',
    category: 'alchemy',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'al-pill-identify-1-refuse', text: '不识真伪，谢绝购买', wheelLabel: '谢绝购买', weight: 80, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-identify-1-cheap', text: '以 80 灵石买下一株验看', wheelLabel: '买下验看', weight: 70, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-identify-1-real', text: '识破真品，以 300 灵石购下', wheelLabel: '识破真品', weight: 40, conditions: [cond.hasTalent('alchemy-talent'), cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-identify-1-fake', text: '以 500 灵石购下，事后方知是假', wheelLabel: '买到假药', weight: 35, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.setFlag('scammed', true), fx.addKarma(-2), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  // === 丹道争辩 ===
  makeEvent({
    id: 'al-pill-debate-1',
    title: '丹道争辩·炉前论道',
    description: '丹会上，你与一名同辈丹师就火候先后、药性配伍之理激烈争辩，围观者众。两人各执一词，互不相让。',
    category: 'alchemy',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'al-pill-debate-1-win', text: '据理力争，力压对方', wheelLabel: '力压对方', weight: 45, effects: [fx.addReputation(30), fx.changeCultivationProgress(25), fx.addTalent({ talentId: 'alchemy-talent' }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-debate-1-lose', text: '词穷理屈，颜面尽失', wheelLabel: '颜面尽失', weight: 30, effects: [fx.addReputation(-15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-debate-1-draw', text: '不分胜负，互有启发', wheelLabel: '互有启发', weight: 50, effects: [fx.addReputation(10), fx.changeCultivationProgress(30), fx.addTechnique('pill-debate-insight'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-debate-1-anger', text: '争辩生怒，对方扬言报复', wheelLabel: '扬言报复', weight: 18, effects: [fx.setFlag('hated-by-alchemist', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 丹毒事件 ===
  makeEvent({
    id: 'al-pill-poison-1',
    title: '丹毒侵体·服丹生变',
    description: '一枚来路不明的丹药在你体内激起丹毒，灵气运行紊乱，肌肤泛起青黑之色。若不及时化解，必伤根基。',
    category: 'alchemy',
    realmRange: [2, 9],
    results: [
      makeResult({ id: 'al-pill-poison-1-cure', text: '以 300 灵石请人解毒', wheelLabel: '请人解毒', weight: 70, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.clearRecentPill(), fx.restoreHealth({ clearPoison: true }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-poison-1-self', text: '强行运功逼毒', wheelLabel: '强行逼毒', weight: 50, effects: [fx.restoreHealth({ clearPoison: true }), fx.setFlag('injured', true), fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
      makeResult({ id: 'al-pill-poison-1-suffer', text: '无灵石解毒，任毒蚀体', wheelLabel: '任毒蚀体', weight: 40, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('pillPoisoned', true), fx.changeCultivationProgress(-40), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 假丹事件 ===
  makeEvent({
    id: 'al-pill-fake-1',
    title: '假丹事件·丹市惊变',
    description: '丹市内一名灰袍修士兜售所谓极品筑基丹，价格仅为市价三成。围观者众多，皆半信半疑。',
    category: 'alchemy',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'al-pill-fake-1-ignore', text: '识破骗局，转身离去', wheelLabel: '识破离去', weight: 70, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-fake-1-expose', text: '当众揭穿，引来喝彩', wheelLabel: '当众揭穿', weight: 35, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addReputation(40), fx.addSpiritStones(50), fx.setFlag('hated-by-fake-seller', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-fake-1-buy', text: '贪便宜购入，事后方知是假', wheelLabel: '贪便宜购入', weight: 55, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.setFlag('scammed', true), fx.addKarma(-3), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-fake-1-eat', text: '购下后直接服用，立时中毒', wheelLabel: '服下中毒', weight: 25, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.setFlag('severelyInjured', true), fx.setFlag('pillPoisoned', true), fx.changeCultivationProgress(-25), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  // === 走火入魔丹 ===
  makeEvent({
    id: 'al-pill-deviation-1',
    title: '走火入魔·邪丹诱惑',
    description: '一名魔修赠你一枚黑色丹药，称服之可破境界瓶颈，但代价是神识震荡。丹香诱人，令你心旌摇曳。',
    category: 'demonic',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'al-pill-deviation-1-refuse', text: '毁丹拒魔，坚守道心', wheelLabel: '坚守道心', weight: 60, effects: [fx.addKarma(15), fx.addReputation(20), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-pill-deviation-1-eat', text: '服下邪丹，强行突破', wheelLabel: '服丹突破', weight: 35, effects: [fx.changeRealm(1), fx.setFlag('qiDeviation', true), fx.addKarma(-25), fx.setFlag('demonicTaint', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'al-pill-deviation-1-half', text: '半枚入口，先试后定', wheelLabel: '半枚试服', weight: 30, effects: [fx.changeCultivationProgress(40), fx.setFlag('injured', true), fx.addKarma(-10), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'al-pill-deviation-1-mad', text: '服下后心神失控，走火入魔', wheelLabel: '走火入魔', weight: 18, effects: [fx.setFlag('qiDeviation', true), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-60), fx.addKarma(-30), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 丹炉爆炸致命 ===
  makeEvent({
    id: 'al-furnace-explosion-1',
    title: '炉毁人亡·低阶炸炉',
    description: '一炉关键丹药炼至最后关头，丹炉突生异响。炉缝渗出诡异红光，温度失控。你必须当机立断。',
    category: 'alchemy',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'al-furnace-explosion-1-flee', text: '弃炉而逃，保全性命', wheelLabel: '弃炉而逃', weight: 70, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(-10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-furnace-explosion-1-seal', text: '强行封炉，化险为夷', wheelLabel: '强行封炉', weight: 35, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addPill('foundation-pill'), fx.changeCultivationProgress(30), fx.addTitle('furnace-master'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-furnace-explosion-1-hurt', text: '抢救不及，重伤住院', wheelLabel: '抢救重伤', weight: 40, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-30), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'al-furnace-explosion-1-dead', text: '炸炉惨烈，魂飞魄散', wheelLabel: '炸炉身亡', weight: 15, effects: [fx.death('丹炉爆炸身亡')], riskLevel: 'deadly' }),
    ],
  }),

  // === 仙丹炸炉致命 ===
  makeEvent({
    id: 'al-furnace-explosion-2',
    title: '仙丹炸炉·天火焚身',
    description: '炼制传说中的仙丹时，天地灵气疯狂涌入丹炉。最后一刻，丹炉无法承受仙气冲击，金光暴涨，似要爆裂。',
    category: 'alchemy',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.hasTalent('alchemy-talent'), cond.lacksFlag('alFurnaceExplosion2Done')],
    results: [
      makeResult({ id: 'al-furnace-explosion-2-seal', text: '以命相搏，强压炉火', wheelLabel: '强压炉火', weight: 30, effects: [fx.addPill('immortal-pill'), fx.addTitle('immortal-alchemist'), fx.addLifespan(300), fx.changeCultivationProgress(200), fx.setFlag('alFurnaceExplosion2Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-furnace-explosion-2-flee', text: '弃炉远遁，保命要紧', wheelLabel: '弃炉远遁', weight: 50, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-80), fx.setFlag('alFurnaceExplosion2Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'al-furnace-explosion-2-hurt', text: '炉毁人伤，灵根受创', wheelLabel: '灵根受创', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('spiritRootDamaged', true), fx.changeCultivationProgress(-120), fx.setFlag('alFurnaceExplosion2Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'al-furnace-explosion-2-dead', text: '仙气暴走，肉身湮灭', wheelLabel: '肉身湮灭', weight: 25, effects: [fx.death('仙丹炸炉，仙气暴走而亡'), fx.setFlag('alFurnaceExplosion2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 初次炼器 ===
  makeEvent({
    id: 'al-craft-1',
    title: '初次炼器·飞剑试炼',
    description: '你欲亲炼一柄飞剑防身。炉火初起，灵材入炉，第一次尝试炼器，成败在此一举。',
    category: 'artifact',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'al-craft-1-poor', text: '灵石不足，无材可炼', wheelLabel: '无材可炼', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-1-cheap', text: '以 100 灵石购入凡铁', wheelLabel: '凡铁炼器', weight: 80, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addArtifact({ artifact: { id: 'crude-flying-sword', name: '粗糙飞剑', grade: 'mortal', years: 50, skills: ['微弱灵光'] } }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-craft-1-good', text: '以 400 灵石购入灵材', wheelLabel: '灵材炼器', weight: 45, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.addArtifact({ artifact: { id: 'spirit-flying-sword', name: '灵品飞剑', grade: 'spirit', years: 200, skills: ['灵力护体', '破甲'] } }), fx.addTalent({ talentId: 'artifact-affinity' }), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-craft-1-fail', text: '炉温失控，灵材尽毁', wheelLabel: '灵材尽毁', weight: 35, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  // === 灵器升阶 ===
  makeEvent({
    id: 'al-craft-2',
    title: '法器升阶·灵器入宝',
    description: '你欲将一柄用惯的灵品飞剑升阶为宝器。须投入大量精铁与灵石，并在炉中精炼七七四十九日。',
    category: 'artifact',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'al-craft-2-poor', text: '升阶材料太贵，暂且搁置', wheelLabel: '暂且搁置', weight: 100, conditions: [cond.spiritStonesBelow(800)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-2-mid', text: '以 800 灵石购入中等精铁', wheelLabel: '中等精铁', weight: 60, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.refineArtifact('weapon', true), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-craft-2-top', text: '以 2500 灵石购入极品精铁', wheelLabel: '极品精铁', weight: 25, conditions: [cond.spiritStonesAtLeast(2500)], effects: [fx.spendSpiritStones(2500), fx.refineArtifact('weapon', true), fx.refineArtifact('weapon', true), fx.addTalent({ talentId: 'artifact-affinity' }), fx.addTitle('refinement-master'), fx.changeCultivationProgress(60), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-craft-2-fail', text: '升阶失败，飞剑碎裂', wheelLabel: '飞剑碎裂', weight: 30, effects: [fx.setFlag('artifactShattered', true), fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  // === 灵宝炼制 ===
  makeEvent({
    id: 'al-craft-3',
    title: '灵宝炼制·通灵之器',
    description: '传说中能识主通灵的灵宝，须以天材地宝为主料，配以神识淬炼。你有心一试，但代价不菲。',
    category: 'artifact',
    realmRange: [5, 10],
    oneShot: true,
    triggerConditions: [cond.hasTalent('artifact-affinity'), cond.lacksFlag('alCraft3Done')],
    results: [
      makeResult({ id: 'al-craft-3-poor', text: '天材难求，暂缓此念', wheelLabel: '暂缓此念', weight: 100, conditions: [cond.spiritStonesBelow(5000)], effects: [fx.setFlag('alCraft3Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-3-mid', text: '以 5000 灵石购入通灵之材', wheelLabel: '通灵之材', weight: 40, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addArtifact({ artifact: { id: 'spiritual-treasure-sword', name: '通灵宝剑', grade: 'treasure', years: 3000, skills: ['通灵', '识主', '威压'] } }), fx.changeCultivationProgress(100), fx.setFlag('alCraft3Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-craft-3-top', text: '以 15000 灵石购入仙料', wheelLabel: '仙料炼宝', weight: 12, conditions: [cond.spiritStonesAtLeast(15000)], effects: [fx.spendSpiritStones(15000), fx.addArtifact({ artifact: { id: 'immortal-weapon', name: '仙品法器', grade: 'immortal', years: 8000, skills: ['仙气环绕', '神威', '不灭', '通灵'] } }), fx.addTitle('artifact-grandmaster'), fx.addLifespan(200), fx.changeCultivationProgress(200), fx.setFlag('alCraft3Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-craft-3-fail', text: '神识不济，灵宝反噬', wheelLabel: '灵宝反噬', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('artifactShattered', true), fx.changeCultivationProgress(-60), fx.setFlag('alCraft3Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 炼器失败 ===
  makeEvent({
    id: 'al-craft-fail-1',
    title: '炼器失败·灵气冲突',
    description: '炼器中途，两种属性相克的灵材在炉中激撞，灵光乱窜，眼看就要失控。',
    category: 'artifact',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'al-craft-fail-1-stabilize', text: '强行调和，化险为夷', wheelLabel: '强行调和', weight: 40, conditions: [cond.hasTalent('artifact-affinity')], effects: [fx.addArtifact({ artifact: { id: 'accidental-art', name: '意外之器', grade: 'spirit', years: 300, skills: ['意外属性'] } }), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-fail-1-abort', text: '果断中止，保住炉子', wheelLabel: '果断中止', weight: 60, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-fail-1-boom', text: '反应不及，炉毁人伤', wheelLabel: '炉毁人伤', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('artifactShattered', true), fx.changeCultivationProgress(-25), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'al-craft-fail-1-dead', text: '灵气暴走，肉身被毁', wheelLabel: '肉身被毁', weight: 12, effects: [fx.death('炼器失败灵气暴走而亡')], riskLevel: 'deadly' }),
    ],
  }),

  // === 炼器大成 ===
  makeEvent({
    id: 'al-craft-mastery-1',
    title: '炼器大成·器灵初生',
    description: '一柄精心锻造的法器出炉之际，竟生异象。器光自鸣，似有器灵初成，整座炼器坊为之震颤。',
    category: 'talent',
    realmRange: [5, 11],
    oneShot: true,
    triggerConditions: [cond.hasTalent('artifact-affinity'), cond.lacksFlag('alCraftMastery1Done')],
    results: [
      makeResult({ id: 'al-craft-mastery-1-master', text: '器灵认主，威能大增', wheelLabel: '器灵认主', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'soul-weapon', name: '有灵之器', grade: 'treasure', years: 5000, skills: ['器灵', '识主', '威压', '神识共鸣'] } }), fx.addTitle('artifact-grandmaster'), fx.addTalent({ talentId: 'artifact-affinity' }), fx.addLifespan(150), fx.changeCultivationProgress(150), fx.setFlag('alCraftMastery1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-craft-mastery-1-share', text: '出关传艺，造福门下', wheelLabel: '出关传艺', weight: 35, effects: [fx.addTitle('artifact-grandmaster'), fx.addReputation(70), fx.addKarma(15), fx.addTechnique('craft-grandmaster-manual'), fx.changeCultivationProgress(100), fx.setFlag('alCraftMastery1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-craft-mastery-1-backfire', text: '器灵不驯，反噬主人', wheelLabel: '器灵反噬', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('artifactShattered', true), fx.changeCultivationProgress(-50), fx.setFlag('alCraftMastery1Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  // === 法器毁损 ===
  makeEvent({
    id: 'al-craft-destroy-1',
    title: '法器毁损·战斗碎裂',
    description: '一场恶斗中，你最趁手的法器承受了过载的灵力，表面裂纹渐显，灵光黯淡。再不补救恐将碎裂。',
    category: 'artifact',
    realmRange: [3, 10],
    results: [
      makeResult({ id: 'al-craft-destroy-1-pay', text: '以 500 灵石请匠师修补', wheelLabel: '请匠师修补', weight: 70, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.refineArtifact('weapon', true), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-destroy-1-self', text: '自行以神识修复', wheelLabel: '自行修复', weight: 50, effects: [fx.refineArtifact('weapon', true), fx.setFlag('injured', true), fx.changeCultivationProgress(-5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-craft-destroy-1-shatter', text: '修复不及，法器碎裂', wheelLabel: '法器碎裂', weight: 30, effects: [fx.setFlag('artifactShattered', true), fx.changeCultivationProgress(-20), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'al-craft-destroy-1-upgrade', text: '以 2000 灵石重新熔炼升阶', wheelLabel: '熔炼升阶', weight: 18, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.refineArtifact('weapon', true), fx.refineArtifact('weapon', true), fx.addTalent({ talentId: 'artifact-affinity' }), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 炼器材料辨析 ===
  makeEvent({
    id: 'al-craft-identify-1',
    title: '炼器材料辨析·奇石现世',
    description: '一名矿商带来数块奇异矿石，声称是从深山灵脉中挖出，但其中真伪难辨。你须凭眼力挑出真材。',
    category: 'artifact',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'al-craft-identify-1-pass', text: '不识真伪，谢绝购买', wheelLabel: '谢绝购买', weight: 80, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-identify-1-cheap', text: '以 150 灵石买下一块验看', wheelLabel: '买下验看', weight: 70, conditions: [cond.spiritStonesAtLeast(150)], effects: [fx.spendSpiritStones(150), fx.addHerb('rare-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-identify-1-real', text: '识破真品，以 600 灵石购下', wheelLabel: '识破真品', weight: 35, conditions: [cond.hasTalent('artifact-affinity'), cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.addArtifact({ artifact: { id: 'rare-ore-spirit', name: '稀有灵矿', grade: 'spirit', years: 500, skills: ['材质精纯'] } }), fx.addTalent({ talentId: 'artifact-affinity' }), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-craft-identify-1-fake', text: '以 1000 灵石购下，事后方知是废石', wheelLabel: '废石被骗', weight: 30, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.setFlag('scammed', true), fx.addKarma(-2), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 丹道大会初赛 ===
  makeEvent({
    id: 'al-tournament-1',
    title: '丹道大会·初试身手',
    description: '百年一届的丹道大会初赛开始。各路丹师齐聚仙城，比试基础丹药的炼制。你亦报名参赛。',
    category: 'alchemy',
    realmRange: [2, 6],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('alTournament1Done')],
    results: [
      makeResult({ id: 'al-tournament-1-out', text: '紧张失手，初赛出局', wheelLabel: '初赛出局', weight: 50, effects: [fx.addReputation(-5), fx.setFlag('alTournament1Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-tournament-1-pass', text: '稳定发挥，晋级复赛', wheelLabel: '晋级复赛', weight: 50, effects: [fx.addReputation(20), fx.addPill('foundation-pill'), fx.changeCultivationProgress(25), fx.setFlag('alTournament1Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-tournament-1-shine', text: '丹纹现世，惊艳四座', wheelLabel: '惊艳四座', weight: 20, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addReputation(50), fx.addTitle('young-pill-master'), fx.addPill('heaven-foundation-pill'), fx.changeCultivationProgress(60), fx.setFlag('alTournament1Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 丹道大会决赛 ===
  makeEvent({
    id: 'al-tournament-2',
    title: '丹道大会·决赛争锋',
    description: '丹道大会决赛，仅余十名丹师同台较量。题目是炼制一枚失传已久的化神丹，限时三日。',
    category: 'alchemy',
    realmRange: [4, 9],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('alTournament2Done'), cond.hasTitle('young-pill-master')],
    results: [
      makeResult({ id: 'al-tournament-2-lose', text: '功亏一篑，未能夺魁', wheelLabel: '未能夺魁', weight: 50, effects: [fx.addReputation(30), fx.changeCultivationProgress(40), fx.setFlag('alTournament2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-tournament-2-win', text: '一炉成丹，夺得魁首', wheelLabel: '夺得魁首', weight: 30, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addReputation(150), fx.addTitle('pill-king'), fx.addPill('deity-transform-pill'), fx.addLifespan(50), fx.changeCultivationProgress(120), fx.setFlag('alTournament2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-tournament-2-boom', text: '决赛炸炉，颜面扫地', wheelLabel: '决赛炸炉', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.addReputation(-30), fx.changeCultivationProgress(-20), fx.setFlag('alTournament2Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 器道大会 ===
  makeEvent({
    id: 'al-tournament-3',
    title: '器道大会·百匠争锋',
    description: '器道大会每六十年一届，聚集天下炼器宗师。题目是限材炼器，每人只发同等矿石，须炼出最强法器。',
    category: 'artifact',
    realmRange: [4, 9],
    oneShot: true,
    triggerConditions: [cond.hasTalent('artifact-affinity'), cond.lacksFlag('alTournament3Done')],
    results: [
      makeResult({ id: 'al-tournament-3-fail', text: '熔炼失误，矿料尽毁', wheelLabel: '矿料尽毁', weight: 45, effects: [fx.setFlag('injured', true), fx.addReputation(-10), fx.setFlag('alTournament3Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-tournament-3-mid', text: '炼出灵器，名列前茅', wheelLabel: '名列前茅', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'tournament-spirit-art', name: '大会灵器', grade: 'spirit', years: 400, skills: ['匠心独运'] } }), fx.addReputation(60), fx.changeCultivationProgress(50), fx.setFlag('alTournament3Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-tournament-3-win', text: '通灵之器现世，夺魁首', wheelLabel: '夺器魁首', weight: 18, effects: [fx.addArtifact({ artifact: { id: 'tournament-treasure-art', name: '大会魁首宝器', grade: 'treasure', years: 3000, skills: ['器灵', '识主', '威压', '匠心'] } }), fx.addTitle('artifact-king'), fx.addReputation(150), fx.addLifespan(80), fx.changeCultivationProgress(150), fx.setFlag('alTournament3Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 仙丹大赏 ===
  makeEvent({
    id: 'al-tournament-4',
    title: '仙丹大赏·众仙品评',
    description: '化神以上境界的丹师方能参加的仙丹大赏，由数位化神老祖亲自品评。胜者可得名山洞府一座。',
    category: 'alchemy',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.hasTitle('pill-king'), cond.lacksFlag('alTournament4Done')],
    results: [
      makeResult({ id: 'al-tournament-4-lose', text: '仙丹难成，黯然退场', wheelLabel: '黯然退场', weight: 50, effects: [fx.addReputation(40), fx.changeCultivationProgress(50), fx.setFlag('alTournament4Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-tournament-4-mid', text: '炼出半仙之丹，得老祖赞赏', wheelLabel: '老祖赞赏', weight: 35, effects: [fx.addPill('deity-transform-pill'), fx.addTitle('immortal-pill-candidate'), fx.addReputation(120), fx.addLifespan(100), fx.changeCultivationProgress(150), fx.setFlag('alTournament4Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-tournament-4-win', text: '仙丹成而现丹神之兆，夺魁', wheelLabel: '仙丹夺魁', weight: 12, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addPill('immortal-pill'), fx.addTitle('immortal-alchemist'), fx.addReputation(300), fx.addLifespan(500), fx.addSpiritStones(5000), fx.changeCultivationProgress(300), fx.setFlag('alTournament4Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-tournament-4-dead', text: '仙丹炸炉，仙气暴走而亡', wheelLabel: '仙丹炸炉身亡', weight: 18, effects: [fx.death('仙丹大赏炸炉而亡'), fx.setFlag('alTournament4Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 古丹方研究 ===
  makeEvent({
    id: 'al-ancient-recipe-1',
    title: '古丹方研究·残简复原',
    description: '你从一处古修洞府中得到一卷残破丹方，记载着已失传的「九转还魂丹」炼法。然残简字迹模糊，须细细推敲。',
    category: 'alchemy',
    realmRange: [4, 10],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('alAncientRecipe1Done')],
    results: [
      makeResult({ id: 'al-ancient-recipe-1-skip', text: '残简难解，暂且收起', wheelLabel: '暂且收起', weight: 60, effects: [fx.setFlag('alAncientRecipe1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-ancient-recipe-1-study', text: '闭关数月推敲古方', wheelLabel: '推敲古方', weight: 50, effects: [fx.addTechnique('ancient-pill-recipe'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(60), fx.setFlag('alAncientRecipe1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-ancient-recipe-1-pay', text: '以 3000 灵石请教高人解惑', wheelLabel: '请教高人', weight: 30, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.addTechnique('ancient-pill-recipe'), fx.addPill('ancient-pill'), fx.addTitle('ancient-recipe-inheritor'), fx.changeCultivationProgress(120), fx.setFlag('alAncientRecipe1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-ancient-recipe-1-mad', text: '钻研过深，神识受损', wheelLabel: '神识受损', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('qiDeviation', true), fx.changeCultivationProgress(-40), fx.setFlag('alAncientRecipe1Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 远古丹方复原 ===
  makeEvent({
    id: 'al-ancient-recipe-2',
    title: '远古丹方复原·试炼古丹',
    description: '数年研究终有突破，你按古方试炼一炉远古丹药。然古法与现代丹理有异，须小心验证。',
    category: 'alchemy',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.hasTechniqueCount(3), cond.lacksFlag('alAncientRecipe2Done')],
    results: [
      makeResult({ id: 'al-ancient-recipe-2-fail', text: '古法难复，丹炉崩裂', wheelLabel: '丹炉崩裂', weight: 45, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-30), fx.setFlag('alAncientRecipe2Done', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'al-ancient-recipe-2-success', text: '古丹重现，丹香漫天', wheelLabel: '古丹重现', weight: 35, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addPill('ancient-pill'), fx.addPill('ancient-pill'), fx.addTitle('ancient-pill-restorer'), fx.addReputation(100), fx.changeCultivationProgress(150), fx.setFlag('alAncientRecipe2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-ancient-recipe-2-great', text: '古丹成而现神迹，名震天下', wheelLabel: '名震天下', weight: 12, conditions: [cond.spiritStonesAtLeast(5000), cond.hasTalent('alchemy-talent')], effects: [fx.spendSpiritStones(5000), fx.addPill('legendary-pill'), fx.addTitle('ancient-pill-grandmaster'), fx.addReputation(200), fx.addLifespan(200), fx.changeCultivationProgress(250), fx.setFlag('alAncientRecipe2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-ancient-recipe-2-dead', text: '远古丹气反噬，肉身湮灭', wheelLabel: '丹气反噬而亡', weight: 18, effects: [fx.death('复原古丹时丹气反噬而亡'), fx.setFlag('alAncientRecipe2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 古法器复原 ===
  makeEvent({
    id: 'al-ancient-restore-1',
    title: '古法器复原·仙器重铸',
    description: '你得到一枚仙器残片，欲以古法重铸。须投入巨量精铁与灵石，并需以神识引导器灵归位。',
    category: 'artifact',
    realmRange: [6, 11],
    oneShot: true,
    triggerConditions: [cond.hasTalent('artifact-affinity'), cond.lacksFlag('alAncientRestore1Done')],
    results: [
      makeResult({ id: 'al-ancient-restore-1-poor', text: '重铸代价太大，暂且封存', wheelLabel: '暂且封存', weight: 100, conditions: [cond.spiritStonesBelow(8000)], effects: [fx.setFlag('alAncientRestore1Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-ancient-restore-1-fail', text: '以 8000 灵石重铸，器灵不归', wheelLabel: '器灵不归', weight: 40, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.setFlag('artifactShattered', true), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-50), fx.setFlag('alAncientRestore1Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'al-ancient-restore-1-success', text: '以 8000 灵石重铸，仙器重现', wheelLabel: '仙器重现', weight: 30, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.addArtifact({ artifact: { id: 'restored-immortal-art', name: '重铸仙器', grade: 'immortal', years: 15000, skills: ['仙气环绕', '神威', '不灭', '通灵', '器灵归位'] } }), fx.addTitle('ancient-art-restorer'), fx.addReputation(150), fx.changeCultivationProgress(200), fx.setFlag('alAncientRestore1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-ancient-restore-1-divine', text: '以 25000 灵石灌注，神物现世', wheelLabel: '神物现世', weight: 8, conditions: [cond.spiritStonesAtLeast(25000)], effects: [fx.spendSpiritStones(25000), fx.addArtifact({ artifact: { id: 'restored-divine-art', name: '远古神物', grade: 'divine', years: 50000, skills: ['神威', '不灭', '通灵', '识主', '神识共鸣', '器灵'] } }), fx.addTitle('ancient-art-grandmaster'), fx.addReputation(300), fx.addLifespan(500), fx.changeCultivationProgress(400), fx.setFlag('alAncientRestore1Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'al-ancient-restore-1-dead', text: '仙气暴走，肉身湮灭', wheelLabel: '肉身湮灭', weight: 15, effects: [fx.death('复原仙器时仙气暴走而亡'), fx.setFlag('alAncientRestore1Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 丹道天赋觉醒 ===
  makeEvent({
    id: 'al-talent-1',
    title: '丹道天赋觉醒·识药如神',
    description: '一次炼丹中，你忽然对炉中药性产生了异于常人的感应，仿佛能看见每株灵药的灵气流向。',
    category: 'talent',
    realmRange: [1, 6],
    oneShot: true,
    triggerConditions: [cond.lacksTalent('alchemy-talent'), cond.lacksFlag('alTalent1Done')],
    results: [
      makeResult({ id: 'al-talent-1-awaken', text: '深度冥想，稳固天赋', wheelLabel: '稳固天赋', weight: 70, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.addTitle('innate-pill-talent'), fx.changeCultivationProgress(40), fx.setFlag('alTalent1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-talent-1-show', text: '当众展示，惊动丹师前辈', wheelLabel: '惊动前辈', weight: 35, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.addReputation(60), fx.addSpiritStones(300), fx.setFlag('alTalent1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-talent-1-fade', text: '天赋如电光，转瞬即逝', wheelLabel: '天赋消逝', weight: 25, effects: [fx.setFlag('alTalent1Done', true), fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 炼器天赋觉醒 ===
  makeEvent({
    id: 'al-talent-2',
    title: '炼器天赋觉醒·器心相通',
    description: '一次锤炼法器时，你忽然感到手中的铁锤与心跳同频，每一锤落下都恰到好处，仿佛天生为炼器而生。',
    category: 'talent',
    realmRange: [2, 7],
    oneShot: true,
    triggerConditions: [cond.lacksTalent('artifact-affinity'), cond.lacksFlag('alTalent2Done')],
    results: [
      makeResult({ id: 'al-talent-2-awaken', text: '顺势而为，开炉试炼', wheelLabel: '开炉试炼', weight: 65, effects: [fx.addTalent({ talentId: 'artifact-affinity' }), fx.addTitle('innate-craft-talent'), fx.addArtifact({ artifact: { id: 'talent-awakened-art', name: '天赋之器', grade: 'spirit', years: 300, skills: ['匠心', '通灵'] } }), fx.changeCultivationProgress(40), fx.setFlag('alTalent2Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-talent-2-seek', text: '寻访器道前辈印证', wheelLabel: '寻访前辈', weight: 35, effects: [fx.addTalent({ talentId: 'artifact-affinity' }), fx.addReputation(40), fx.addSpiritStones(200), fx.setFlag('alTalent2Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-talent-2-fade', text: '灵光一现后归于平庸', wheelLabel: '归于平庸', weight: 25, effects: [fx.setFlag('alTalent2Done', true), fx.changeCultivationProgress(8), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 灵药亲和觉醒 ===
  makeEvent({
    id: 'al-talent-3',
    title: '灵药亲和·草木有灵',
    description: '在灵药园中静坐时，你忽然能听到灵药的「呼吸」。它们似乎在向你倾诉生长的渴求，这是何等机缘。',
    category: 'talent',
    realmRange: [1, 7],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('alTalent3Done')],
    results: [
      makeResult({ id: 'al-talent-3-attune', text: '与灵药共鸣，培育良种', wheelLabel: '培育良种', weight: 60, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.addTitle('herb-whisperer'), fx.changeCultivationProgress(35), fx.setFlag('alTalent3Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-talent-3-pick', text: '采撷园中成熟灵药', wheelLabel: '采撷灵药', weight: 50, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.changeCultivationProgress(20), fx.setFlag('alTalent3Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-talent-3-miss', text: '机缘浅薄，未能稳固', wheelLabel: '机缘浅薄', weight: 30, effects: [fx.setFlag('alTalent3Done', true), fx.changeCultivationProgress(8), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 灵药种植入门 ===
  makeEvent({
    id: 'al-herb-1',
    title: '灵药种植·开辟药园',
    description: '你寻得一处灵气充裕之地，欲开辟自家药园。须投入灵石布置灵脉引水，方能保证灵药生长。',
    category: 'alchemy',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'al-herb-1-poor', text: '灵石不足，无法开辟', wheelLabel: '无法开辟', weight: 100, conditions: [cond.spiritStonesBelow(200)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-herb-1-small', text: '以 200 灵石开辟小药园', wheelLabel: '小药园', weight: 80, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.setFlag('hasHerbGarden', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-herb-1-large', text: '以 800 灵石开辟大药园', wheelLabel: '大药园', weight: 40, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.setFlag('hasHerbGarden', true), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-herb-1-fail', text: '选址不当，灵气枯竭', wheelLabel: '灵气枯竭', weight: 25, effects: [fx.setFlag('herbGardenFailed', true), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  // === 灵药成熟 ===
  makeEvent({
    id: 'al-herb-2',
    title: '灵药成熟·丰收时节',
    description: '数年悉心照料，药园中灵药终至成熟之时。满园药香扑鼻，灵气凝而不散，正是采撷良机。',
    category: 'alchemy',
    realmRange: [2, 8],
    triggerConditions: [cond.hasFlag('hasHerbGarden')],
    results: [
      makeResult({ id: 'al-herb-2-harvest', text: '悉数采撷，入库备用', wheelLabel: '悉数采撷', weight: 70, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-herb-2-sell', text: '出售部分灵药换灵石', wheelLabel: '出售灵药', weight: 50, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addSpiritStones(500), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-herb-2-millennium', text: '竟有千年灵药成熟', wheelLabel: '千年灵药', weight: 18, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addHerb('millennium-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addTitle('herb-master'), fx.changeCultivationProgress(50), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-herb-2-pest', text: '采撷时发现药虫啃食', wheelLabel: '药虫啃食', weight: 25, effects: [fx.setFlag('herbGardenFailed', true), fx.clearFlag('hasHerbGarden'), fx.changeCultivationProgress(-10), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  // === 灵药被毁 ===
  makeEvent({
    id: 'al-herb-3',
    title: '灵药被毁·夜袭药园',
    description: '深夜药园异动，你赶至时只见数株珍稀灵药已被连根拔起，地上残留妖兽脚印与邪修气息。',
    category: 'alchemy',
    realmRange: [2, 8],
    triggerConditions: [cond.hasFlag('hasHerbGarden')],
    results: [
      makeResult({ id: 'al-herb-3-chase', text: '循迹追凶，讨回灵药', wheelLabel: '追凶讨药', weight: 40, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addKarma(10), fx.addReputation(20), fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'al-herb-3-accept', text: '认栽止损，重新种植', wheelLabel: '认栽止损', weight: 60, effects: [fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-herb-3-revenge', text: '布下陷阱，伏击来犯', wheelLabel: '布陷阱伏击', weight: 30, conditions: [cond.hasTalent('alchemy-talent')], effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addSpiritStones(300), fx.addKarma(-5), fx.setFlag('hated-by-thief', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-herb-3-destroyed', text: '妖兽践踏，药园尽毁', wheelLabel: '药园尽毁', weight: 25, effects: [fx.clearFlag('hasHerbGarden'), fx.setFlag('herbGardenFailed', true), fx.changeCultivationProgress(-25), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  // === 师承丹道 ===
  makeEvent({
    id: 'al-master-1',
    title: '师承丹道·丹师收徒',
    description: '一位隐居多年的丹道前辈观你有丹道之资，欲收你为关门弟子，传其毕生丹道。须以三拜九叩之礼入门。',
    category: 'alchemy',
    realmRange: [2, 7],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('alMaster1Done'), cond.lacksTalent('alchemy-talent')],
    results: [
      makeResult({ id: 'al-master-1-accept', text: '拜师入门，承丹道一脉', wheelLabel: '拜师入门', weight: 65, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.addTechnique('master-pill-manual'), fx.addTitle('pill-disciple'), fx.addPill('foundation-pill'), fx.changeCultivationProgress(60), fx.setFlag('hasAlchemyMaster', true), fx.setFlag('alMaster1Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-master-1-decline', text: '婉拒好意，自立丹道', wheelLabel: '自立丹道', weight: 30, effects: [fx.addReputation(10), fx.changeCultivationProgress(15), fx.setFlag('alMaster1Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'al-master-1-test', text: '请求先试炼一炉再定', wheelLabel: '先试一炉', weight: 25, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.addPill('qi-gathering-pill'), fx.changeCultivationProgress(25), fx.setFlag('alMaster1Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 丹道宗师指点 ===
  makeEvent({
    id: 'al-master-2',
    title: '丹道宗师·临终传道',
    description: '你的丹道恩师寿元将尽，临终前将毕生心得倾囊相授，并交予一卷毕生心血所著的丹经。',
    category: 'alchemy',
    realmRange: [4, 9],
    oneShot: true,
    triggerConditions: [cond.hasFlag('hasAlchemyMaster'), cond.lacksFlag('alMaster2Done')],
    results: [
      makeResult({ id: 'al-master-2-inherit', text: '跪受丹经，承师遗志', wheelLabel: '承师遗志', weight: 70, effects: [fx.addTechnique('master-pill-manual'), fx.addTechnique('grandmaster-pill-secret'), fx.addTitle('pill-lineage-inheritor'), fx.addLifespan(80), fx.changeCultivationProgress(120), fx.addReputation(60), fx.setFlag('alMaster2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-master-2-mourn', text: '悲痛过度，闭关平复', wheelLabel: '闭关平复', weight: 35, effects: [fx.addTechnique('master-pill-manual'), fx.addTitle('pill-lineage-inheritor'), fx.changeCultivationProgress(50), fx.setFlag('alMaster2Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-master-2-spread', text: '遵师遗愿，公开丹道', wheelLabel: '公开丹道', weight: 25, effects: [fx.addTechnique('master-pill-manual'), fx.addTitle('pill-lineage-inheritor'), fx.addReputation(150), fx.addKarma(40), fx.changeCultivationProgress(80), fx.setFlag('alMaster2Done', true), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 炼器大师传艺 ===
  makeEvent({
    id: 'al-master-3',
    title: '炼器大师·器宗传艺',
    description: '器道宗师见你器道天赋异禀，破例收你为记名弟子，传其独门炼器秘法。须先过其三道考核。',
    category: 'artifact',
    realmRange: [3, 8],
    oneShot: true,
    triggerConditions: [cond.hasTalent('artifact-affinity'), cond.lacksFlag('alMaster3Done')],
    results: [
      makeResult({ id: 'al-master-3-pass', text: '三关全过，得传真艺', wheelLabel: '得传真艺', weight: 55, effects: [fx.addTechnique('master-craft-manual'), fx.addTitle('craft-disciple'), fx.addArtifact({ artifact: { id: 'master-taught-art', name: '师传之器', grade: 'treasure', years: 1000, skills: ['匠心', '通灵', '威压'] } }), fx.changeCultivationProgress(100), fx.setFlag('hasCraftMaster', true), fx.setFlag('alMaster3Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-master-3-half', text: '过两关，记名入门', wheelLabel: '记名入门', weight: 40, effects: [fx.addTechnique('master-craft-manual'), fx.addTitle('craft-disciple'), fx.changeCultivationProgress(50), fx.setFlag('hasCraftMaster', true), fx.setFlag('alMaster3Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'al-master-3-fail', text: '考核未过，被逐出门', wheelLabel: '被逐出门', weight: 25, effects: [fx.addReputation(-10), fx.setFlag('alMaster3Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),
];
