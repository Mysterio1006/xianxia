// src/events/karma-events.ts
// 因果劫难事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const KARMA_EVENTS: GameEvent[] = [
  // === 心魔考验 / 道心证道 ===
  makeEvent({
    id: 'ke-heart-demon-greed-1',
    title: '心魔试炼·贪婪',
    description: '闭关之中，一道魔影自识海深处浮起，幻作满室灵石宝光，诱你尽取天下之财。',
    category: 'karma',
    realmRange: [2, 9],
    results: [
      makeResult({ id: 'ke-heart-demon-greed-1-resist', text: '心如止水，识破幻象，道心愈发坚定', wheelLabel: '识破幻象', weight: 70, effects: [fx.changeCultivationProgress(30), fx.addLifespan(20), fx.addKarma(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-greed-1-waver', text: '一时贪念起，灵石入怀后才惊觉为幻', wheelLabel: '一时贪念', weight: 30, effects: [fx.addKarma(-8), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'ke-heart-demon-greed-1-fall', text: '沉迷幻境，欲取灵石而走火入魔', wheelLabel: '走火入魔', weight: 15, effects: [fx.addKarma(-30), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-heart-demon-killing-1',
    title: '心魔试炼·杀念',
    description: '静修之时，杀意如潮，往昔所杀之人的面容一一浮于眼前，怂恿你屠尽苍生以证道。',
    category: 'karma',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'ke-heart-demon-killing-1-compassion', text: '忆起初衷，以慈悲化解杀意，杀念尽散', wheelLabel: '慈悲化解', weight: 60, effects: [fx.changeCultivationProgress(35), fx.addKarma(15), fx.clearFlag('heartDemonStirring'), fx.addLifespan(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-killing-1-suppress', text: '强压杀意，勉力守住元神清明', wheelLabel: '强压杀意', weight: 30, effects: [fx.changeCultivationProgress(15), fx.addKarma(-3), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-killing-1-fall', text: '杀念吞噬元神，沦为杀戮之魔', wheelLabel: '沦为杀魔', weight: 12, effects: [fx.addKarma(-50), fx.setFaction({ faction: 'demonic' }), fx.addTrait('killer-intent'), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-heart-demon-pride-1',
    title: '心魔试炼·傲慢',
    description: '修行有成，自觉凌驾众生之上，魔影低语：『弱者皆为蝼蚁，何不踩之？』',
    category: 'karma',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'ke-heart-demon-pride-1-humble', text: '记起凡人出身，自省谦逊，道心通明', wheelLabel: '自省谦逊', weight: 65, effects: [fx.changeCultivationProgress(30), fx.addKarma(10), fx.addLifespan(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-pride-1-disdain', text: '对低阶修士嗤之以鼻，渐生隔阂', wheelLabel: '嗤之以鼻', weight: 28, effects: [fx.addReputation(-10), fx.addKarma(-5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-pride-1-tyrant', text: '自封为王，欺压同门，门派离心', wheelLabel: '自封为王', weight: 12, effects: [fx.addKarma(-25), fx.addReputation(-30), fx.setFlag('sect-punishment', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-heart-demon-lust-1',
    title: '心魔试炼·色欲',
    description: '梦中遇一绝色仙子，依偎含情，眉目流转间尽是旖旎风光，问你：『何不顺天应人，共度良宵？』',
    category: 'karma',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'ke-heart-demon-lust-1-refuse', text: '守心如玉，断然拒绝，幻象破碎', wheelLabel: '断然拒绝', weight: 60, effects: [fx.changeCultivationProgress(35), fx.addKarma(12), fx.addLifespan(30), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-lust-1-tempted', text: '险些沦陷，硬生生守住元阳，但已伤神', wheelLabel: '险些沦陷', weight: 30, effects: [fx.changeCultivationProgress(8), fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'ke-heart-demon-lust-1-fall', text: '一夕贪欢，元阳尽失，修为倒退', wheelLabel: '元阳尽失', weight: 12, effects: [fx.addKarma(-25), fx.changeCultivationProgress(-50), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-heart-demon-fear-1',
    title: '心魔试炼·恐惧',
    description: '黑雾中传来阵阵天劫雷鸣，魔影示你陨落之景：渡劫失败、魂飞魄散。问你可愿就此放弃修行？',
    category: 'karma',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'ke-heart-demon-fear-1-firm', text: '虽惧不退，道心坚如磐石，雷音自散', wheelLabel: '道心坚如磐石', weight: 65, effects: [fx.changeCultivationProgress(30), fx.addKarma(8), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-fear-1-retreat', text: '心生退意，闭关延后，修为暂滞', wheelLabel: '心生退意', weight: 28, effects: [fx.changeCultivationProgress(-5), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-heart-demon-fear-1-collapse', text: '恐惧击溃道心，自封经脉，沦为废人', wheelLabel: '沦为废人', weight: 10, effects: [fx.addKarma(-15), fx.changeCultivationProgress(-100), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-heart-demon-illusion-1',
    title: '心魔试炼·往昔执念',
    description: '识海深处，往昔未能挽回之人的身影重又浮现，向你伸手相邀，共赴黄泉。',
    category: 'karma',
    realmRange: [4, 10],
    results: [
      makeResult({ id: 'ke-heart-demon-illusion-1-let-go', text: '含泪告别，放下执念，心境圆满', wheelLabel: '放下执念', weight: 55, effects: [fx.changeCultivationProgress(50), fx.addKarma(20), fx.addLifespan(40), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-illusion-1-linger', text: '执念难消，悲恸伤神', wheelLabel: '执念难消', weight: 30, effects: [fx.changeCultivationProgress(5), fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-heart-demon-illusion-1-trap', text: '迷失于幻境，肉身渐衰，神识濒溃', wheelLabel: '迷失幻境', weight: 12, effects: [fx.addKarma(-10), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-heart-demon-mortal-1',
    title: '道心问礼·救人 vs 修炼',
    description: '闭关突破在即，忽闻山下村庄妖兽为祸，老弱哭号。继续闭关则境界可成，下山相救则前功尽弃。',
    category: 'karma',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'ke-heart-demon-mortal-1-save', text: '弃突破下山相救，斩妖除魔，村人感恩戴德', wheelLabel: '下山相救', weight: 55, effects: [fx.addKarma(40), fx.addReputation(30), fx.addLifespan(30), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-heart-demon-mortal-1-continue', text: '忍痛闭关，突破成功后赶去，村已成废墟', wheelLabel: '忍痛闭关', weight: 30, effects: [fx.changeCultivationProgress(80), fx.addKarma(-30), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-heart-demon-mortal-1-indifferent', text: '凡人死活与我何干，专心突破', wheelLabel: '凡人死活无关', weight: 15, effects: [fx.changeCultivationProgress(90), fx.addKarma(-60), fx.addReputation(-20), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'ke-heart-demon-true-self-1',
    title: '道心问礼·真我证道',
    description: '虚空之中传来苍老声音：『道为何物？我是何人？』此问关乎你今后道路，须郑重作答。',
    category: 'karma',
    realmRange: [5, 11],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('keTrueSelfAnswered')],
    results: [
      makeResult({ id: 'ke-heart-demon-true-self-1-self', text: '答曰：道在自我，不假外求。化神凝己意', wheelLabel: '道在自我', weight: 40, effects: [fx.addKarma(10), fx.changeCultivationProgress(60), fx.addLifespan(50), fx.setFlag('keTrueSelfAnswered', 'self'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-heart-demon-true-self-1-heaven', text: '答曰：道法自然，顺应天道。心如止水', wheelLabel: '道法自然', weight: 35, effects: [fx.addKarma(15), fx.changeCultivationProgress(70), fx.addLifespan(50), fx.setFlag('keTrueSelfAnswered', 'heaven'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-heart-demon-true-self-1-mortal', text: '答曰：道在人间，护佑苍生。立下宏愿', wheelLabel: '道在人间', weight: 30, effects: [fx.addKarma(60), fx.addReputation(50), fx.changeCultivationProgress(50), fx.addLifespan(60), fx.setFlag('keTrueSelfAnswered', 'mortal'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-heart-demon-true-self-1-might', text: '答曰：道在强权，唯我独尊。霸气外露', wheelLabel: '唯我独尊', weight: 25, effects: [fx.addKarma(-30), fx.changeCultivationProgress(80), fx.setFlag('keTrueSelfAnswered', 'might'), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  // === 业力反噬 / 天谴 ===
  makeEvent({
    id: 'ke-backlash-mortal-1',
    title: '业力反噬·凡人怨气',
    description: '夜半惊醒，胸口剧痛。原来往昔所伤凡人家族，世代诅咒，怨气凝聚成实质黑雾缠身。',
    category: 'karma',
    realmRange: [3, 9],
    triggerConditions: [cond.hasTrait('evil-act')],
    results: [
      makeResult({ id: 'ke-backlash-mortal-1-atone', text: '诚心悔过，亲赴凡间建祠超度亡魂', wheelLabel: '建祠超度', weight: 50, effects: [fx.addKarma(30), fx.spendSpiritStones(200), fx.clearFlag('heartDemonStirring'), fx.addLifespan(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-backlash-mortal-1-endure', text: '强运真元压制怨气，伤及根基', wheelLabel: '强压怨气', weight: 30, effects: [fx.changeCultivationProgress(-30), fx.setFlag('injured', true), fx.addKarma(-5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-backlash-mortal-1-ignore', text: '不以为意，怨气入体，化为孽毒', wheelLabel: '不以为意', weight: 18, effects: [fx.addKarma(-40), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-backlash-killing-1',
    title: '业力反噬·杀孽缠身',
    description: '往昔所杀修士血债累累，今其残魂结成血煞追来索命，赤目獠牙，怨气滔天。',
    category: 'karma',
    realmRange: [4, 10],
    triggerConditions: [cond.hasTrait('killer-intent')],
    results: [
      makeResult({ id: 'ke-backlash-killing-1-purify', text: '运佛门心法，超度血煞，杀孽稍减', wheelLabel: '超度血煞', weight: 45, effects: [fx.addKarma(35), fx.changeCultivationProgress(40), fx.spendSpiritStones(300), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-backlash-killing-1-fight', text: '与血煞激战七昼夜，险胜但元气大伤', wheelLabel: '激战血煞', weight: 30, effects: [fx.changeCultivationProgress(20), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-backlash-killing-1-devoured', text: '血煞入体，吞噬元神，沦为傀儡', wheelLabel: '血煞吞噬', weight: 12, effects: [fx.addKarma(-50), fx.changeCultivationProgress(-100), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-backlash-heaven-1',
    title: '天谴降身·雷劫反噬',
    description: '九霄云外，紫雷滚滚。天谴之眼开启，因你前世今生造下大孽，引天罚降临。',
    category: 'karma',
    realmRange: [5, 10],
    triggerConditions: [cond.hasTrait('evil-act')],
    results: [
      makeResult({ id: 'ke-backlash-heaven-1-merit', text: '散尽家财布施苍生，功德化劫，雷云暂退', wheelLabel: '功德化劫', weight: 40, effects: [fx.addKarma(50), fx.spendSpiritStones(2000), fx.addReputation(40), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-backlash-heaven-1-brave', text: '硬抗天雷，肉身焦黑，侥幸不死', wheelLabel: '硬抗天雷', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-40), fx.addKarma(-10), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-backlash-heaven-1-ash', text: '天雷轰顶，肉身化为齑粉', wheelLabel: '化为齑粉', weight: 15, effects: [fx.death('天谴雷劫，肉身化为齑粉')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-backlash-cursed-treasure-1',
    title: '业力反噬·邪宝反噬',
    description: '昔日所夺邪器深夜发作，怨灵四出，缠绕你周身吸取精血。',
    category: 'karma',
    realmRange: [4, 9],
    triggerConditions: [cond.hasTrait('evil-act')],
    results: [
      makeResult({ id: 'ke-backlash-cursed-treasure-1-seal', text: '请高僧道士共同镇压，邪器入静', wheelLabel: '镇压邪器', weight: 45, effects: [fx.addKarma(20), fx.spendSpiritStones(500), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-backlash-cursed-treasure-1-destroy', text: '毅然毁去邪器，自断一臂，灵气溃散', wheelLabel: '毁器断臂', weight: 30, effects: [fx.addKarma(40), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-30), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-backlash-cursed-treasure-1-devoured', text: '邪器吞噬神识，沦为傀儡魔头', wheelLabel: '邪器噬魂', weight: 12, effects: [fx.addKarma(-50), fx.setFaction({ faction: 'demonic' }), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-backlash-betrayal-1',
    title: '业力反噬·旧债清算',
    description: '昔日所害同门之师承现身，三老围山，要你为当年血债偿命。',
    category: 'karma',
    realmRange: [4, 9],
    triggerConditions: [cond.hasTrait('evil-act')],
    results: [
      makeResult({ id: 'ke-backlash-betrayal-1-apologize', text: '跪地请罪，献上重宝以求宽恕', wheelLabel: '跪地请罪', weight: 40, effects: [fx.addKarma(30), fx.spendSpiritStones(1500), fx.addReputation(-20), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-backlash-betrayal-1-fight', text: '力战三老，惨胜一筹，重伤遁走', wheelLabel: '力战三老', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.addKarma(-15), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-backlash-betrayal-1-slain', text: '三老合击，元神俱灭', wheelLabel: '元神俱灭', weight: 15, effects: [fx.death('旧债清算，被三老合击陨落')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-backlash-mortal-revenge-1',
    title: '业力反噬·凡人后裔复仇',
    description: '一介凡人持祖传破灵符寻来，自称其先祖被你所害，纵穷尽十世亦要复仇。',
    category: 'karma',
    realmRange: [3, 8],
    triggerConditions: [cond.hasTrait('evil-act')],
    results: [
      makeResult({ id: 'ke-backlash-mortal-revenge-1-mercy', text: '感其诚意，自废一手相偿，化解仇怨', wheelLabel: '自废一手', weight: 40, effects: [fx.addKarma(45), fx.setFlag('injured', true), fx.addReputation(20), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-backlash-mortal-revenge-1-ignore', text: '一笑置之，将其打晕送回', wheelLabel: '一笑置之', weight: 35, effects: [fx.addKarma(-15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-backlash-mortal-revenge-1-kill', text: '挥手将其抹杀，再添一桩血债', wheelLabel: '抹杀凡人', weight: 15, effects: [fx.addKarma(-60), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 善报福报 / 功德加身 ===
  makeEvent({
    id: 'ke-merit-save-1',
    title: '善报·救人得福',
    description: '路遇山贼劫掠商旅，老幼哭号。出手中可救数十性命。',
    category: 'karma',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'ke-merit-save-1-rescue', text: '奋身相救，斩退山贼，商旅感恩', wheelLabel: '奋身相救', weight: 60, effects: [fx.addKarma(30), fx.addReputation(20), fx.addSpiritStones(200), fx.addLifespan(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-merit-save-1-pass', text: '袖手旁观，疾行而过', wheelLabel: '袖手旁观', weight: 25, effects: [fx.addKarma(-15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-merit-save-1-join', text: '加入山贼，分一杯羹', wheelLabel: '加入劫掠', weight: 10, effects: [fx.addKarma(-50), fx.addSpiritStones(500), fx.setFaction({ faction: 'wild' }), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'ke-merit-alms-1',
    title: '善报·布施苍生',
    description: '荒年大旱，赤地千里，饿殍遍野。你手中灵石若散作凡间粮银，可活万人。',
    category: 'karma',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-merit-alms-1-generous', text: '散尽千金，开仓放粮，活人无数', wheelLabel: '散尽千金', weight: 50, effects: [fx.addKarma(60), fx.spendSpiritStones(1000), fx.addReputation(50), fx.addLifespan(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-merit-alms-1-modest', text: '捐助些许，聊表心意', wheelLabel: '捐助些许', weight: 35, effects: [fx.addKarma(15), fx.spendSpiritStones(200), fx.addReputation(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-merit-alms-1-ignore', text: '凡人死活与我何干，扬长而去', wheelLabel: '扬长而去', weight: 18, effects: [fx.addKarma(-30), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'ke-merit-salvation-1',
    title: '善报·超度亡魂',
    description: '古战场残魂百万，徘徊不散，化为戾气害人。若诵经七七四十九日，可超度亡魂。',
    category: 'karma',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'ke-merit-salvation-1-purify', text: '诚心超度，万魂得渡，天降功德金光', wheelLabel: '诚心超度', weight: 50, effects: [fx.addKarma(80), fx.addReputation(40), fx.addLifespan(60), fx.changeCultivationProgress(50), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-merit-salvation-1-partial', text: '超度半数，余者仍困于苦海', wheelLabel: '超度半数', weight: 30, effects: [fx.addKarma(30), fx.addLifespan(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-merit-salvation-1-devour', text: '以魔功吞噬亡魂，修为大涨但孽深重', wheelLabel: '吞噬亡魂', weight: 12, effects: [fx.addKarma(-100), fx.changeCultivationProgress(100), fx.setFlag('heartDemonStirring', true), fx.setFaction({ faction: 'demonic' }), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-merit-blessing-1',
    title: '福星高照·善有善报',
    description: '梦中金甲神人现身：『尔积德行善，福星照临，特赐福缘。』',
    category: 'karma',
    realmRange: [3, 9],
    triggerConditions: [cond.lacksFlag('keBlessingReceived')],
    oneShot: true,
    results: [
      makeResult({ id: 'ke-merit-blessing-1-merit', text: '神人授功德金轮，修为一日千里', wheelLabel: '功德金轮', weight: 60, effects: [fx.addKarma(30), fx.changeCultivationProgress(80), fx.addLifespan(80), fx.addReputation(30), fx.setFlag('keBlessingReceived', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-merit-blessing-1-treasure', text: '神人赐一柄斩邪仙剑，斩魔无数', wheelLabel: '斩邪仙剑', weight: 35, effects: [fx.addArtifact({ artifact: { id: 'ke-blessing-sword', name: '斩邪仙剑', grade: 'treasure', years: 3000, skills: ['斩邪'] } }), fx.addKarma(15), fx.addReputation(20), fx.setFlag('keBlessingReceived', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-merit-blessing-1-immortal-fate', text: '神人指点仙缘，授以上古传承', wheelLabel: '仙缘传承', weight: 15, effects: [fx.addKarma(20), fx.addTechnique('ancient-immortal-scripture'), fx.addLifespan(100), fx.setFlag('keBlessingReceived', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'ke-merit-elderly-1',
    title: '善报·敬老怜贫',
    description: '路遇垂暮老妪倒卧雪中，气息奄奄。同行修士劝你莫管闲事。',
    category: 'karma',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'ke-merit-elderly-1-help', text: '扶起老妪，喂以丹药，亲送归家', wheelLabel: '扶老归家', weight: 60, effects: [fx.addKarma(25), fx.spendSpiritStones(50), fx.addLifespan(20), fx.addReputation(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-merit-elderly-1-reveal', text: '老妪原为云游大能化身，传你秘法', wheelLabel: '大能传法', weight: 25, effects: [fx.addKarma(40), fx.addTechnique('cloud-wander-scripture'), fx.addLifespan(40), fx.changeCultivationProgress(40), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-merit-elderly-1-pass', text: '摇头而去，老妪冻毙雪中', wheelLabel: '摇头而去', weight: 20, effects: [fx.addKarma(-20), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'ke-merit-merit-1',
    title: '功德加身·化解劫难',
    description: '方圆千里妖氛滔天，妖王欲屠城。你若出手，可救一城百姓；若退，则城化为血海。',
    category: 'karma',
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'ke-merit-merit-1-slay', text: '力战妖王七日七夜，终将其斩杀，城得保全', wheelLabel: '力战妖王', weight: 50, effects: [fx.addKarma(80), fx.addReputation(80), fx.addLifespan(80), fx.changeCultivationProgress(60), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-merit-merit-1-draw', text: '与妖王两败俱伤，百姓趁机撤离', wheelLabel: '两败俱伤', weight: 30, effects: [fx.addKarma(40), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-merit-merit-1-flee', text: '自知不敌，独自逃遁，城化血海', wheelLabel: '独自逃遁', weight: 15, effects: [fx.addKarma(-100), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  // === 旧仇来袭 ===
  makeEvent({
    id: 'ke-revenge-family-1',
    title: '旧仇来袭·灭门仇敌',
    description: '修为大成之后，昔日灭你满门之仇敌忽现身来，狂笑而至：『孑遗小辈，今日送你团聚！』',
    category: 'combat',
    realmRange: [4, 9],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('keFamilyRevengeResolved')],
    results: [
      makeResult({ id: 'ke-revenge-family-1-slay', text: '十招之内斩之，雪恨祭祖，心结终解', wheelLabel: '雪恨祭祖', weight: 50, effects: [fx.addKarma(20), fx.addReputation(50), fx.changeCultivationProgress(60), fx.addLifespan(30), fx.setFlag('keFamilyRevengeResolved', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-revenge-family-1-mercy', text: '击败后废其修为，留其性命示警天下', wheelLabel: '废修留命', weight: 30, effects: [fx.addKarma(40), fx.addReputation(30), fx.setFlag('keFamilyRevengeResolved', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-revenge-family-1-defeat', text: '不敌仇敌，重伤逃遁，心魔暗生', wheelLabel: '不敌逃遁', weight: 18, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.addKarma(-10), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-revenge-family-1-death', text: '不敌强敌，含恨而亡', wheelLabel: '含恨而亡', weight: 8, effects: [fx.death('灭门仇敌太强，含恨陨落')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-revenge-treasure-1',
    title: '旧仇来袭·夺宝仇人',
    description: '当年夺你至宝、伤你师友之人寻来，狂笑道：『某家今日再来取你性命！』',
    category: 'combat',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-revenge-treasure-1-win', text: '激战三日，终将仇敌斩于剑下，夺回至宝', wheelLabel: '夺回至宝', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'ke-revenge-reclaimed-treasure', name: '夺回至宝', grade: 'treasure', years: 2000, skills: ['复仇之念'] } }), fx.addKarma(15), fx.addReputation(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-revenge-treasure-1-trade', text: '仇敌献宝求和，你取回宝物饶其性命', wheelLabel: '献宝求和', weight: 25, effects: [fx.addArtifact({ artifact: { id: 'ke-revenge-reclaimed-treasure', name: '夺回至宝', grade: 'treasure', years: 2000, skills: ['复仇之念'] } }), fx.addKarma(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-revenge-treasure-1-lose', text: '不敌仇敌，反被其所擒，沦为囚徒', wheelLabel: '沦为囚徒', weight: 12, effects: [fx.setFlag('severelyInjured', true), fx.addKarma(-15), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-revenge-sect-1',
    title: '旧仇来袭·同门旧怨',
    description: '昔日与你争锋的同门修士找上门来，言当年败于你手不甘，今日再约高台决一生死。',
    category: 'combat',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-revenge-sect-1-fair', text: '公平对决，险胜一招，敬而别之', wheelLabel: '公平对决', weight: 55, effects: [fx.addReputation(20), fx.changeCultivationProgress(40), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-revenge-sect-1-mercy', text: '点到为止，认输让招，结为道友', wheelLabel: '让招结友', weight: 30, effects: [fx.addKarma(20), fx.addReputation(25), fx.addLifespan(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-revenge-sect-1-kill', text: '一剑封喉，断其元神，再添血债', wheelLabel: '一剑封喉', weight: 15, effects: [fx.addKarma(-40), fx.addReputation(-15), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-revenge-demonic-1',
    title: '旧仇来袭·魔修复仇',
    description: '当年被你剿灭之魔门余孽，今已练成血煞大法，率众寻仇，血云蔽日。',
    category: 'combat',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'ke-revenge-demonic-1-slay', text: '以正道神通斩魔首，余孽四散', wheelLabel: '斩魔首', weight: 45, effects: [fx.addKarma(35), fx.addReputation(50), fx.changeCultivationProgress(50), fx.addLifespan(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-revenge-demonic-1-standoff', text: '血战三日，魔修退去，双方俱伤', wheelLabel: '血战三日', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.addReputation(20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-revenge-demonic-1-fall', text: '魔修众多，寡不敌众，肉身陨落', wheelLabel: '寡不敌众', weight: 12, effects: [fx.death('被魔修围攻，肉身陨落')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-revenge-jianghu-1',
    title: '旧仇来袭·江湖仇杀',
    description: '江湖中传出风声，有人悬赏万金取你项上人头，杀手源源不绝。',
    category: 'combat',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-revenge-jianghu-1-investigate', text: '顺藤摸瓜，揪出幕后主使', wheelLabel: '揪出主使', weight: 45, effects: [fx.addReputation(25), fx.addSpiritStones(500), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-revenge-jianghu-1-fight', text: '一一击杀来犯杀手，威震江湖', wheelLabel: '威震江湖', weight: 35, effects: [fx.addReputation(40), fx.addKarma(-10), fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-revenge-jianghu-1-flee', text: '杀手众多，暂避锋芒，远走他乡', wheelLabel: '远走他乡', weight: 18, effects: [fx.addReputation(-20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-revenge-jianghu-1-death', text: '杀手伏击，未及反应便已殒命', wheelLabel: '伏击殒命', weight: 8, effects: [fx.death('被江湖杀手伏击殒命')], riskLevel: 'deadly' }),
    ],
  }),

  // === 生死劫 ===
  makeEvent({
    id: 'ke-life-death-tribulation-1',
    title: '生死劫·雷劫反噬',
    description: '渡劫之时，原本晴空忽变，紫雷滚滚，远超寻常雷劫，乃前世今生孽债汇聚所化。',
    category: 'karma',
    realmRange: [6, 10],
    results: [
      makeResult({ id: 'ke-life-death-tribulation-1-endure', text: '运玄功硬抗，肉身尽毁，元神得存', wheelLabel: '硬抗存神', weight: 40, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-50), fx.addKarma(10), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-life-death-tribulation-1-merit', text: '以功德金光化劫，重生于雷霆中', wheelLabel: '功德化劫', weight: 30, effects: [fx.addKarma(-30), fx.spendSpiritStones(3000), fx.changeCultivationProgress(120), fx.addLifespan(100), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-life-death-tribulation-1-death', text: '雷劫太强，元神俱灭，化为飞灰', wheelLabel: '化为飞灰', weight: 18, effects: [fx.death('前世孽债所化雷劫，元神俱灭')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-life-death-poison-1',
    title: '生死劫·七日剧毒',
    description: '误中奇毒，七窍渗血，七日内若无解药必死无疑。毒源乃上古怨灵所化。',
    category: 'karma',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-life-death-poison-1-antidote', text: '高价求取解药，侥幸得救', wheelLabel: '求取解药', weight: 40, effects: [fx.spendSpiritStones(800), fx.restoreHealth({ clearPoison: true, clearSevere: true }), fx.addKarma(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-life-death-poison-1-merit', text: '行善积德，功德化毒，因祸得福', wheelLabel: '功德化毒', weight: 25, effects: [fx.addKarma(50), fx.spendSpiritStones(1500), fx.restoreHealth({ clearPoison: true, clearSevere: true }), fx.changeCultivationProgress(60), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-life-death-poison-1-die', text: '求药无门，剧毒攻心而亡', wheelLabel: '剧毒攻心', weight: 18, effects: [fx.death('七日剧毒攻心，无药可解')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-life-death-meridian-1',
    title: '生死劫·经脉俱碎',
    description: '突破之时遭到外界干扰，经脉寸寸断裂，元神震荡，命在旦夕。',
    category: 'karma',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'ke-life-death-meridian-1-recover', text: '服千年续脉丹，闭关三年，伤愈功成', wheelLabel: '续脉痊愈', weight: 40, effects: [fx.spendSpiritStones(1500), fx.addPill('meridian-pill'), fx.restoreHealth({ clearSevere: true }), fx.changeCultivationProgress(80), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-life-death-meridian-1-crippled', text: '经脉难复，沦为废人，含恨隐居', wheelLabel: '沦为废人', weight: 25, effects: [fx.changeCultivationProgress(-200), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-life-death-meridian-1-death', text: '元神崩溃，经脉尽碎而亡', wheelLabel: '经脉尽碎', weight: 15, effects: [fx.death('突破失败，经脉俱碎而亡')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-life-death-rebirth-1',
    title: '生死劫·绝境重生',
    description: '强敌环伺，丹田破碎，已是必死之局。然一线生机藏于绝境之中。',
    category: 'karma',
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'ke-life-death-rebirth-1-nirvana', text: '置之死地而后生，破茧重生，修为大进', wheelLabel: '破茧重生', weight: 35, effects: [fx.addKarma(15), fx.changeCultivationProgress(150), fx.addLifespan(80), fx.restoreHealth({ clearSevere: true }), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-life-death-rebirth-1-flee', text: '施秘法遁走，留半条命苟延残喘', wheelLabel: '秘法遁走', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-80), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-life-death-rebirth-1-death', text: '绝境无生，强敌环伺，含恨而亡', wheelLabel: '含恨而亡', weight: 20, effects: [fx.death('绝境无生，强敌环伺陨落')], riskLevel: 'deadly' }),
    ],
  }),

  // === 情劫 ===
  makeEvent({
    id: 'ke-love-parting-1',
    title: '情劫·离别相思',
    description: '与挚爱因修行分歧将各奔东西，离殇刻骨，相思成疾，道心动摇。',
    category: 'karma',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-love-parting-1-let-go', text: '含泪送别，化相思为道念，道心更坚', wheelLabel: '化相思为道', weight: 50, effects: [fx.addKarma(15), fx.changeCultivationProgress(50), fx.addLifespan(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-love-parting-1-pursue', text: '抛下修行追随而去，甘为凡人', wheelLabel: '抛道追爱', weight: 25, effects: [fx.addKarma(20), fx.changeCultivationProgress(-80), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-love-parting-1-bitter', text: '强忍心痛独修，心境破碎，修为倒退', wheelLabel: '心境破碎', weight: 22, effects: [fx.changeCultivationProgress(-40), fx.setFlag('injured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'ke-love-heartless-1',
    title: '情劫·负心之人',
    description: '昔日山盟海誓之人今已另攀高枝，乃至设局陷害于你，欲取你性命。',
    category: 'karma',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-love-heartless-1-forgive', text: '一笑置之，化解仇怨，转身离去', wheelLabel: '一笑置之', weight: 40, effects: [fx.addKarma(30), fx.addLifespan(30), fx.changeCultivationProgress(40), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-love-heartless-1-counter', text: '将计就计反陷其局，雪恨了结', wheelLabel: '反陷其局', weight: 30, effects: [fx.addKarma(-20), fx.addReputation(10), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
      makeResult({ id: 'ke-love-heartless-1-kill', text: '一剑斩之，情仇两断，从此无情', wheelLabel: '一剑斩之', weight: 18, effects: [fx.addKarma(-50), fx.addTrait('killer-intent'), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-love-mortal-immortal-1',
    title: '情劫·仙凡之隔',
    description: '与凡人挚爱相恋，然你寿元悠长，对方不过百年之身。眼看其白首将至。',
    category: 'karma',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'ke-love-mortal-immortal-1-extend', text: '以仙丹延寿百年，陪伴至其终老', wheelLabel: '延寿相伴', weight: 45, effects: [fx.addKarma(40), fx.spendSpiritStones(1000), fx.addPill('longevity-pill'), fx.addLifespan(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-love-mortal-immortal-1-transcend', text: '寻得化凡为仙之法，携手长生', wheelLabel: '携手长生', weight: 20, effects: [fx.addKarma(80), fx.spendSpiritStones(5000), fx.addLifespan(200), fx.changeCultivationProgress(80), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-love-mortal-immortal-1-watch', text: '眼看其老去身死，心碎欲绝', wheelLabel: '眼看老死', weight: 30, effects: [fx.addKarma(10), fx.setFlag('heartDemonStirring', true), fx.changeCultivationProgress(-30), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 财劫 / 名劫 ===
  makeEvent({
    id: 'ke-wealth-temptation-1',
    title: '财劫·百万灵石诱惑',
    description: '黑市商人暗送密函，邀你参与屠戮一门派后分赃，百万灵石唾手可得。',
    category: 'karma',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ke-wealth-temptation-1-refuse', text: '断然拒绝，并通报正道围剿黑市', wheelLabel: '通报围剿', weight: 50, effects: [fx.addKarma(50), fx.addReputation(40), fx.addSpiritStones(200), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-wealth-temptation-1-join', text: '参与劫掠，分得百万灵石', wheelLabel: '参与劫掠', weight: 25, effects: [fx.addKarma(-100), fx.addSpiritStones(100000), fx.setFlag('heartDemonStirring', true), fx.setFaction({ faction: 'demonic' }), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-wealth-temptation-1-expose', text: '假装应允，实则暗中通报，渔翁得利', wheelLabel: '渔翁得利', weight: 20, effects: [fx.addKarma(-10), fx.addSpiritStones(2000), fx.addReputation(-10), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'ke-fame-burden-1',
    title: '名劫·虚名所累',
    description: '江湖传你为『正道第一剑』，无数后辈慕名挑战，无一胜则名声扫地。',
    category: 'karma',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'ke-fame-burden-1-humble', text: '谦逊推让，自承才疏学浅', wheelLabel: '谦逊推让', weight: 50, effects: [fx.addKarma(15), fx.addReputation(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-fame-burden-1-accept', text: '欣然接受挑战，连胜百场', wheelLabel: '连胜百场', weight: 30, effects: [fx.addReputation(50), fx.addKarma(-10), fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-fame-burden-1-defeat', text: '被无名后辈击败，名声扫地', wheelLabel: '名声扫地', weight: 18, effects: [fx.addReputation(-50), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'ke-fame-trouble-1',
    title: '名劫·盛名之祸',
    description: '名声过盛引来大能忌惮，对方放言三日内取你项上人头，否则同你道侣陪葬。',
    category: 'karma',
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'ke-fame-trouble-1-fight', text: '硬抗大能，舍身保道侣，惨胜重伤', wheelLabel: '舍身保侣', weight: 35, effects: [fx.addKarma(30), fx.setFlag('severelyInjured', true), fx.addReputation(40), fx.addLifespan(20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-fame-trouble-1-hide', text: '隐姓埋名远遁他乡，苟延残喘', wheelLabel: '隐姓埋名', weight: 30, effects: [fx.addReputation(-40), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'ke-fame-trouble-1-surrender', text: '献上重宝求和，忍辱偷生', wheelLabel: '献宝求和', weight: 25, effects: [fx.addKarma(-10), fx.spendSpiritStones(3000), fx.addReputation(-30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-fame-trouble-1-death', text: '大能出手，无法招架，道侣俱亡', wheelLabel: '道侣俱亡', weight: 12, effects: [fx.death('盛名招祸，被大能斩杀')], riskLevel: 'deadly' }),
    ],
  }),

  // === 鬼魂索命 ===
  makeEvent({
    id: 'ke-ghost-claim-life-1',
    title: '鬼魂索命·亡灵追魂',
    description: '夜半阴风阵阵，一缕青烟化为你曾所杀之人模样，赤目獠牙，扑向元神。',
    category: 'karma',
    realmRange: [3, 8],
    triggerConditions: [cond.hasTrait('evil-act')],
    results: [
      makeResult({ id: 'ke-ghost-claim-life-1-purify', text: '诵经超度，亡灵含泪归去，怨气消散', wheelLabel: '诵经超度', weight: 45, effects: [fx.addKarma(40), fx.addLifespan(20), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-ghost-claim-life-1-fight', text: '与亡灵缠斗一夜，将其打散', wheelLabel: '缠斗打散', weight: 30, effects: [fx.setFlag('injured', true), fx.addKarma(-10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ke-ghost-claim-life-1-possessed', text: '亡灵附体，化为傀儡，沦为恶鬼', wheelLabel: '亡灵附体', weight: 12, effects: [fx.addKarma(-40), fx.setFaction({ faction: 'demonic' }), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'ke-ghost-resentment-1',
    title: '鬼魂索命·怨魂缠身',
    description: '往昔所害之人化为怨魂，日夜纠缠于你左右，令你寝食难安，修为日退。',
    category: 'karma',
    realmRange: [4, 9],
    triggerConditions: [cond.hasTrait('evil-act')],
    results: [
      makeResult({ id: 'ke-ghost-resentment-1-atone', text: '亲赴其墓前跪拜忏悔，立碑建祠', wheelLabel: '跪拜忏悔', weight: 40, effects: [fx.addKarma(50), fx.spendSpiritStones(800), fx.addReputation(20), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-ghost-resentment-1-suppress', text: '以法宝镇压怨魂于地脉深处', wheelLabel: '法宝镇压', weight: 30, effects: [fx.addKarma(-20), fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-ghost-resentment-1-collapsed', text: '怨魂日盛，元神终被吞没', wheelLabel: '元神吞没', weight: 15, effects: [fx.death('怨魂日盛，元神终被吞没')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-ghost-underworld-1',
    title: '鬼魂索命·阴司追捕',
    description: '阴司判官持拘魂牌前来，言你杀孽太重，阴籍已勾，须随其入冥受审。',
    category: 'karma',
    realmRange: [5, 10],
    triggerConditions: [cond.hasTrait('killer-intent')],
    results: [
      makeResult({ id: 'ke-ghost-underworld-1-merit', text: '献千年功德化解杀孽，阴司退去', wheelLabel: '功德化解', weight: 35, effects: [fx.addKarma(60), fx.spendSpiritStones(5000), fx.addLifespan(50), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-ghost-underworld-1-resist', text: '强行抵抗阴司，重伤逃脱', wheelLabel: '强抗阴司', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.addKarma(-30), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-ghost-underworld-1-taken', text: '不敌判官，魂魄被拘入冥', wheelLabel: '魂拘入冥', weight: 18, effects: [fx.death('阴司判官拘魂入冥，永世受审')], riskLevel: 'deadly' }),
    ],
  }),

  // === 转世仇敌 ===
  makeEvent({
    id: 'ke-reincarnate-enemy-1',
    title: '转世仇敌·宿敌重生',
    description: '百年前你所斩之强敌，竟借尸还魂转世重生，今已恢复前生修为，誓要雪恨。',
    category: 'karma',
    realmRange: [5, 10],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('keReincarnateEnemyResolved')],
    results: [
      makeResult({ id: 'ke-reincarnate-enemy-1-slay', text: '激战七日，再度斩之，但留一线生机', wheelLabel: '再度斩之', weight: 40, effects: [fx.addKarma(25), fx.addReputation(40), fx.changeCultivationProgress(70), fx.setFlag('keReincarnateEnemyResolved', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-reincarnate-enemy-1-reconcile', text: '言明前仇已了，化敌为友，共证大道', wheelLabel: '化敌为友', weight: 25, effects: [fx.addKarma(60), fx.addReputation(50), fx.addLifespan(50), fx.setFlag('keReincarnateEnemyResolved', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-reincarnate-enemy-1-defeat', text: '不敌转世宿敌，重伤遁走', wheelLabel: '不敌遁走', weight: 22, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'ke-reincarnate-enemy-1-death', text: '宿敌修为大进，你力战而亡', wheelLabel: '力战而亡', weight: 10, effects: [fx.death('转世宿敌修为大进，力战而亡')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ke-reincarnate-karma-1',
    title: '转世仇敌·前生孽缘',
    description: '一少年来寻，言其前生为你所害，今生特来讨债。眉宇间竟有你故人之影。',
    category: 'karma',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'ke-reincarnate-karma-1-confess', text: '坦承前生所为，自废一手以偿', wheelLabel: '自废一手', weight: 40, effects: [fx.addKarma(50), fx.setFlag('injured', true), fx.addReputation(30), fx.clearFlag('heartDemonStirring'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ke-reincarnate-karma-1-teach', text: '收其为徒，传以道法，化解前仇', wheelLabel: '收徒化解', weight: 30, effects: [fx.addKarma(70), fx.addReputation(40), fx.addLifespan(40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'ke-reincarnate-karma-1-kill', text: '一掌将其击杀，再添新孽', wheelLabel: '一掌击杀', weight: 15, effects: [fx.addKarma(-80), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

];
