// src/events/mortals.ts
// 凡间事件 - 凡人世界互动

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const MORTAL_EVENTS: GameEvent[] = [
  // === 凡人村庄事件 ===
  makeEvent({
    id: 'mo-village-1',
    title: '村中瘟疫',
    description: '路过一座小村，村中正流行瘟疫，孩童老人多有染病，村长跪求过路修士相救。',
    category: 'karma',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'mo-village-1-help', text: '以灵气温养病患，耗去半月修为', wheelLabel: '出手相救', weight: 50, effects: [fx.addKarma(30), fx.addReputation(20), fx.changeCultivationProgress(-15), fx.advanceHumanTime(1), fx.setFlagIfLacks('moVillagePlagueHelped', true)] }),
      makeResult({ id: 'mo-village-1-pill', text: '取出一枚丹药化水分给村民', wheelLabel: '舍丹救人', weight: 30, conditions: [cond.hasPillCount(1)], effects: [fx.addKarma(50), fx.addReputation(40), fx.clearFlag('recent-pill'), fx.advanceHumanTime(1), fx.setFlagIfLacks('moVillagePlagueHelped', true)] }),
      makeResult({ id: 'mo-village-1-teach', text: '传授一套简单吐纳功法给村中后生', wheelLabel: '传授功法', weight: 20, effects: [fx.addKarma(40), fx.addReputation(30), fx.addTalent({ talentId: 'mortal-teacher' }), fx.advanceHumanTime(2), fx.setFlagIfLacks('moVillagePlagueHelped', true)] }),
      makeResult({ id: 'mo-village-1-ignore', text: '凡人死生自有天命，不予理会', wheelLabel: '冷漠离去', weight: 40, effects: [fx.addKarma(-20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-1-harvest', text: '趁乱取走村中供奉的灵物', wheelLabel: '趁火打劫', weight: 15, effects: [fx.addKarma(-60), fx.addHerb('rare-herb'), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-village-2',
    title: '村中节日',
    description: '村中正值丰收节，村民张灯结彩，热情邀请路过的仙长一同欢庆。',
    category: 'special',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-village-2-join', text: '与村民同乐，感受人间烟火', wheelLabel: '与民同乐', weight: 60, effects: [fx.addKarma(10), fx.addReputation(15), fx.restoreHealth(), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-2-gift', text: '赠银物于村中孩童', wheelLabel: '赏赐孩童', weight: 35, conditions: [cond.spiritStonesAtLeast(20)], effects: [fx.spendSpiritStones(20), fx.addKarma(25), fx.addReputation(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-2-bless', text: '为村庄施加一道护体灵光', wheelLabel: '施加护持', weight: 25, effects: [fx.addKarma(35), fx.addReputation(40), fx.changeCultivationProgress(-10), fx.setFlag('moVillageBlessed', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-2-decline', text: '仙凡有别，婉拒离去', wheelLabel: '婉拒离去', weight: 30, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-village-3',
    title: '村中饥荒',
    description: '大旱连年，村中颗粒无收，饿殍遍野，村长泣求过路仙长赐粮救命。',
    category: 'karma',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'mo-village-3-buy', text: '以灵石换粮分发给村民', wheelLabel: '换粮救济', weight: 45, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addKarma(45), fx.addReputation(35), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-3-rain', text: '施展呼风唤雨之术降雨', wheelLabel: '施法降雨', weight: 30, conditions: [cond.realmAtLeast(3)], effects: [fx.addKarma(60), fx.addReputation(50), fx.changeCultivationProgress(-25), fx.setFlag('moRainMade', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-village-3-hunt', text: '入山猎兽分肉于民', wheelLabel: '猎兽分肉', weight: 35, effects: [fx.addKarma(35), fx.addReputation(25), fx.addHerb('common-herb'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-village-3-watch', text: '冷眼旁观，饥荒自有定数', wheelLabel: '冷眼旁观', weight: 30, effects: [fx.addKarma(-25), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-village-4',
    title: '村中械斗',
    description: '两姓村民因水源之争，持锄镰对峙，眼见血战一触即发。',
    category: 'karma',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-village-4-mediate', text: '以威压震慑双方，居中调停', wheelLabel: '居中调停', weight: 50, effects: [fx.addKarma(40), fx.addReputation(30), fx.changeCultivationProgress(-8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-4-dig', text: '施法开渠引水，化解争端根源', wheelLabel: '开渠引水', weight: 25, conditions: [cond.realmAtLeast(3)], effects: [fx.addKarma(55), fx.addReputation(45), fx.changeCultivationProgress(-20), fx.setFlag('moCanalBuilt', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-village-4-side', text: '偏向一方助其取胜，索要酬劳', wheelLabel: '偏帮一方', weight: 25, conditions: [cond.spiritStonesAtLeast(1)], effects: [fx.addSpiritStones(80), fx.addKarma(-30), fx.setFlag('moVillageFeudFuelled', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-4-watch', text: '凡人争斗与我何干，飘然离去', wheelLabel: '袖手离去', weight: 30, effects: [fx.addKarma(-10), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-village-5',
    title: '村中灵根孩童',
    description: '村中一名七八岁孩童竟有灵根资质，目光清澈，似与天地相合。',
    category: 'special',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-village-5-accept', text: '收孩童为徒，带入修真界', wheelLabel: '收徒入道', weight: 40, effects: [fx.addKarma(30), fx.addReputation(40), fx.addTrait('has-disciple'), fx.setFlag('moMortalDisciple', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-village-5-recommend', text: '写荐书送往附近宗门', wheelLabel: '荐入宗门', weight: 35, effects: [fx.addKarma(20), fx.addReputation(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-5-test', text: '为孩童测试灵根深浅', wheelLabel: '测试灵根', weight: 30, effects: [fx.changeCultivationProgress(5), fx.addReputation(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-5-leave', text: '凡人自有凡人福，不轻扰其命格', wheelLabel: '不扰命格', weight: 25, effects: [fx.addKarma(5), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-village-6',
    title: '村中恶霸',
    description: '村中一名恶霸强占民田、欺男霸女，村民敢怒不敢言，见你路过跪地鸣冤。',
    category: 'righteous',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-village-6-punish', text: '一掌将恶霸废去武功，逐出村中', wheelLabel: '惩恶扬善', weight: 55, effects: [fx.addKarma(35), fx.addReputation(45), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-6-kill', text: '一剑斩恶霸首级以儆效尤', wheelLabel: '一剑斩之', weight: 25, effects: [fx.addKarma(20), fx.addReputation(50), fx.addKarma(-15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-6-law', text: '将恶霸扭送县衙依律处置', wheelLabel: '送官究治', weight: 30, effects: [fx.addKarma(30), fx.addReputation(35), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-6-ally', text: '与恶霸结交，借其势力敛财', wheelLabel: '与恶为伍', weight: 15, conditions: [cond.factionIsNot('righteous')], effects: [fx.addSpiritStones(150), fx.addKarma(-50), fx.setFlag('moTyrantAlly', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-village-7',
    title: '村中老者传艺',
    description: '村中一位看似寻常的老者，于月下独酌，偶露锋芒，竟似身怀绝技。',
    category: 'special',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'mo-village-7-wine', text: '与老者对饮三盏，论道彻夜', wheelLabel: '对饮论道', weight: 50, effects: [fx.changeCultivationProgress(30), fx.addTalent({ talentId: 'mortal-insight' }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-7-learn', text: '老者传你一套养生吐纳法', wheelLabel: '传养生法', weight: 35, effects: [fx.addTechnique('mortal-longevity-breath'), fx.addLifespan(50), fx.addKarma(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-village-7-gift', text: '赠老者灵石一枚聊表心意', wheelLabel: '赠礼致意', weight: 30, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addKarma(15), fx.addReputation(10), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-7-probe', text: '以神识探查老者根底，反遭反噬', wheelLabel: '冒犯高人', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-25), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-village-8',
    title: '村中山贼围攻',
    description: '山贼百余人持刀枪围攻村庄，意图屠村劫掠，村民闭门死守，情势危急。',
    category: 'combat',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-village-8-slaughter', text: '一人当关，杀尽山贼', wheelLabel: '屠灭山贼', weight: 45, effects: [fx.addKarma(40), fx.addReputation(60), fx.addSpiritStones(200), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-8-frighten', text: '施展神通震慑山贼溃逃', wheelLabel: '神通震慑', weight: 40, conditions: [cond.realmAtLeast(3)], effects: [fx.addKarma(35), fx.addReputation(45), fx.changeCultivationProgress(-15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-8-train', text: '组织村民练阵御敌', wheelLabel: '练阵御敌', weight: 30, effects: [fx.addKarma(45), fx.addReputation(50), fx.addTalent({ talentId: 'warlord' }), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-village-8-fall', text: '山贼中藏有邪修，苦战不敌身亡', wheelLabel: '苦战陨落', weight: 12, effects: [fx.death('陨落于村中山贼围攻中')], riskLevel: 'deadly' }),
      makeResult({ id: 'mo-village-8-flee', text: '见势不妙独自遁走', wheelLabel: '独自遁走', weight: 20, effects: [fx.addKarma(-45), fx.addReputation(-30), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-village-9',
    title: '村中祠堂祭祖',
    description: '村中祠堂香火鼎盛，村长邀你为先祖上香，祠堂梁上似有微弱灵气。',
    category: 'karma',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-village-9-worship', text: '虔诚上香，叩拜先灵', wheelLabel: '虔诚祭拜', weight: 55, effects: [fx.addKarma(20), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-9-cleanse', text: '为祠堂净化积年阴气', wheelLabel: '净化阴气', weight: 35, effects: [fx.addKarma(30), fx.addReputation(25), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-9-find', text: '梁上发现一卷陈旧功法残页', wheelLabel: '得功法残页', weight: 20, effects: [fx.addTechnique('ancestral-fragment'), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-9-steal', text: '偷取祠堂供奉的祖传玉佩', wheelLabel: '盗取玉佩', weight: 12, effects: [fx.addArtifact({ artifact: { id: 'ancestral-jade', name: '祖传玉佩', grade: 'mortal', years: 200, skills: ['先祖庇佑'] } }), fx.addKarma(-55), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-village-10',
    title: '村中井水枯竭',
    description: '村中唯一水井突然枯竭，村民惶恐，疑是地下灵脉被截断。',
    category: 'special',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'mo-village-10-dig', text: '以法力深掘百丈引出甘泉', wheelLabel: '法力引泉', weight: 45, effects: [fx.addKarma(40), fx.addReputation(45), fx.changeCultivationProgress(-12), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-village-10-find', text: '探得地下灵脉分出一支', wheelLabel: '寻得灵脉', weight: 25, effects: [fx.addKarma(30), fx.addReputation(30), fx.addHerb('spirit-spring-grass'), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-village-10-pay', text: '雇工掘井，亲自督造', wheelLabel: '雇工掘井', weight: 35, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addKarma(25), fx.addReputation(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-village-10-leave', text: '此事与修行无涉，拂袖而去', wheelLabel: '拂袖而去', weight: 25, effects: [fx.addKarma(-15), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 凡人王国事件 ===
  makeEvent({
    id: 'mo-kingdom-1',
    title: '国王召见',
    description: '凡间一国之君听闻仙长游历至此，备下厚礼亲迎入宫，恳求一叙仙缘。',
    category: 'special',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-kingdom-1-accept', text: '应诏入宫，与国王论道三日', wheelLabel: '入宫论道', weight: 50, effects: [fx.addSpiritStones(500), fx.addReputation(60), fx.addKarma(15), fx.setFlag('moKingAudience', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-kingdom-1-bless', text: '为国王施法延寿一纪', wheelLabel: '施法延寿', weight: 25, effects: [fx.addSpiritStones(800), fx.addReputation(80), fx.addKarma(40), fx.changeCultivationProgress(-30), fx.setFlag('moKingLifespan', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-1-decline', text: '仙凡殊途，婉拒王命', wheelLabel: '婉拒王命', weight: 30, effects: [fx.addKarma(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-kingdom-1-demand', text: '以势相胁，索要王室珍藏', wheelLabel: '威逼索宝', weight: 15, conditions: [cond.factionIsNot('righteous')], effects: [fx.addSpiritStones(1500), fx.addArtifact({ artifact: { id: 'royal-treasure', name: '王室珍藏', grade: 'spirit', years: 500, skills: ['皇家气运'] } }), fx.addKarma(-50), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-kingdom-2',
    title: '朝堂权臣',
    description: '朝中权臣把持朝政，国王形同傀儡，权臣暗邀你助其篡位，许以国师之位。',
    category: 'karma',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-kingdom-2-help', text: '助权臣篡位，受封国师', wheelLabel: '助篡受封', weight: 25, effects: [fx.addSpiritStones(1000), fx.addTitle('mortal-grandmaster'), fx.addKarma(-50), fx.setFlag('moCoupSupported', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-kingdom-2-expose', text: '将阴谋告知国王，平定叛乱', wheelLabel: '揭奸平叛', weight: 40, effects: [fx.addSpiritStones(600), fx.addReputation(70), fx.addKarma(45), fx.setFlag('moCoupFoiled', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-2-balance', text: '居中调停，使君臣达成妥协', wheelLabel: '调停和解', weight: 30, effects: [fx.addSpiritStones(400), fx.addReputation(50), fx.addKarma(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-2-leave', text: '不愿卷入凡间朝堂纷争，离去', wheelLabel: '置身事外', weight: 35, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-kingdom-3',
    title: '公主招亲',
    description: '国王昭告天下为公主招亲，文武百官、各方豪杰齐聚王城，公主却独独青睐于你。',
    category: 'romance',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-kingdom-3-accept', text: '应招入赘王室，与公主结缘', wheelLabel: '入赘王室', weight: 30, effects: [fx.addSpiritStones(1500), fx.addReputation(80), fx.addKarma(10), fx.setFlag('moRoyalMarriage', true), fx.addTrait('royal-consort'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-kingdom-3-refuse', text: '仙道漫长，婉拒公主情意', wheelLabel: '婉拒情意', weight: 40, effects: [fx.addKarma(5), fx.addReputation(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-kingdom-3-elope', text: '与公主私奔，离开王城', wheelLabel: '携美私奔', weight: 20, effects: [fx.addKarma(-20), fx.addReputation(-30), fx.setFlag('moElopement', true), fx.addTrait('mortal-lover'), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-kingdom-3-teach', text: '不结亲缘，传公主一套养颜功法', wheelLabel: '传功拒婚', weight: 25, effects: [fx.addKarma(20), fx.addReputation(35), fx.changeCultivationProgress(-10), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-kingdom-4',
    title: '王国大战',
    description: '邻国大军压境，国王泣求仙长出手相助，许以举国供奉相谢。',
    category: 'combat',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-kingdom-4-lead', text: '亲临战场，以一己之力扭转战局', wheelLabel: '扭转战局', weight: 35, effects: [fx.addSpiritStones(2000), fx.addReputation(100), fx.addKarma(40), fx.addTitle('mortal-warhero'), fx.changeCultivationProgress(-40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-kingdom-4-kill', text: '潜入敌营斩杀敌国主将', wheelLabel: '斩敌主将', weight: 30, effects: [fx.addSpiritStones(1500), fx.addReputation(90), fx.addKarma(35), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-4-train', text: '传授兵法阵术于本国将领', wheelLabel: '传授兵法', weight: 35, effects: [fx.addSpiritStones(800), fx.addReputation(60), fx.addKarma(30), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'mo-kingdom-4-fall', text: '敌国暗藏邪修埋伏，激战中陨落', wheelLabel: '战场陨落', weight: 10, effects: [fx.death('陨落于凡间王国大战沙场')], riskLevel: 'deadly' }),
      makeResult({ id: 'mo-kingdom-4-neutral', text: '两国之争不偏不倚，中立离去', wheelLabel: '中立离去', weight: 25, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-kingdom-5',
    title: '朝堂政变',
    description: '王城突发政变，禁军围困王宫，国王被囚，朝臣各怀鬼胎。',
    category: 'karma',
    realmRange: [3, 9],
    oneShot: true,
    triggerConditions: [cond.hasFlag('moKingAudience'), cond.lacksFlag('moCoupDone')],
    results: [
      makeResult({ id: 'mo-kingdom-5-rescue', text: '闯宫救出国王，扶持复辟', wheelLabel: '救驾复辟', weight: 35, effects: [fx.addSpiritStones(1200), fx.addReputation(90), fx.addKarma(50), fx.setFlag('moCoupDone', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-5-side', text: '助叛军攻入王宫，分得厚赏', wheelLabel: '助叛分赃', weight: 20, effects: [fx.addSpiritStones(2000), fx.addKarma(-60), fx.setFlag('moCoupDone', true), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-kingdom-5-watch', text: '冷眼旁观，看朝代更迭', wheelLabel: '冷眼旁观', weight: 35, effects: [fx.addKarma(-10), fx.setFlag('moCoupDone', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-5-loot', text: '趁乱劫掠王宫宝库', wheelLabel: '劫掠宝库', weight: 15, effects: [fx.addArtifact({ artifact: { id: 'royal-archive', name: '王室秘藏', grade: 'treasure', years: 1000, skills: ['皇极气运', '王朝余晖'] } }), fx.addSpiritStones(800), fx.addKarma(-45), fx.setFlag('moCoupDone', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-kingdom-6',
    title: '王子夺嫡',
    description: '国王年迈，三位王子明争暗斗，各派势力皆来拉拢仙长。',
    category: 'karma',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-kingdom-6-elder', text: '支持长子，扶其登基', wheelLabel: '扶长登基', weight: 35, effects: [fx.addSpiritStones(800), fx.addReputation(50), fx.addKarma(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-6-wise', text: '考察三子品行后择贤而立', wheelLabel: '择贤而立', weight: 30, effects: [fx.addSpiritStones(1000), fx.addReputation(70), fx.addKarma(40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-kingdom-6-betray', text: '先助一子再于登基日将其弑杀', wheelLabel: '弑主夺权', weight: 10, conditions: [cond.factionIs('demonic')], effects: [fx.addSpiritStones(2000), fx.addKarma(-80), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-kingdom-6-leave', text: '不介入凡间王统之争', wheelLabel: '不介入纷争', weight: 40, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-kingdom-7',
    title: '王国求雨',
    description: '国王率百官于祭坛祈雨三日未果，遂遣使恳请仙长施法救万民。',
    category: 'righteous',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-kingdom-7-rain', text: '登坛作法，召来一场甘霖', wheelLabel: '登坛施雨', weight: 45, effects: [fx.addSpiritStones(700), fx.addReputation(80), fx.addKarma(55), fx.changeCultivationProgress(-20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-7-array', text: '布设聚水灵阵引水入国', wheelLabel: '布聚水阵', weight: 30, effects: [fx.addSpiritStones(900), fx.addReputation(70), fx.addKarma(50), fx.setFlag('moWaterArray', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-kingdom-7-herb', text: '调配抗旱灵种赐予农官', wheelLabel: '赐抗旱种', weight: 25, effects: [fx.addSpiritStones(400), fx.addReputation(40), fx.addKarma(30), fx.addHerb('common-herb'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-7-refuse', text: '天道有常，不便强求', wheelLabel: '不便强求', weight: 25, effects: [fx.addKarma(-10), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-kingdom-8',
    title: '国王求长生',
    description: '国王年迈体衰，欲以举国之宝求一长生丹方，甚至愿以王位相让。',
    category: 'special',
    realmRange: [4, 10],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('moKingElixirDone')],
    results: [
      makeResult({ id: 'mo-kingdom-8-give', text: '赠一枚延寿丹药，受王室世代供奉', wheelLabel: '赐延寿丹', weight: 30, conditions: [cond.hasPillCount(1)], effects: [fx.clearFlag('recent-pill'), fx.addSpiritStones(3000), fx.addReputation(120), fx.addKarma(60), fx.setFlag('moKingElixirDone', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-kingdom-8-teach', text: '传一套凡人可修的养生长寿功', wheelLabel: '传养生功', weight: 35, effects: [fx.addSpiritStones(2000), fx.addReputation(100), fx.addKarma(40), fx.addTechnique('mortal-longevity-art'), fx.setFlag('moKingElixirDone', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-kingdom-8-decline', text: '天道无情，凡人寿数不可强改', wheelLabel: '拒赐长生', weight: 40, effects: [fx.addKarma(15), fx.setFlag('moKingElixirDone', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-kingdom-8-trick', text: '以凡药冒充仙丹骗取王室宝物', wheelLabel: '以假骗宝', weight: 15, conditions: [cond.factionIsNot('righteous')], effects: [fx.addSpiritStones(4000), fx.addArtifact({ artifact: { id: 'royal-archive-jade', name: '王室秘宝玉简', grade: 'treasure', years: 2000, skills: ['皇极气运', '王朝余晖', '帝王心术'] } }), fx.addKarma(-90), fx.setFlag('moKingElixirDone', true), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 凡人城镇事件 ===
  makeEvent({
    id: 'mo-town-1',
    title: '客栈投宿',
    description: '行至一座县城，天色已晚，城中客栈生意兴隆，三教九流齐聚。',
    category: 'special',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-town-1-rest', text: '投宿一夜，恢复精神', wheelLabel: '投宿休整', weight: 50, effects: [fx.restoreHealth(), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-1-overhear', text: '于大堂偷听江湖客谈天', wheelLabel: '偷听消息', weight: 40, effects: [fx.changeCultivationProgress(8), fx.addReputation(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-1-meet', text: '邻桌一人竟是隐修前辈', wheelLabel: '偶遇前辈', weight: 20, effects: [fx.addTalent({ talentId: 'mortal-insight' }), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-1-rob', text: '夜半遭贼人摸包', wheelLabel: '夜半失窃', weight: 18, effects: [fx.setFlag('robbed', true), fx.addKarma(-5), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-town-2',
    title: '酒馆纷争',
    description: '城中酒馆内几名江湖客酒后口角，竟拔刀相向，桌椅横飞，连累旁人。',
    category: 'combat',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-town-2-stop', text: '一指弹飞酒碗，震慑全场', wheelLabel: '一指震场', weight: 45, effects: [fx.addReputation(30), fx.addKarma(15), fx.changeCultivationProgress(-5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-2-join', text: '加入斗殴，痛饮快打', wheelLabel: '加入斗殴', weight: 30, effects: [fx.setFlag('injured', true), fx.addSpiritStones(30), fx.addKarma(-10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-2-bet', text: '开庄押注，赌哪方获胜', wheelLabel: '开庄押注', weight: 25, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addSpiritStones(180), fx.addKarma(-10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-2-leave', text: '不愿沾染是非，离席而去', wheelLabel: '离席而去', weight: 35, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-town-3',
    title: '集市凡人商贩',
    description: '集市上一名凡人商贩兜售自称得自仙山的"灵物"，价格不菲却引来围观。',
    category: 'special',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-town-3-buy', text: '以灵石购下，确有微弱灵气', wheelLabel: '购下灵物', weight: 40, conditions: [cond.spiritStonesAtLeast(60)], effects: [fx.spendSpiritStones(60), fx.addHerb('common-herb'), fx.addKarma(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-3-test', text: '当众揭穿是寻常杂物', wheelLabel: '揭穿骗局', weight: 35, effects: [fx.addReputation(15), fx.addKarma(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-3-teach', text: '指点商贩几句生意经', wheelLabel: '指点一二', weight: 25, effects: [fx.addKarma(10), fx.addReputation(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-3-skip', text: '凡物无趣，绕道而行', wheelLabel: '绕道而行', weight: 35, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-town-4',
    title: '镖局押镖',
    description: '城中最大镖局接了一批诡异货物，掌柜恳请仙长随行护镖，酬金丰厚。',
    category: 'combat',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'mo-town-4-escort', text: '一路护镖平安抵达', wheelLabel: '平安护送', weight: 45, effects: [fx.addSpiritStones(300), fx.addReputation(40), fx.addKarma(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-town-4-fight', text: '途中遇匪，激战退敌', wheelLabel: '激战退匪', weight: 35, effects: [fx.addSpiritStones(350), fx.addReputation(50), fx.setFlag('injured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-town-4-trap', text: '镖局内鬼勾结山贼，苦战得脱', wheelLabel: '内鬼埋伏', weight: 18, effects: [fx.setFlag('severelyInjured', true), fx.addKarma(10), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-town-4-check', text: '先验货物，发现是邪物果断辞镖', wheelLabel: '辞镖避祸', weight: 25, effects: [fx.addKarma(25), fx.setFlag('moRefusedDarkCargo', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-town-5',
    title: '青楼红尘',
    description: '城中青楼"醉月阁"灯火通明，花魁琴艺超群，竟引得几名修士也流连忘返。',
    category: 'romance',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-town-5-listen', text: '静听花魁一曲清音', wheelLabel: '听曲清心', weight: 50, effects: [fx.restoreHealth(), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-5-spend', text: '一掷千金博花魁一笑', wheelLabel: '一掷千金', weight: 25, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addKarma(-5), fx.addTrait('mortal-lover'), fx.setFlag('moBrothelPatron', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-town-5-rescue', text: '赎出身世凄苦的女子送其归乡', wheelLabel: '赎身送归', weight: 30, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addKarma(45), fx.addReputation(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-town-5-preach', text: '为花魁讲一段清心大道', wheelLabel: '清心说教', weight: 20, effects: [fx.addKarma(25), fx.addReputation(20), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-town-6',
    title: '商会招揽',
    description: '城中商会会长闻你大名，欲以重金聘你为商会供奉，护其商路。',
    category: 'special',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'mo-town-6-accept', text: '应下供奉之职，按月领俸', wheelLabel: '就任供奉', weight: 45, effects: [fx.addSpiritStones(500), fx.addReputation(40), fx.addTitle('merchant-patron'), fx.setFlag('moMerchantGuild', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-town-6-task', text: '接一单护商任务后便走', wheelLabel: '单次护商', weight: 40, effects: [fx.addSpiritStones(200), fx.addKarma(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-town-6-invest', text: '以灵石入股商会分红', wheelLabel: '入股分红', weight: 25, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addSpiritStones(800), fx.addKarma(-10), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'mo-town-6-decline', text: '仙长岂能久居市井', wheelLabel: '婉拒商会', weight: 30, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-town-7',
    title: '城中赌坊',
    description: '城中地下赌坊昼夜不息，传闻有修士以法器为注豪赌，赢者一夜暴富。',
    category: 'special',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-town-7-win', text: '手气大旺，连赢数局', wheelLabel: '连赢数局', weight: 30, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addSpiritStones(250), fx.addKarma(-10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-7-lose', text: '运势低迷，输光本钱', wheelLabel: '输光本钱', weight: 35, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addKarma(-5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-7-cheat', text: '以神识探骰出千，稳赢不输', wheelLabel: '神识出千', weight: 20, effects: [fx.addSpiritStones(300), fx.addKarma(-25), fx.setFlag('moGamblerCheat', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-town-7-watch', text: '看几局热闹便走', wheelLabel: '看热闹走', weight: 35, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-town-8',
    title: '城中灯会',
    description: '逢上元佳节，城中举办盛大灯会，万灯齐明，游人如织，灯谜满街。',
    category: 'special',
    realmRange: [1, 8],
    results: [
      makeResult({ id: 'mo-town-8-stroll', text: '信步游赏，感受人间繁华', wheelLabel: '信步赏灯', weight: 55, effects: [fx.restoreHealth(), fx.addKarma(10), fx.addReputation(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-8-riddle', text: '猜中灯谜赢得彩头', wheelLabel: '猜谜得彩', weight: 35, effects: [fx.addSpiritStones(50), fx.addHerb('common-herb'), fx.addReputation(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-8-meet', text: '灯下偶遇一位气质不凡之人', wheelLabel: '灯下偶遇', weight: 20, effects: [fx.addTrait('mortal-fated'), fx.changeCultivationProgress(15), fx.setFlag('moLanternFated', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-town-8-float', text: '施法放一盏百丈灵灯入夜空', wheelLabel: '放百丈灯', weight: 25, effects: [fx.addKarma(30), fx.addReputation(40), fx.changeCultivationProgress(-10), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 凡间武林事件 ===
  makeEvent({
    id: 'mo-jianghu-1',
    title: '江湖仇杀',
    description: '道旁密林中传出刀剑之声，一名重伤剑客被数名黑衣人追杀，已至绝境。',
    category: 'combat',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-jianghu-1-rescue', text: '出手相救，击退黑衣人', wheelLabel: '出手相救', weight: 45, effects: [fx.addKarma(35), fx.addReputation(40), fx.addSpiritStones(150), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-jianghu-1-heal', text: '先救剑客性命再问缘由', wheelLabel: '救治后问', weight: 30, effects: [fx.addKarma(45), fx.addReputation(50), fx.addTechnique('martial-sword-fragment'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-jianghu-1-kill', text: '与黑衣人联手斩杀剑客分赃', wheelLabel: '合力杀人', weight: 15, conditions: [cond.factionIsNot('righteous')], effects: [fx.addArtifact({ artifact: { id: 'wounded-sword', name: '剑客佩剑', grade: 'mortal', years: 100, skills: ['凌厉剑意'] } }), fx.addKarma(-70), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-jianghu-1-watch', text: '江湖恩怨自有定数，不予理会', wheelLabel: '不予理会', weight: 30, effects: [fx.addKarma(-15), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-jianghu-2',
    title: '武林大会',
    description: '武林各派齐聚华山论剑，胜者将得"武林盟主"之名号与一本失传剑谱。',
    category: 'combat',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'mo-jianghu-2-win', text: '以剑慑群雄，登顶武林盟主', wheelLabel: '问鼎盟主', weight: 25, effects: [fx.addReputation(120), fx.addTitle('mortal-warlord'), fx.addTechnique('lost-sword-manual'), fx.addKarma(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-jianghu-2-mentor', text: '点拨一位少年剑客夺魁', wheelLabel: '点拨后辈', weight: 35, effects: [fx.addReputation(70), fx.addKarma(40), fx.addTalent({ talentId: 'martial-eye' }), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-jianghu-2-observe', text: '旁观论剑，揣摩剑意', wheelLabel: '旁观揣摩', weight: 40, effects: [fx.changeCultivationProgress(35), fx.addTalent({ talentId: 'sword-affinity' }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-jianghu-2-ambush', text: '大会突遭邪派伏击，激战中陨落', wheelLabel: '邪派伏杀', weight: 10, effects: [fx.death('陨落于武林大会邪派伏击')], riskLevel: 'deadly' }),
      makeResult({ id: 'mo-jianghu-2-leave', text: '不愿卷入江湖纷争，飘然离去', wheelLabel: '飘然离去', weight: 25, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-jianghu-3',
    title: '门派冲突',
    description: '两座凡间武林门派因世仇决战于荒野，门下弟子死伤累累，血流成河。',
    category: 'combat',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'mo-jianghu-3-stop', text: '以神通强行制止两派厮杀', wheelLabel: '强止厮杀', weight: 40, effects: [fx.addKarma(50), fx.addReputation(60), fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-jianghu-3-mediate', text: '居中调停，化解百年世仇', wheelLabel: '化解世仇', weight: 25, effects: [fx.addKarma(70), fx.addReputation(80), fx.addTitle('peace-maker'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-jianghu-3-exterminate', text: '一气之下屠灭挑事一派', wheelLabel: '屠灭一派', weight: 15, conditions: [cond.factionIsNot('righteous')], effects: [fx.addKarma(-80), fx.addReputation(50), fx.addSpiritStones(300), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-jianghu-3-watch', text: '江湖之事自有江湖了，旁观', wheelLabel: '旁观江湖', weight: 30, effects: [fx.addKarma(-20), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-jianghu-4',
    title: '剑客比剑',
    description: '荒郊古庙前一名白衣剑客负剑而立，邀你以剑论道，胜负不论生死。',
    category: 'combat',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-jianghu-4-win', text: '剑意胜出一筹，剑客心服口服', wheelLabel: '剑意胜出', weight: 40, effects: [fx.addReputation(50), fx.addTechnique('sword-mind-art'), fx.changeCultivationProgress(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-jianghu-4-tie', text: '三百招后不分胜负，惺惺相惜', wheelLabel: '惺惺相惜', weight: 35, effects: [fx.addTalent({ talentId: 'sword-affinity' }), fx.changeCultivationProgress(40), fx.addTrait('martial-friend'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-jianghu-4-lose', text: '剑意不敌，受剑气所伤', wheelLabel: '剑意不敌', weight: 18, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-jianghu-4-decline', text: '仙剑岂与凡剑相较，婉拒', wheelLabel: '婉拒比剑', weight: 25, effects: [fx.addKarma(5), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-jianghu-5',
    title: '侠客求教',
    description: '一位行侠仗义多年的老侠客寻到山中，恳请你指点他突破瓶颈之法。',
    category: 'righteous',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-jianghu-5-teach', text: '为他开示内功关窍', wheelLabel: '开示关窍', weight: 50, effects: [fx.addKarma(40), fx.addReputation(45), fx.addTrait('mortal-teacher'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-jianghu-5-pill', text: '赠他一枚筑基丹助其入道', wheelLabel: '赐丹助道', weight: 25, conditions: [cond.hasPillCount(1)], effects: [fx.clearFlag('recent-pill'), fx.addKarma(60), fx.addReputation(70), fx.setFlag('moKnightAscended', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-jianghu-5-successor', text: '收其为记名弟子传你衣钵', wheelLabel: '收记名徒', weight: 20, effects: [fx.addKarma(45), fx.addReputation(60), fx.addTrait('has-disciple'), fx.setFlag('moMortalDisciple', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-jianghu-5-decline', text: '凡武与仙道殊途，未便指点', wheelLabel: '婉拒指点', weight: 30, effects: [fx.addKarma(-5), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 凡间灾难事件 ===
  makeEvent({
    id: 'mo-disaster-1',
    title: '大洪水',
    description: '连日暴雨，江河决堤，万亩良田化为泽国，灾民数十万流离失所。',
    category: 'karma',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-disaster-1-rescue', text: '飞舟救人，往返灾区数日', wheelLabel: '飞舟救人', weight: 40, effects: [fx.addKarma(60), fx.addReputation(70), fx.changeCultivationProgress(-25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-disaster-1-dam', text: '以法力筑堤挡水护城', wheelLabel: '法力筑堤', weight: 30, effects: [fx.addKarma(70), fx.addReputation(80), fx.changeCultivationProgress(-40), fx.setFlag('moDamBuilt', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-1-cleanse', text: '施展风雷之术排干洪水', wheelLabel: '风雷排水', weight: 20, conditions: [cond.realmAtLeast(4)], effects: [fx.addKarma(80), fx.addReputation(100), fx.changeCultivationProgress(-60), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-1-watch', text: '天道降灾自有定数，离去', wheelLabel: '冷观离去', weight: 25, effects: [fx.addKarma(-30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-disaster-1-fall', text: '救人心切未防暗流，被卷入洪流而亡', wheelLabel: '卷入洪流', weight: 8, effects: [fx.death('陨落于救洪时被暗流卷走')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'mo-disaster-2',
    title: '大旱灾',
    description: '一年无雨，赤地千里，河床龟裂，村中老人孩童渴死者甚众。',
    category: 'karma',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-disaster-2-rain', text: '设坛作法降下三日大雨', wheelLabel: '作法降雨', weight: 40, effects: [fx.addKarma(65), fx.addReputation(75), fx.changeCultivationProgress(-30), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-disaster-2-well', text: '以法力开百丈深井取甘泉', wheelLabel: '法力开井', weight: 35, effects: [fx.addKarma(50), fx.addReputation(60), fx.changeCultivationProgress(-20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-2-deliver', text: '以储物法器运水赈灾', wheelLabel: '运水赈灾', weight: 30, conditions: [cond.hasArtifactCount(1)], effects: [fx.addKarma(55), fx.addReputation(55), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-2-leave', text: '人力难回天灾，离去', wheelLabel: '无力回天', weight: 25, effects: [fx.addKarma(-25), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-disaster-3',
    title: '蝗灾蔽天',
    description: '蝗虫蔽日而来，所过之处寸草不留，灾民叩天无门。',
    category: 'karma',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-disaster-3-fire', text: '以三昧真火焚尽蝗群', wheelLabel: '真火焚蝗', weight: 35, conditions: [cond.realmAtLeast(3)], effects: [fx.addKarma(60), fx.addReputation(70), fx.changeCultivationProgress(-35), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-3-array', text: '布设驱虫灵阵护住良田', wheelLabel: '布阵护田', weight: 30, effects: [fx.addKarma(50), fx.addReputation(55), fx.setFlag('moPestArray', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-disaster-3-birds', text: '召万鸟吞食蝗虫', wheelLabel: '召鸟吞蝗', weight: 35, effects: [fx.addKarma(45), fx.addReputation(45), fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-3-leave', text: '蝗灾非人力可敌，离去', wheelLabel: '离去避祸', weight: 25, effects: [fx.addKarma(-20), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-disaster-4',
    title: '大地震',
    description: '地动山摇，城池崩塌，山岳崩落，烟尘蔽日，生灵涂炭。',
    category: 'karma',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mo-disaster-4-hold', text: '以法力撑住崩塌城墙救人', wheelLabel: '撑城救人', weight: 35, effects: [fx.addKarma(70), fx.addReputation(80), fx.changeCultivationProgress(-50), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-disaster-4-rescue', text: '飞身入废墟挖救幸存者', wheelLabel: '废墟救人', weight: 40, effects: [fx.addKarma(55), fx.addReputation(60), fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-4-seal', text: '寻得震源以阵法封印地脉', wheelLabel: '封印地脉', weight: 20, conditions: [cond.realmAtLeast(4)], effects: [fx.addKarma(80), fx.addReputation(90), fx.addTechnique('earth-seal-art'), fx.changeCultivationProgress(-60), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-disaster-4-fall', text: '被山崩巨石砸中当场陨落', wheelLabel: '山崩陨落', weight: 10, effects: [fx.death('陨落于大地震山崩之中')], riskLevel: 'deadly' }),
      makeResult({ id: 'mo-disaster-4-leave', text: '天灾无情，飘然远遁', wheelLabel: '远遁避祸', weight: 20, effects: [fx.addKarma(-30), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-disaster-5',
    title: '瘟疫横行',
    description: '一城之地瘟疫横行，死者十之七八，连低阶修士亦染病身亡，妖邪之气弥漫。',
    category: 'karma',
    realmRange: [1, 9],
    results: [
      makeResult({ id: 'mo-disaster-5-cleanse', text: '以纯阳之火净化全城邪气', wheelLabel: '净城除邪', weight: 30, conditions: [cond.realmAtLeast(4)], effects: [fx.addKarma(90), fx.addReputation(100), fx.changeCultivationProgress(-50), fx.setFlag('moPlagueCleansed', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-disaster-5-pill', text: '舍出全部丹药化水分与病患', wheelLabel: '舍丹救人', weight: 25, conditions: [cond.hasPillCount(1)], effects: [fx.clearFlag('recent-pill'), fx.addKarma(80), fx.addReputation(80), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-5-source', text: '寻得瘟疫源头是一只邪修炼尸', wheelLabel: '斩除邪源', weight: 25, conditions: [cond.realmAtLeast(3)], effects: [fx.addKarma(70), fx.addReputation(70), fx.addArtifact({ artifact: { id: 'evil-corpse-pearl', name: '邪尸内珠', grade: 'spirit', years: 500, skills: ['阴煞之力'] } }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-disaster-5-survive', text: '染疫后以修为强压，险险不死', wheelLabel: '染疫求生', weight: 18, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-40), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-disaster-5-death', text: '瘟邪入体，修为压不住暴毙而亡', wheelLabel: '染疫身亡', weight: 12, effects: [fx.death('陨落于凡间瘟疫横行之中')], riskLevel: 'deadly' }),
      makeResult({ id: 'mo-disaster-5-flee', text: '避疫为先，远遁他乡', wheelLabel: '远遁避疫', weight: 20, effects: [fx.addKarma(-40), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 凡间奇人事件 ===
  makeEvent({
    id: 'mo-strange-1',
    title: '算命先生',
    description: '街头一位瞎眼算命先生拉住你的衣袖，颤声道："仙长，老朽有几句逆耳之言。"',
    category: 'special',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-strange-1-listen', text: '驻足听其相术之言', wheelLabel: '听其相术', weight: 50, effects: [fx.changeCultivationProgress(20), fx.addTalent({ talentId: 'mortal-insight' }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-1-pay', text: '以灵石相谢求一卦前程', wheelLabel: '酬谢问卦', weight: 30, conditions: [cond.spiritStonesAtLeast(30)], effects: [fx.spendSpiritStones(30), fx.addLifespan(20), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-1-test', text: '以神识探其根底，惊觉深不可测', wheelLabel: '惊觉高人', weight: 20, effects: [fx.addTalent({ talentId: 'hidden-master-eye' }), fx.changeCultivationProgress(40), fx.addTrait('hidden-mentor'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-strange-1-scoff', text: '斥其江湖骗术，拂袖而去', wheelLabel: '斥骗离去', weight: 25, effects: [fx.addKarma(-10), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-strange-2',
    title: '采药老人',
    description: '深山之中一位白发采药老者背篓而过，篓中几株草药竟有微弱灵气。',
    category: 'special',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-strange-2-trade', text: '以灵石换下老人篓中灵草', wheelLabel: '换购灵草', weight: 45, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addHerb('rare-herb'), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-2-guide', text: '请老人引路寻深山药园', wheelLabel: '引路寻园', weight: 30, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addReputation(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-strange-2-teach', text: '教老人辨认灵草之法', wheelLabel: '教辨灵草', weight: 30, effects: [fx.addKarma(25), fx.addReputation(20), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-2-rob', text: '强抢老人背篓扬长而去', wheelLabel: '强抢背篓', weight: 15, conditions: [cond.factionIsNot('righteous')], effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addKarma(-50), fx.setFlag('hated-by-mortals', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-strange-3',
    title: '行脚僧人',
    description: '荒野古道上遇一名苦行僧人，三步一拜五步一叩，朝圣之心可昭日月。',
    category: 'special',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-strange-3-accompany', text: '与僧人同行一程论法', wheelLabel: '同行论法', weight: 45, effects: [fx.addKarma(30), fx.changeCultivationProgress(30), fx.addTalent({ talentId: 'dharma-eye' }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-strange-3-offer', text: '以灵石斋僧结善缘', wheelLabel: '斋僧结缘', weight: 35, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addKarma(45), fx.addLifespan(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-3-question', text: '与僧人辩禅三日不分胜负', wheelLabel: '辩禅三日', weight: 30, effects: [fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'mortal-insight' }), fx.addTrait('dharma-friend'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-strange-3-mock', text: '讥其苦行为下乘之道', wheelLabel: '讥其苦行', weight: 15, effects: [fx.addKarma(-30), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-strange-4',
    title: '落魄乞丐',
    description: '城门口一名衣衫褴褛的乞丐向你伸出手，眼中却闪过一丝异样精光。',
    category: 'special',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-strange-4-give', text: '以灵石相赠不问缘由', wheelLabel: '不问而赠', weight: 45, effects: [fx.addKarma(35), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-4-talk', text: '与乞丐攀谈惊觉其通晓古今', wheelLabel: '惊觉奇人', weight: 25, effects: [fx.addTalent({ talentId: 'hidden-master-eye' }), fx.changeCultivationProgress(35), fx.addTrait('hidden-mentor'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-strange-4-receive', text: '乞丐反赠你一枚黑铁令牌', wheelLabel: '反获赠礼', weight: 15, effects: [fx.addArtifact({ artifact: { id: 'beggar-iron-token', name: '乞丐铁令', grade: 'spirit', years: 800, skills: ['红尘历练', '通灵'] } }), fx.addKarma(20), fx.setFlag('moBeggarToken', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-4-scorn', text: '一脚踢开乞丐扬长而去', wheelLabel: '踢开乞丐', weight: 18, effects: [fx.addKarma(-40), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-strange-5',
    title: '落第书生',
    description: '客栈角落一名书生借酒浇愁，桌上摊着一卷写满奇符异图的草稿。',
    category: 'special',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-strange-5-read', text: '凑近一看竟是阵法雏形', wheelLabel: '观阵法图', weight: 40, effects: [fx.addTechnique('mortal-array-draft'), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-strange-5-fund', text: '资助书生入京赶考', wheelLabel: '资助赶考', weight: 30, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addKarma(40), fx.setFlag('moScholarFunded', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-strange-5-recruit', text: '收书生为记名随从掌文牍', wheelLabel: '收为随从', weight: 25, effects: [fx.addKarma(20), fx.addReputation(15), fx.addTrait('has-scribe'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-strange-5-mock', text: '嗤笑其纸上谈兵', wheelLabel: '嗤笑而去', weight: 25, effects: [fx.addKarma(-15), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 凡间情缘事件 ===
  makeEvent({
    id: 'mo-romance-1',
    title: '凡间偶遇',
    description: '溪畔浣纱的村姑抬首一望，与你不期而遇，眸中羞怯又带几分好奇。',
    category: 'romance',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-romance-1-smile', text: '点头一笑，结一段善缘', wheelLabel: '点头结缘', weight: 50, effects: [fx.addKarma(10), fx.addTrait('mortal-fated'), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-romance-1-stay', text: '停留数日与她共话晨昏', wheelLabel: '停留数日', weight: 25, effects: [fx.addKarma(15), fx.addTrait('mortal-lover'), fx.setFlag('moMortalRomance', true), fx.changeCultivationProgress(-10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-romance-1-gift', text: '赠她一枚护身符箓', wheelLabel: '赠护身符', weight: 30, effects: [fx.addKarma(20), fx.addReputation(10), fx.changeCultivationProgress(-5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-romance-1-leave', text: '仙凡有别，转身高去', wheelLabel: '转身高去', weight: 30, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-romance-2',
    title: '红颜薄命',
    description: '相识数载的凡间红颜病入膏肓，临终前恳见你最后一面。',
    category: 'romance',
    realmRange: [2, 8],
    oneShot: true,
    triggerConditions: [cond.hasFlag('moMortalRomance'), cond.lacksFlag('moMortalRomanceEnd')],
    results: [
      makeResult({ id: 'mo-romance-2-pill', text: '以一颗续命丹为其延寿百年', wheelLabel: '赐丹续命', weight: 30, conditions: [cond.hasPillCount(1)], effects: [fx.clearFlag('recent-pill'), fx.addKarma(60), fx.addReputation(50), fx.addLifespan(50), fx.setFlag('moMortalRomanceEnd', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-romance-2-escort', text: '陪她走完最后一程', wheelLabel: '陪伴终老', weight: 40, effects: [fx.addKarma(40), fx.addReputation(30), fx.changeCultivationProgress(30), fx.addTrait('mortal-mourner'), fx.setFlag('moMortalRomanceEnd', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-romance-2-turn', text: '以禁术转其寿数于己身', wheelLabel: '禁术转寿', weight: 15, effects: [fx.addKarma(-50), fx.addLifespan(-200), fx.addReputation(-30), fx.setFlag('moMortalRomanceEnd', true), fx.setFlag('moForbiddenMagic', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-romance-2-absent', text: '仙务缠身未及见最后一面', wheelLabel: '未及一面', weight: 20, effects: [fx.addKarma(-30), fx.addTrait('mortal-mourner'), fx.setFlag('moMortalRomanceEnd', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-romance-3',
    title: '旧情难忘',
    description: '凡间修道前的旧时情人寻到山门，含泪问你为何当年不辞而别。',
    category: 'romance',
    realmRange: [2, 8],
    results: [
      makeResult({ id: 'mo-romance-3-explain', text: '坦言仙道无情，恳求谅解', wheelLabel: '坦言恳谅', weight: 45, effects: [fx.addKarma(20), fx.addReputation(15), fx.addTrait('mortal-mourner'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-romance-3-teach', text: '传其一套吐纳助其延寿', wheelLabel: '传功延寿', weight: 30, effects: [fx.addKarma(35), fx.addReputation(20), fx.addTechnique('mortal-longevity-breath'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-romance-3-reject', text: '斩断尘缘，请其另寻良人', wheelLabel: '斩断尘缘', weight: 30, effects: [fx.addKarma(10), fx.changeCultivationProgress(20), fx.clearFlag('moMortalRomance'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-romance-3-return', text: '弃道还俗与其重续前缘', wheelLabel: '弃道还俗', weight: 10, effects: [fx.addKarma(30), fx.addReputation(-50), fx.changeCultivationProgress(-80), fx.setFlag('moSecularReturn', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mo-romance-4',
    title: '凡间女子倾心',
    description: '城中一名富商之女屡屡赠礼示好，意欲以身相许，甚至以死相逼。',
    category: 'romance',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mo-romance-4-accept', text: '应其情意结为道侣', wheelLabel: '结为道侣', weight: 25, effects: [fx.addKarma(15), fx.addReputation(20), fx.addSpiritStones(500), fx.addTrait('mortal-lover'), fx.setFlag('moMortalRomance', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-romance-4-gift', text: '婉拒情意赠银送其归家', wheelLabel: '婉拒赠银', weight: 40, effects: [fx.spendSpiritStones(50), fx.addKarma(25), fx.addReputation(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-romance-4-priest', text: '收其为记名弟子断其情念', wheelLabel: '收徒断情', weight: 30, effects: [fx.addKarma(20), fx.addReputation(25), fx.addTrait('has-disciple'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-romance-4-avoid', text: '不告而别连夜离城', wheelLabel: '连夜避走', weight: 25, effects: [fx.addKarma(-15), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-romance-5',
    title: '红尘斩情',
    description: '凡间情缘牵绊你修行多载，师长命你下山亲斩情丝，以明道心。',
    category: 'karma',
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('moMortalRomance')],
    results: [
      makeResult({ id: 'mo-romance-5-cut', text: '亲手斩断情丝明道心', wheelLabel: '斩情明道', weight: 45, effects: [fx.addKarma(15), fx.changeCultivationProgress(80), fx.clearFlag('moMortalRomance'), fx.addTalent({ talentId: 'dao-heart-firm' }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-romance-5-pill', text: '以忘情丹助其忘己断缘', wheelLabel: '忘情断缘', weight: 25, conditions: [cond.hasPillCount(1)], effects: [fx.clearFlag('recent-pill'), fx.addKarma(-10), fx.changeCultivationProgress(60), fx.clearFlag('moMortalRomance'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-romance-5-defy', text: '抗师命不愿斩情，受罚面壁', wheelLabel: '抗命面壁', weight: 20, effects: [fx.addKarma(20), fx.changeCultivationProgress(-40), fx.addTrait('dao-heart-flawed'), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'mo-romance-5-elope', text: '索性携情缘私奔远走', wheelLabel: '携缘私奔', weight: 15, effects: [fx.addKarma(-20), fx.addReputation(-50), fx.setFlag('moElopement', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 凡间归乡事件（年龄限定） ===
  makeEvent({
    id: 'mo-home-1',
    title: '归乡探亲',
    description: '修行已过百年，你想起凡间的父母亲族，遂下山回乡探望。',
    category: 'special',
    realmRange: [2, 9],
    oneShot: true,
    triggerConditions: [cond.ageIs(100), cond.lacksFlag('moHomeVisit1')],
    results: [
      makeResult({ id: 'mo-home-1-ancestors', text: '父母早已亡故，于坟前叩首祭拜', wheelLabel: '坟前祭拜', weight: 50, effects: [fx.addKarma(30), fx.changeCultivationProgress(30), fx.addTrait('mortal-mourner'), fx.setFlag('moHomeVisit1', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-1-descendant', text: '见曾孙一辈已白发苍苍', wheelLabel: '见曾孙辈', weight: 35, effects: [fx.addKarma(20), fx.addReputation(20), fx.changeCultivationProgress(20), fx.setFlag('moHomeVisit1', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-1-bless', text: '为家族立下护族灵阵', wheelLabel: '立护族阵', weight: 25, effects: [fx.addKarma(45), fx.addReputation(40), fx.changeCultivationProgress(-20), fx.setFlag('moHomeVisit1', true), fx.setFlag('moClanProtected', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-home-1-stranger', text: '故乡已无识得你之人', wheelLabel: '物是人非', weight: 20, effects: [fx.addKarma(5), fx.addTrait('mortal-mourner'), fx.changeCultivationProgress(40), fx.setFlag('moHomeVisit1', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-home-2',
    title: '凡间后代',
    description: '修行两百年后归来，族中已传数代，听闻祖上有仙长，皆盼你指点一二。',
    category: 'special',
    realmRange: [3, 9],
    oneShot: true,
    triggerConditions: [cond.ageIs(200), cond.lacksFlag('moHomeVisit2')],
    results: [
      makeResult({ id: 'mo-home-2-test', text: '为族中孩童测试灵根', wheelLabel: '测灵根', weight: 45, effects: [fx.addKarma(25), fx.addReputation(30), fx.changeCultivationProgress(15), fx.setFlag('moHomeVisit2', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-2-take', text: '带一名有灵根的后辈入道', wheelLabel: '带后辈入道', weight: 25, effects: [fx.addKarma(40), fx.addReputation(45), fx.addTrait('has-disciple'), fx.setFlag('moHomeVisit2', true), fx.setFlag('moClanDisciple', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-home-2-gift', text: '留下一卷吐纳功法与族中', wheelLabel: '留功法卷', weight: 35, effects: [fx.addKarma(35), fx.addReputation(35), fx.addTechnique('clan-breath-art'), fx.setFlag('moHomeVisit2', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-2-avoid', text: '不愿惊扰后人，悄然离去', wheelLabel: '悄然离去', weight: 25, effects: [fx.addKarma(10), fx.setFlag('moHomeVisit2', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-home-3',
    title: '故友尽亡',
    description: '修行三百年后归乡，凡间故友早已尽亡，旧居已成废墟，唯余老树一株。',
    category: 'karma',
    realmRange: [3, 10],
    oneShot: true,
    triggerConditions: [cond.ageIs(300), cond.lacksFlag('moHomeVisit3')],
    results: [
      makeResult({ id: 'mo-home-3-mourn', text: '于废墟前独酌一杯浊酒', wheelLabel: '废墟独酌', weight: 50, effects: [fx.addKarma(15), fx.changeCultivationProgress(60), fx.addTrait('mortal-mourner'), fx.addTalent({ talentId: 'dao-heart-firm' }), fx.setFlag('moHomeVisit3', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-3-rebuild', text: '于废墟上重建宗祠以慰先灵', wheelLabel: '重建宗祠', weight: 30, effects: [fx.spendSpiritStones(200), fx.addKarma(50), fx.addReputation(60), fx.setFlag('moClanProtected', true), fx.setFlag('moHomeVisit3', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mo-home-3-seal', text: '将旧居封入阵中永作纪念', wheelLabel: '封阵纪念', weight: 25, conditions: [cond.realmAtLeast(4)], effects: [fx.addKarma(40), fx.addReputation(40), fx.changeCultivationProgress(-20), fx.setFlag('moHomeVisit3', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-3-detach', text: '看破红尘，从此再不归乡', wheelLabel: '看破红尘', weight: 25, effects: [fx.addKarma(10), fx.changeCultivationProgress(80), fx.clearFlag('moMortalRomance'), fx.setFlag('moHomeVisit3', true), fx.addTitle('mortal-detached'), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mo-home-4',
    title: '重访故土',
    description: '修行五百载后归来，故土已数易其主，山河依旧而人事全非。',
    category: 'special',
    realmRange: [4, 11],
    oneShot: true,
    triggerConditions: [cond.ageIs(500), cond.lacksFlag('moHomeVisit4')],
    results: [
      makeResult({ id: 'mo-home-4-trace', text: '寻得族谱残卷追忆先祖', wheelLabel: '寻族谱残卷', weight: 40, effects: [fx.changeCultivationProgress(70), fx.addTalent({ talentId: 'mortal-insight' }), fx.setFlag('moHomeVisit4', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-4-legend', text: '听闻自己已成乡野传说', wheelLabel: '已成传说', weight: 35, effects: [fx.addReputation(80), fx.addKarma(15), fx.setFlag('moHomeVisit4', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mo-home-4-protect', text: '施法护住故土百年安宁', wheelLabel: '护土百年', weight: 25, effects: [fx.addKarma(60), fx.addReputation(70), fx.changeCultivationProgress(-40), fx.setFlag('moHomelandProtected', true), fx.setFlag('moHomeVisit4', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mo-home-4-detach', text: '道心已坚，看淡过往飘然远去', wheelLabel: '飘然远去', weight: 25, effects: [fx.addKarma(10), fx.changeCultivationProgress(100), fx.setFlag('moHomeVisit4', true), fx.advanceHumanTime(1)] }),
    ],
  }),
];
