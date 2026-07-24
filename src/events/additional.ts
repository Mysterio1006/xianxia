// src/events/additional.ts
// 额外事件 - 大量补充事件以丰富游戏体验

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const ADDITIONAL_EVENTS: GameEvent[] = [
  // ============== 凡间事件 ==============
  makeEvent({
    id: 'ad-mortal-village',
    title: '凡人村落',
    description: '你路过一个凡人村落，村民热情款待。',
    category: 'special',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'ad-village-rest', text: '在村落休息，恢复体力', wheelLabel: '休整', weight: 100, effects: [fx.advanceHumanTime(1), fx.clearFlag('injured')] }),
      makeResult({ id: 'ad-village-teach', text: '传授村民简单武学', wheelLabel: '传授武学', weight: 60, effects: [fx.addTrait('righteous-act'), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'ad-village-disciple', text: '收一名凡人孩童为徒', wheelLabel: '收徒', weight: 30, effects: [fx.setFlag('hasMortalDisciple', true), fx.addTrait('has-disciple')] }),
    ],
  }),

  makeEvent({
    id: 'ad-mortal-kingdom',
    title: '凡人王国',
    description: '你来到一个凡人王国，国王邀请你入宫。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'ad-kingdom-advisor', text: '成为国师，受万人敬仰', wheelLabel: '成为国师', weight: 60, effects: [fx.addTitle('national-teacher'), fx.addSpiritStones(500), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'ad-kingdom-reject', text: '婉拒邀请', wheelLabel: '婉拒', weight: 80, effects: [fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'ad-kingdom-conflict', text: '与宫廷修士发生冲突', wheelLabel: '发生冲突', weight: 30, effects: [fx.setFlag('injured', true), fx.addSpiritStones(100)] }),
    ],
  }),

  makeEvent({
    id: 'ad-mortal-war',
    title: '凡间战争',
    description: '凡间两个王国爆发战争，万民涂炭。',
    category: 'karma',
    oneShot: true,
    realmRange: [2, 6],
    triggerConditions: [cond.lacksFlag('mortalWarResolved')],
    results: [
      makeResult({ id: 'ad-war-stop', text: '出手阻止战争', wheelLabel: '阻止战争', weight: 50, effects: [fx.addTitle('peacemaker'), fx.addTrait('righteous-act'), fx.changeCultivationProgress(30), fx.setFlag('mortalWarResolved', true)] }),
      makeResult({ id: 'ad-war-help', text: '帮助一方获胜', wheelLabel: '帮助一方', weight: 50, effects: [fx.addSpiritStones(300), fx.addTrait('warlike'), fx.setFlag('mortalWarResolved', true)] }),
      makeResult({ id: 'ad-war-ignore', text: '视而不见', wheelLabel: '视而不见', weight: 80, effects: [fx.setFlag('mortalWarResolved', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // ============== 修炼资源事件 ==============
  makeEvent({
    id: 'ad-mine-discovery',
    title: '矿脉发现',
    description: '你发现一处灵石矿脉，可以开采灵石。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'ad-mine-small', text: '小型矿脉，开采得灵石', wheelLabel: '小型矿脉', weight: 80, effects: [fx.addSpiritStones(300)] }),
      makeResult({ id: 'ad-mine-large', text: '大型矿脉，灵石丰富', wheelLabel: '大型矿脉', weight: 30, effects: [fx.addSpiritStones(1000), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'ad-mine-contested', text: '矿脉已被占据，发生冲突', wheelLabel: '发生冲突', weight: 30, effects: [fx.setFlag('injured', true), fx.addSpiritStones(100)] }),
    ],
  }),

  makeEvent({
    id: 'ad-herb-garden',
    title: '灵药园',
    description: '你开辟了一处灵药园，可以种植灵药。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.hasFlag('hasCave'), cond.lacksFlag('hasHerbGarden')],
    results: [
      makeResult({ id: 'ad-garden-success', text: '灵药园建成，收获灵药', wheelLabel: '灵药园建成', weight: 80, effects: [fx.setFlag('hasHerbGarden', true), fx.addHerb('garden-herb'), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'ad-garden-fail', text: '灵药园被妖兽破坏', wheelLabel: '被破坏', weight: 30, effects: [fx.setFlag('hasHerbGarden', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // ============== 战斗事件 ==============
  makeEvent({
    id: 'ad-ambush',
    title: '遭遇埋伏',
    description: '在一处山道上，你遭遇数名修士埋伏。',
    category: 'combat',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'ad-ambush-win', text: '击退埋伏者', wheelLabel: '击退埋伏', weight: 60, effects: [fx.addSpiritStones(100), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'ad-ambush-flee', text: '不敌逃走', wheelLabel: '不敌逃走', weight: 40, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'ad-ambush-lose', text: '被埋伏者击杀', wheelLabel: '陨落', weight: 15, effects: [fx.death('被埋伏击杀')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'ad-rival-duel',
    title: '同辈切磋',
    description: '一位同辈修士向你发起切磋邀请。',
    category: 'combat',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'ad-duel-win', text: '切磋取胜，感悟战斗技巧', wheelLabel: '切磋取胜', weight: 60, effects: [fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'ad-duel-lose', text: '切磋失败，但有所得', wheelLabel: '切磋失败', weight: 50, effects: [fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'ad-duel-tie', text: '战成平手', wheelLabel: '战成平手', weight: 50, effects: [fx.changeCultivationProgress(15)] }),
    ],
  }),

  makeEvent({
    id: 'ad-bandit-king',
    title: '盗匪之王',
    description: '一方盗匪头目自封为王，劫掠修仙者。',
    category: 'combat',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'ad-bandit-kill', text: '击杀盗匪王', wheelLabel: '击杀盗匪王', weight: 60, effects: [fx.addTitle('bandit-slayer'), fx.addSpiritStones(300), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'ad-bandit-join', text: '加入盗匪，分享赃物', wheelLabel: '加入盗匪', weight: 30, effects: [fx.addSpiritStones(500), fx.addTrait('evil-act'), fx.setFaction({ faction: 'demonic' })] }),
      makeResult({ id: 'ad-bandit-lose', text: '不敌盗匪王', wheelLabel: '不敌', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // ============== 法宝事件 ==============
  makeEvent({
    id: 'ad-artifact-upgrade',
    title: '法宝升阶',
    description: '你的法宝可以尝试升阶，威力大增。',
    category: 'artifact',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('refinedArtifact')],
    results: [
      makeResult({ id: 'ad-upgrade-success', text: '法宝升阶成功', wheelLabel: '升阶成功', weight: 60, effects: [fx.refineArtifact('weapon', true), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'ad-upgrade-fail', text: '升阶失败，法宝受损', wheelLabel: '升阶失败', weight: 30, effects: [fx.addSpiritStones(-100)] }),
      makeResult({ id: 'ad-upgrade-destroyed', text: '法宝被毁', wheelLabel: '法宝被毁', weight: 10, effects: [fx.addSpiritStones(-300)] }),
    ],
  }),

  makeEvent({
    id: 'ad-spirit-bone-find',
    title: '获得灵骨',
    description: '在战斗中，你从敌人身上获得了一块灵骨。',
    category: 'artifact',
    oneShot: false,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'ad-bone-weapon', text: '获得攻击灵骨', wheelLabel: '攻击灵骨', weight: 60, effects: [fx.addSpiritBone({ id: 'ad-bone-w', name: '战利品灵骨', slot: 'weapon', years: 2000, skill: '灵骨之力' })] }),
      makeResult({ id: 'ad-bone-armor', text: '获得防御灵骨', wheelLabel: '防御灵骨', weight: 60, effects: [fx.addSpiritBone({ id: 'ad-bone-a', name: '战利品灵骨', slot: 'armor', years: 2000, skill: '灵骨护体' })] }),
      makeResult({ id: 'ad-bone-fail', text: '敌人逃走', wheelLabel: '敌人逃走', weight: 30, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  // ============== 丹药事件 ==============
  makeEvent({
    id: 'ad-pill-recipe',
    title: '丹方获得',
    description: '你获得了一份古丹方，可以炼制稀有丹药。',
    category: 'alchemy',
    oneShot: true,
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'ad-recipe-learn', text: '学会炼制新丹药', wheelLabel: '学会丹方', weight: 80, effects: [fx.addPill('rare-pill'), fx.addTalent({ talentId: 'alchemy-talent' })] }),
      makeResult({ id: 'ad-recipe-fail', text: '丹方太过深奥，无法学会', wheelLabel: '无法学会', weight: 30, effects: [fx.changeCultivationProgress(10)] }),
    ],
  }),

  makeEvent({
    id: 'ad-pill-eat',
    title: '服用丹药',
    description: '你尝试服用一颗丹药，提升修为。',
    category: 'alchemy',
    realmRange: [1, 8],
    triggerConditions: [cond.lacksFlag('recentPill')],
    results: [
      makeResult({ id: 'ad-pill-good', text: '丹药生效，修为提升', wheelLabel: '丹药生效', weight: 80, effects: [fx.changeCultivationProgress(30), fx.setFlag('recentPill', true)] }),
      makeResult({ id: 'ad-pill-great', text: '丹药奇效，修为暴涨', wheelLabel: '丹药奇效', weight: 20, effects: [fx.changeCultivationProgress(60), fx.setFlag('recentPill', true)] }),
      makeResult({ id: 'ad-pill-conflict', text: '丹药冲突，灵力逆行', wheelLabel: '丹药冲突', weight: 20, effects: [fx.setFlag('recentPill', true), fx.changeCultivationProgress(-20)], riskLevel: 'risky' }),
    ],
  }),

  // ============== 心境事件 ==============
  makeEvent({
    id: 'ad-epiphany',
    title: '顿悟',
    description: '在某次修炼中，你突然进入顿悟状态。',
    category: 'talent',
    oneShot: false,
    realmRange: [2, 9],
    results: [
      makeResult({ id: 'ad-epiphany-success', text: '顿悟成功，修为大进', wheelLabel: '顿悟成功', weight: 50, effects: [fx.changeCultivationProgress(60), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'ad-epiphany-normal', text: '略有感悟', wheelLabel: '略有感悟', weight: 80, effects: [fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'ad-epiphany-fail', text: '未能进入顿悟', wheelLabel: '未能顿悟', weight: 50, effects: [fx.changeCultivationProgress(5)] }),
    ],
  }),

  makeEvent({
    id: 'ad-heart-demon-tribulation',
    title: '心魔劫',
    description: '你的修为达到瓶颈，心魔降临，考验道心。',
    category: 'karma',
    oneShot: true,
    realmRange: [4, 8],
    triggerConditions: [cond.lacksFlag('heartDemonTribulationResolved')],
    results: [
      makeResult({ id: 'ad-heart-pass', text: '战胜心魔，道心更坚', wheelLabel: '战胜心魔', weight: 60, effects: [fx.addTalent({ talentId: 'iron-will' }), fx.setFlag('heartDemonTribulationResolved', true), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'ad-heart-struggle', text: '与心魔苦战，险胜', wheelLabel: '险胜心魔', weight: 30, effects: [fx.setFlag('heartDemonTribulationResolved', true), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'ad-heart-lose', text: '心魔入侵，堕入魔道', wheelLabel: '堕入魔道', weight: 10, effects: [fx.setFlag('heart-demon-risk', true), fx.setFlag('heartDemonTribulationResolved', true), fx.setFaction({ faction: 'demonic' })], riskLevel: 'risky' }),
    ],
  }),

  // ============== 师徒事件 ==============
  makeEvent({
    id: 'ad-disciple-progress',
    title: '弟子成长',
    description: '你的弟子修炼有成，可以为你做事。',
    category: 'special',
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple')],
    results: [
      makeResult({ id: 'ad-disciple-help', text: '弟子为你寻得宝物', wheelLabel: '弟子献宝', weight: 60, effects: [fx.addArtifact({ artifact: { id: 'disciple-art', name: '弟子所献', grade: 'treasure', years: 3000, skills: ['灵力'] } })] }),
      makeResult({ id: 'ad-disciple-info', text: '弟子打听到机密消息', wheelLabel: '弟子献策', weight: 60, effects: [fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'ad-disciple-conflict', text: '弟子惹来麻烦', wheelLabel: '弟子惹祸', weight: 30, effects: [fx.setFlag('hasEnemy', true)] }),
    ],
  }),

  // ============== 妖兽路线补充 ==============
  makeEvent({
    id: 'ad-beast-king',
    title: '妖兽之王',
    description: '你已成为一方妖兽之王，统御群妖。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(50000), cond.lacksFlag('beastKing')],
    results: [
      makeResult({ id: 'ad-beast-king-yes', text: '成为妖兽之王', wheelLabel: '妖兽之王', weight: 60, effects: [fx.addTitle('beast-king'), fx.setFlag('beastKing', true), fx.changeBeastYears(50000)] }),
      makeResult({ id: 'ad-beast-king-no', text: '专心修炼', wheelLabel: '专心修炼', weight: 80, effects: [fx.setFlag('beastKing', true), fx.changeBeastYears(30000)] }),
    ],
  }),

  makeEvent({
    id: 'ad-beast-territory',
    title: '扩张领地',
    description: '你的妖兽领地可以扩张，吞噬更多资源。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({ id: 'ad-territory-success', text: '扩张成功，获得资源', wheelLabel: '扩张成功', weight: 60, effects: [fx.changeBeastYears(200), fx.addSpiritStones(50)] }),
      makeResult({ id: 'ad-territory-fail', text: '扩张失败，被击退', wheelLabel: '扩张失败', weight: 30, effects: [fx.setFlag('injured', true)] }),
      makeResult({ id: 'ad-territory-death', text: '陨落于扩张', wheelLabel: '陨落', weight: 10, effects: [fx.death('陨落于领地扩张')], riskLevel: 'deadly' }),
    ],
  }),

  // ============== 多重修炼 ==============
  makeEvent({
    id: 'ad-dual-cultivation',
    title: '双修之道',
    description: '与道侣双修，可大幅提升修为。',
    category: 'romance',
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'ad-dual-success', text: '双修顺利，修为大进', wheelLabel: '双修顺利', weight: 80, effects: [fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'ad-dual-backfire', text: '双修出岔，灵力逆行', wheelLabel: '双修出岔', weight: 20, effects: [fx.changeCultivationProgress(-20), fx.setFlag('injured', true)], riskLevel: 'risky' }),
    ],
  }),

  // ============== 天劫事件 ==============
  makeEvent({
    id: 'ad-mini-tribulation',
    title: '小天劫',
    description: '修炼过快，引来小天劫。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('miniTribulationResolved')],
    results: [
      makeResult({ id: 'ad-mini-trib-pass', text: '渡过小天劫，修为提升', wheelLabel: '渡过小天劫', weight: 70, effects: [fx.setFlag('miniTribulationResolved', true), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'iron-will' })] }),
      makeResult({ id: 'ad-mini-trib-fail', text: '小天劫失败，重伤', wheelLabel: '小天劫失败', weight: 30, effects: [fx.setFlag('miniTribulationResolved', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // ============== 散修事件 ==============
  makeEvent({
    id: 'ad-wild-trader',
    title: '散修交易',
    description: '路遇一名散修，想要与你交易。',
    category: 'wild',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'ad-wild-trade', text: '公平交易', wheelLabel: '公平交易', weight: 80, effects: [fx.addHerb('trade-herb'), fx.addSpiritStones(-50)] }),
      makeResult({ id: 'ad-wild-scam', text: '被欺骗', wheelLabel: '被欺骗', weight: 30, effects: [fx.addSpiritStones(-100)] }),
      makeResult({ id: 'ad-wild-fight', text: '发生冲突', wheelLabel: '发生冲突', weight: 20, effects: [fx.setFlag('injured', true), fx.addSpiritStones(50)] }),
    ],
  }),

  makeEvent({
    id: 'ad-wild-info',
    title: '散修情报',
    description: '一名散修向你出售情报。',
    category: 'wild',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'ad-info-treasure', text: '获得宝物情报', wheelLabel: '宝物情报', weight: 60, effects: [fx.addSpiritStones(-50), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'ad-info-enemy', text: '获得仇敌情报', wheelLabel: '仇敌情报', weight: 30, effects: [fx.addSpiritStones(-50), fx.setFlag('hasEnemy', true)] }),
      makeResult({ id: 'ad-info-fake', text: '情报是假的', wheelLabel: '假情报', weight: 30, effects: [fx.addSpiritStones(-50)] }),
    ],
  }),

  // ============== 灵根异变 ==============
  makeEvent({
    id: 'ad-root-mutation',
    title: '灵根异变',
    description: '你的灵根发生了异变，可能变得更纯或更杂。',
    category: 'talent',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('rootMutated'), cond.lacksFlag('isChaosRoot')],
    results: [
      makeResult({ id: 'ad-mutate-better', text: '灵根变得更纯', wheelLabel: '灵根变纯', weight: 30, effects: [fx.setSpiritualRoot({ root: '雷火变异灵根' }), fx.setFlag('rootMutated', true), fx.addTalent({ talentId: 'spirit-root-mutation' })] }),
      makeResult({ id: 'ad-mutate-worse', text: '灵根变得更杂', wheelLabel: '灵根变杂', weight: 30, effects: [fx.setSpiritualRoot({ root: '五行杂灵根' }), fx.setFlag('rootMutated', true)], riskLevel: 'risky' }),
      makeResult({ id: 'ad-mutate-stable', text: '灵根保持稳定', wheelLabel: '灵根稳定', weight: 50, effects: [fx.setFlag('rootMutated', true), fx.changeCultivationProgress(15)] }),
    ],
  }),

  // ============== 仙界事件 ==============
  makeEvent({
    id: 'ad-immortal-friend',
    title: '结识仙友',
    description: '在仙界你结识了一位仙友。',
    category: 'true-immortal',
    oneShot: true,
    realmRange: [9, 11],
    triggerConditions: [cond.lacksFlag('immortalFriend')],
    results: [
      makeResult({ id: 'ad-ifriend-cooperate', text: '与仙友合作，共同修炼', wheelLabel: '仙友合作', weight: 80, effects: [fx.setFlag('immortalFriend', true), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'ad-ifriend-betray', text: '仙友背叛，重伤逃走', wheelLabel: '仙友背叛', weight: 30, effects: [fx.setFlag('immortalFriend', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(10)] }),
    ],
  }),

  makeEvent({
    id: 'ad-immortal-resource',
    title: '仙界资源',
    description: '在仙界你发现了一处仙界资源点。',
    category: 'true-immortal',
    oneShot: true,
    realmRange: [9, 11],
    results: [
      makeResult({ id: 'ad-iresource-cultivate', text: '在资源点修炼', wheelLabel: '资源点修炼', weight: 80, effects: [fx.changeCultivationProgress(60), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'ad-iresource-mine', text: '开采仙石', wheelLabel: '开采仙石', weight: 60, effects: [fx.addSpiritStones(2000)] }),
      makeResult({ id: 'ad-iresource-contested', text: '资源点有争夺', wheelLabel: '资源争夺', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.addSpiritStones(500)] }),
    ],
  }),

  makeEvent({
    id: 'ad-immortal-breakthrough',
    title: '仙界突破',
    description: '在仙界，你的修为可以继续突破。',
    category: 'true-immortal',
    oneShot: true,
    realmRange: [9, 11],
    results: [
      makeResult({ id: 'ad-ibreakthrough-success', text: '突破成功，仙力大进', wheelLabel: '突破成功', weight: 80, effects: [fx.changeRealm(1), fx.advanceHumanTime(30)] }),
      makeResult({ id: 'ad-ibreakthrough-fail', text: '突破失败', wheelLabel: '突破失败', weight: 30, effects: [fx.changeCultivationProgress(-30), fx.advanceHumanTime(30)] }),
    ],
  }),
];
