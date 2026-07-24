// src/events/qi-condensation.ts
// 练气期事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const QI_CONDENSATION_EVENTS: GameEvent[] = [
  // === 修炼相关 ===
  makeEvent({
    id: 'qc-meditation-1',
    title: '静坐吐纳',
    description: '你盘膝而坐，吐纳天地灵气。灵气稀薄，修炼缓慢。',
    category: 'qi-condensation',
    realmRange: [1, 1],
    results: [
      makeResult({ id: 'qc-meditation-1-success', text: '修炼顺利，灵力增长', wheelLabel: '修炼顺利', weight: 100, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'qc-meditation-1-normal', text: '修炼平稳，略有进境', wheelLabel: '略有进境', weight: 80, effects: [fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'qc-meditation-1-stuck', text: '修炼遇到瓶颈，难以寸进', wheelLabel: '遇到瓶颈', weight: 40, effects: [fx.changeCultivationProgress(2), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'qc-meditation-1-deviation', text: '走火入魔，灵力逆行', wheelLabel: '走火入魔', weight: 10, effects: [fx.changeCultivationProgress(-5), fx.advanceHumanTime(1), fx.setFlag('minorDeviation', true)] }),
    ],
  }),

  makeEvent({
    id: 'qc-find-technique',
    title: '发现功法',
    description: '你在山野中偶然发现一本残破的功法书册，似乎是前人留下的修炼心得。',
    category: 'qi-condensation',
    oneShot: true,
    realmRange: [1, 2],
    results: [
      makeResult({ id: 'qc-find-technique-basic', text: '残缺功法《引气诀》，但够用了', wheelLabel: '残缺功法', weight: 100, effects: [fx.addTechnique('yin-qi-jue'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'qc-find-technique-complete', text: '完整功法《玄天真经》上册', wheelLabel: '完整功法', weight: 30, effects: [fx.addTechnique('xuan-tian-zhen-jing'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'qc-find-technique-ancient', text: '上古功法《太上忘情录》残卷', wheelLabel: '上古功法', weight: 5, effects: [fx.addTechnique('tai-shang-wang-qing'), fx.changeCultivationProgress(50), fx.addTrait('ancient-technique')] }),
    ],
  }),

  makeEvent({
    id: 'qc-find-herb',
    title: '发现灵药',
    description: '在山间采药时，你发现了一株灵气盎然的草药。',
    category: 'qi-condensation',
    realmRange: [1, 3],
    results: [
      makeResult({ id: 'qc-find-herb-common', text: '一株百年灵芝', wheelLabel: '百年灵芝', weight: 100, effects: [fx.addHerb('century-ginseng'), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'qc-find-herb-rare', text: '一株千年雪参', wheelLabel: '千年雪参', weight: 30, effects: [fx.addHerb('millennium-snow-ginseng'), fx.changeCultivationProgress(25)] }),
      makeResult({ id: 'qc-find-herb-legendary', text: '一株万年九叶莲', wheelLabel: '万年九叶莲', weight: 5, effects: [fx.addHerb('myriad-nine-leaf-lotus'), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'lucky-star' })] }),
      makeResult({ id: 'qc-find-herb-poison', text: '误食毒草，险些丧命', wheelLabel: '误食毒草', weight: 15, effects: [fx.changeCultivationProgress(-10), fx.advanceHumanTime(1), fx.setFlag('poisoned', true)] }),
    ],
  }),

  makeEvent({
    id: 'qc-spirit-stone',
    title: '获得灵石',
    description: '修仙之路需要资源，灵石是最基本的修炼资源。',
    category: 'qi-condensation',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'qc-spirit-stone-small', text: '获得十块下品灵石', wheelLabel: '十块灵石', weight: 100, effects: [fx.addSpiritStones(10)] }),
      makeResult({ id: 'qc-spirit-stone-medium', text: '获得一块中品灵石', wheelLabel: '中品灵石', weight: 30, effects: [fx.addSpiritStones(100)] }),
      makeResult({ id: 'qc-spirit-stone-large', text: '发现一处小型灵石矿', wheelLabel: '灵石矿', weight: 5, effects: [fx.addSpiritStones(500), fx.changeCultivationProgress(20)] }),
    ],
  }),

  // === 战斗事件 ===
  makeEvent({
    id: 'qc-beast-fight',
    title: '遭遇妖兽',
    description: '修炼途中，你遭遇了一只野生妖兽，它正虎视眈眈。',
    category: 'combat',
    realmRange: [1, 3],
    results: [
      makeResult({ id: 'qc-beast-fight-win', text: '击杀妖兽，获得妖丹', wheelLabel: '击杀妖兽', weight: 80, effects: [fx.addSpiritStones(20), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'qc-beast-fight-flee', text: '不敌逃走，但受了轻伤', wheelLabel: '不敌逃走', weight: 50, effects: [fx.advanceHumanTime(1), fx.setFlag('injured', true)] }),
      makeResult({ id: 'qc-beast-fight-lose', text: '被妖兽重伤，险些丧命', wheelLabel: '重伤', weight: 20, effects: [fx.advanceHumanTime(2), fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-10)], riskLevel: 'risky' }),
      makeResult({ id: 'qc-beast-fight-death', text: '被妖兽击杀', wheelLabel: '陨落', weight: 5, effects: [fx.death('被妖兽击杀')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'qc-bandit-fight',
    title: '遭遇劫匪',
    description: '在一处偏僻山道上，几名散修劫匪拦住了你的去路。',
    category: 'combat',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'qc-bandit-fight-win', text: '击退劫匪，缴获战利品', wheelLabel: '击退劫匪', weight: 80, effects: [fx.addSpiritStones(50), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'qc-bandit-fight-bribe', text: '献出灵石，破财消灾', wheelLabel: '破财消灾', weight: 50, effects: [fx.addSpiritStones(-30)] }),
      makeResult({ id: 'qc-bandit-fight-lose', text: '不敌劫匪，被洗劫一空', wheelLabel: '被洗劫', weight: 20, effects: [fx.addSpiritStones(-100), fx.setFlag('injured', true)], riskLevel: 'risky' }),
    ],
  }),

  // === 奇遇事件 ===
  makeEvent({
    id: 'qc-cave-discovery',
    title: '发现洞府',
    description: '你在深山中偶然发现一处古老的修仙洞府，洞门紧闭。',
    category: 'adventure',
    oneShot: true,
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'qc-cave-empty', text: '洞府已被洗劫一空', wheelLabel: '空洞府', weight: 100, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'qc-cave-treasure', text: '获得前人遗留的宝物', wheelLabel: '洞府宝物', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'cave-artifact', name: '洞府遗宝', grade: 'spirit', years: 500, skills: ['灵力护体'] } }), fx.addSpiritStones(200)] }),
      makeResult({ id: 'qc-cave-legacy', text: '获得前人传承', wheelLabel: '前人传承', weight: 20, effects: [fx.addTechnique('ancient-legacy'), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'prodigy' })] }),
      makeResult({ id: 'qc-cave-trap', text: '触发洞府禁制，重伤逃出', wheelLabel: '触发禁制', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'qc-cave-death', text: '禁制爆发，被当场击杀', wheelLabel: '陨落', weight: 5, effects: [fx.death('触发洞府禁制身死')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'qc-mortal-conflict',
    title: '凡间纷争',
    description: '路过一个凡人村庄，正逢强盗劫掠。你将如何选择？',
    category: 'special',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'qc-mortal-help', text: '出手相救，惩治强盗', wheelLabel: '出手相救', weight: 100, effects: [fx.changeCultivationProgress(10), fx.addTrait('righteous-act'), fx.setFlag('helped-village', true)] }),
      makeResult({ id: 'qc-mortal-ignore', text: '视而不见，转身离开', wheelLabel: '视而不见', weight: 80, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'qc-mortal-join', text: '加入强盗，劫掠村庄', wheelLabel: '加入强盗', weight: 30, effects: [fx.addSpiritStones(50), fx.addTrait('evil-act'), fx.setFaction({ faction: 'demonic' })] }),
    ],
  }),

  // === 宗门事件 ===
  makeEvent({
    id: 'qc-sect-mission',
    title: '宗门任务',
    description: '宗门发布了一项任务，你决定接受。',
    category: 'sect',
    realmRange: [1, 5],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'qc-sect-mission-success', text: '圆满完成任务，获得奖励', wheelLabel: '完成任务', weight: 100, effects: [fx.addSpiritStones(50), fx.changeCultivationProgress(15), fx.addTitle('sect-contributor')] }),
      makeResult({ id: 'qc-sect-mission-normal', text: '勉强完成任务', wheelLabel: '勉强完成', weight: 80, effects: [fx.addSpiritStones(20), fx.changeCultivationProgress(5)] }),
      makeResult({ id: 'qc-sect-mission-fail', text: '任务失败，受到责罚', wheelLabel: '任务失败', weight: 30, effects: [fx.advanceHumanTime(1), fx.setFlag('sect-disgrace', true)] }),
    ],
  }),

  makeEvent({
    id: 'qc-sect-competition',
    title: '宗门大比',
    description: '一年一度的宗门大比开始了，你将代表自己的一脉出战。',
    category: 'sect',
    oneShot: true,
    realmRange: [1, 5],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'qc-sect-comp-win', text: '一举夺魁，名震宗门', wheelLabel: '夺魁', weight: 50, effects: [fx.addTitle('sect-champion'), fx.addSpiritStones(200), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'qc-sect-comp-top3', text: '进入前三，受长老赏识', wheelLabel: '前三', weight: 80, effects: [fx.addSpiritStones(100), fx.changeCultivationProgress(20), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'qc-sect-comp-normal', text: '表现平平，未能进入前十', wheelLabel: '表现平平', weight: 100, effects: [fx.addSpiritStones(20), fx.changeCultivationProgress(5)] }),
      makeResult({ id: 'qc-sect-comp-fail', text: '首轮落败，颜面尽失', wheelLabel: '首轮落败', weight: 30, effects: [fx.setFlag('sect-disgrace', true)] }),
    ],
  }),

  // === 突破事件 ===
  makeEvent({
    id: 'qc-breakthrough',
    title: '境界突破',
    description: '修为已圆满，是时候尝试突破到下一境界了。',
    category: 'qi-condensation',
    realmRange: [1, 7],
    triggerConditions: [cond.hasFlag('cultivationStarted'), cond.progressAtLeast(100)],
    results: [
      makeResult({ id: 'qc-breakthrough-success', text: '突破成功！修为大进', wheelLabel: '突破成功', weight: 100, effects: [fx.changeRealm(1), fx.clearBreakthroughFail(), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'qc-breakthrough-fail', text: '突破失败，灵力反噬', wheelLabel: '突破失败', weight: 30, effects: [fx.changeCultivationProgress(-20), fx.advanceHumanTime(1), fx.setFlag('breakthrough-fail', true)] }),
      makeResult({ id: 'qc-breakthrough-deviation', text: '突破时走火入魔', wheelLabel: '走火入魔', weight: 10, effects: [fx.changeCultivationProgress(-30), fx.advanceHumanTime(2), fx.setFlag('deviation', true)], riskLevel: 'risky' }),
    ],
  }),

  // === 天赋觉醒 ===
  makeEvent({
    id: 'qc-talent-awaken',
    title: '天赋觉醒',
    description: '在修炼中，你体内某种沉睡的天赋即将觉醒。',
    category: 'talent',
    oneShot: true,
    realmRange: [1, 5],
    triggerConditions: [cond.lacksFlag('talentAwakened')],
    results: [
      makeResult({ id: 'qc-talent-sharp-mind', text: '心思敏捷 - 悟性提升', wheelLabel: '心思敏捷', weight: 100, effects: [fx.addTalent({ talentId: 'sharp-mind' }), fx.setFlag('talentAwakened', true)] }),
      makeResult({ id: 'qc-talent-strong-body', text: '体魄强健 - 肉身增强', wheelLabel: '体魄强健', weight: 100, effects: [fx.addTalent({ talentId: 'strong-body' }), fx.setFlag('talentAwakened', true)] }),
      makeResult({ id: 'qc-talent-lucky-star', text: '吉星高照 - 运势提升', wheelLabel: '吉星高照', weight: 60, effects: [fx.addTalent({ talentId: 'lucky-star' }), fx.setFlag('talentAwakened', true)] }),
      makeResult({ id: 'qc-talent-prodigy', text: '绝世奇才 - 万年难遇的天才', wheelLabel: '绝世奇才', weight: 10, effects: [fx.addTalent({ talentId: 'prodigy' }), fx.setFlag('talentAwakened', true)] }),
      makeResult({ id: 'qc-talent-sword-genius', text: '剑道奇才 - 剑法天赋异禀', wheelLabel: '剑道奇才', weight: 20, effects: [fx.addTalent({ talentId: 'sword-genius' }), fx.setFlag('talentAwakened', true)] }),
      makeResult({ id: 'qc-talent-alchemy', text: '炼丹天赋 - 炼丹天赋异禀', wheelLabel: '炼丹天赋', weight: 20, effects: [fx.addTalent({ talentId: 'alchemy-talent' }), fx.setFlag('talentAwakened', true)] }),
    ],
  }),

  // === 心境事件 ===
  makeEvent({
    id: 'qc-heart-demon',
    title: '心魔初现',
    description: '修炼过快，心境不稳，心魔开始侵扰你的神智。',
    category: 'karma',
    realmRange: [2, 8],
    triggerConditions: [cond.lacksFlag('heartDemonResolved')],
    results: [
      makeResult({ id: 'qc-heart-demon-overcome', text: '以坚定意志压制心魔', wheelLabel: '压制心魔', weight: 80, effects: [fx.addTrait('iron-will'), fx.setFlag('heartDemonResolved', true), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'qc-heart-demon-struggle', text: '与心魔苦战，勉强驱除', wheelLabel: '勉强驱除', weight: 50, effects: [fx.advanceHumanTime(1), fx.setFlag('heartDemonResolved', true), fx.changeCultivationProgress(-5)] }),
      makeResult({ id: 'qc-heart-demon-lose', text: '为心魔所控，修为倒退', wheelLabel: '心魔所控', weight: 15, effects: [fx.changeRealm(-1), fx.setFlag('heartDemonResolved', true)], riskLevel: 'risky' }),
    ],
  }),

  // === 道侣事件 ===
  makeEvent({
    id: 'qc-meet-companion',
    title: '邂逅道侣',
    description: '在一次外出时，你遇到了一位同样在修仙之路上求索的修士，似有缘分。',
    category: 'romance',
    oneShot: true,
    realmRange: [1, 6],
    triggerConditions: [cond.lacksFlag('metCompanion')],
    results: [
      makeResult({ id: 'qc-companion-female', text: '邂逅一位女修，志同道合', wheelLabel: '邂逅女修', weight: 100, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion')] }),
      makeResult({ id: 'qc-companion-male', text: '邂逅一位男修，志同道合', wheelLabel: '邂逅男修', weight: 100, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion')] }),
      makeResult({ id: 'qc-companion-none', text: '虽有缘分，但未结道侣', wheelLabel: '擦肩而过', weight: 80, effects: [fx.setFlag('metCompanion', true)] }),
    ],
  }),
];
