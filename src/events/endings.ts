// src/events/endings.ts
// 结局事件 - 需要满足特定条件才会触发

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const ENDING_EVENTS: GameEvent[] = [
  // === 死亡结局 ===
  makeEvent({
    id: 'ed-death-old-age',
    title: '寿元耗尽',
    description: '你的寿元已尽，未能突破到下一个境界。',
    category: 'ending',
    oneShot: true,
    minAge: 80,
    realmRange: [1, 7],
    triggerConditions: [cond.lacksFlag('aged-out'), cond.lacksFlag('cultivationStarted')],
    results: [
      makeResult({
        id: 'ed-old-age-death',
        text: '寿元耗尽，坐化于洞府之中',
        wheelLabel: '寿元耗尽',
        weight: 100,
        effects: [fx.death('寿元耗尽'), fx.ending('death-old-age', '寿元耗尽', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  makeEvent({
    id: 'ed-death-old-age-cultivator',
    title: '寿元耗尽',
    description: '你的寿元将尽，需要尽快突破，否则将坐化于此。',
    category: 'ending',
    oneShot: true,
    minAge: 200,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('aged-out'), cond.hasFlag('cultivationStarted')],
    results: [
      makeResult({
        id: 'ed-old-age-cultivator-death',
        text: '未能及时突破，寿元耗尽，坐化于洞府之中',
        wheelLabel: '寿元耗尽',
        weight: 30,
        effects: [fx.death('寿元耗尽'), fx.ending('death-old-age', '寿元耗尽', 'death')],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ed-old-age-cultivator-breakthrough',
        text: '危急关头强行突破成功',
        wheelLabel: '强行突破',
        weight: 70,
        effects: [fx.changeRealm(1), fx.setFlag('aged-out', true), fx.advanceHumanTime(1)],
      }),
    ],
  }),

  makeEvent({
    id: 'ed-death-deviation',
    title: '走火入魔',
    description: '修炼过度，你感到灵力逆行，神智开始模糊。',
    category: 'ending',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('deviation')],
    results: [
      makeResult({
        id: 'ed-deviation-death',
        text: '走火入魔，自爆而亡',
        wheelLabel: '走火入魔',
        weight: 30,
        effects: [fx.death('走火入魔'), fx.ending('death-cultivation-deviation', '走火入魔', 'death')],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ed-deviation-survive',
        text: '勉强压制，但修为大跌',
        wheelLabel: '勉强压制',
        weight: 70,
        effects: [fx.changeCultivationProgress(-30), fx.clearFlag('deviation')],
      }),
    ],
  }),

  makeEvent({
    id: 'ed-death-heart-demon',
    title: '心魔劫',
    description: '心魔彻底控制了你的元神，你已无法自拔。',
    category: 'ending',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('heart-demon-risk')],
    results: [
      makeResult({
        id: 'ed-heart-demon-death',
        text: '心魔入侵，神智崩溃',
        wheelLabel: '心魔入侵',
        weight: 30,
        effects: [fx.death('心魔入侵'), fx.ending('death-heart-demon', '心魔劫', 'death')],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ed-heart-demon-overcome',
        text: '以坚定意志战胜心魔',
        wheelLabel: '战胜心魔',
        weight: 50,
        effects: [fx.clearFlag('heart-demon-risk'), fx.addTalent({ talentId: 'iron-will' }), fx.changeCultivationProgress(30)],
      }),
    ],
  }),

  makeEvent({
    id: 'ed-death-cultivation-accident',
    title: '修炼意外',
    description: '修炼中遭遇意外，灵力失控。',
    category: 'ending',
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('severelyInjured')],
    results: [
      makeResult({
        id: 'ed-accident-death',
        text: '伤势过重，肉身崩溃',
        wheelLabel: '肉身崩溃',
        weight: 20,
        effects: [fx.death('伤重不治'), fx.ending('death-cultivation-deviation', '修炼意外', 'death')],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ed-accident-survive',
        text: '侥幸存活，重伤静养',
        wheelLabel: '侥幸存活',
        weight: 80,
        effects: [fx.clearFlag('severelyInjured'), fx.advanceHumanTime(3)],
      }),
    ],
  }),

  // === 隐居结局 ===
  makeEvent({
    id: 'ed-seclusion-mortal',
    title: '归隐凡尘',
    description: '看破红尘，你决定归隐凡尘，不再修炼。',
    category: 'ending',
    oneShot: true,
    minAge: 100,
    realmRange: [4, 9],
    triggerConditions: [cond.lacksFlag('seclusion-decision')],
    results: [
      makeResult({
        id: 'ed-seclusion-mortal-yes',
        text: '归隐凡尘，逍遥一生',
        wheelLabel: '归隐凡尘',
        weight: 20,
        effects: [fx.ending('seclusion-mortal', '隐居凡尘', 'seclusion'), fx.setFlag('seclusion-decision', true)],
      }),
      makeResult({
        id: 'ed-seclusion-mortal-no',
        text: '不甘心，继续修炼',
        wheelLabel: '继续修炼',
        weight: 100,
        effects: [fx.setFlag('seclusion-decision', true), fx.changeCultivationProgress(20)],
      }),
    ],
  }),

  makeEvent({
    id: 'ed-seclusion-couple',
    title: '与道侣归隐',
    description: '与道侣一起归隐山林，从此不问世事。',
    category: 'ending',
    oneShot: true,
    minAge: 100,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('seclusion-couple-decision')],
    results: [
      makeResult({
        id: 'ed-seclusion-couple-yes',
        text: '与道侣归隐，逍遥天地',
        wheelLabel: '与道侣归隐',
        weight: 30,
        effects: [fx.ending('seclusion-couple', '与道侣双修', 'seclusion'), fx.setFlag('seclusion-couple-decision', true)],
      }),
      makeResult({
        id: 'ed-seclusion-couple-no',
        text: '道侣不同意，继续修炼',
        wheelLabel: '继续修炼',
        weight: 80,
        effects: [fx.setFlag('seclusion-couple-decision', true), fx.changeCultivationProgress(20)],
      }),
    ],
  }),

  // === 堕落结局 ===
  makeEvent({
    id: 'ed-corruption-demon',
    title: '堕入魔道',
    description: '心魔入主，你开始堕入魔道，行事愈发偏激。',
    category: 'ending',
    oneShot: true,
    minAge: 50,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('heart-demon-risk'), cond.factionIsNot('demonic')],
    results: [
      makeResult({
        id: 'ed-corruption-yes',
        text: '彻底堕入魔道',
        wheelLabel: '堕入魔道',
        weight: 20,
        effects: [fx.setFaction({ faction: 'demonic' }), fx.addTrait('corrupted'), fx.ending('corruption-demon', '堕入魔道', 'corruption'), fx.setFlag('corrupted', true)],
      }),
      makeResult({
        id: 'ed-corruption-resist',
        text: '强忍心魔，但心境受损',
        wheelLabel: '强忍心魔',
        weight: 80,
        effects: [fx.clearFlag('heart-demon-risk'), fx.changeCultivationProgress(-20)],
      }),
    ],
  }),

  // === 传说结局 ===
  makeEvent({
    id: 'ed-legendary-ancestor',
    title: '一代宗师',
    description: '修为有成，你考虑开宗立派，传承道统。',
    category: 'ending',
    oneShot: true,
    minAge: 200,
    realmRange: [6, 9],
    triggerConditions: [cond.lacksFlag('ancestor-decision'), cond.lacksFlag('sectDecision')],
    results: [
      makeResult({
        id: 'ed-ancestor-yes',
        text: '开宗立派，成为一代宗师',
        wheelLabel: '开宗立派',
        weight: 30,
        effects: [fx.addTitle('sect-founder'), fx.setFlag('ancestor-decision', true), fx.ending('legendary-ancient-ancestor', '一代宗师', 'legendary')],
      }),
      makeResult({
        id: 'ed-ancestor-no',
        text: '专心修炼，不问世事',
        wheelLabel: '专心修炼',
        weight: 100,
        effects: [fx.setFlag('ancestor-decision', true), fx.changeCultivationProgress(30)],
      }),
    ],
  }),

  makeEvent({
    id: 'ed-legendary-dominator',
    title: '威震一方',
    description: '你的修为已可威震一方，成为霸主。',
    category: 'ending',
    oneShot: true,
    minAge: 300,
    realmRange: [7, 9],
    triggerConditions: [cond.lacksFlag('dominator-decision')],
    results: [
      makeResult({
        id: 'ed-dominator-yes',
        text: '成为一方霸主',
        wheelLabel: '一方霸主',
        weight: 30,
        effects: [fx.addTitle('realm-dominator'), fx.setFlag('dominator-decision', true), fx.ending('legendary-realm-dominator', '威震一方', 'legendary')],
      }),
      makeResult({
        id: 'ed-dominator-no',
        text: '专心修炼',
        wheelLabel: '专心修炼',
        weight: 100,
        effects: [fx.setFlag('dominator-decision', true), fx.changeCultivationProgress(30)],
      }),
    ],
  }),

  // === 转世结局 ===
  makeEvent({
    id: 'ed-reincarnation',
    title: '元神转世',
    description: '肉身陨落，元神出窍，可以转世重生。',
    category: 'ending',
    oneShot: true,
    minAge: 100,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('severelyInjured'), cond.hasFlag('cultivationStarted')],
    results: [
      makeResult({
        id: 'ed-reincarnation-success',
        text: '元神转世，将开始新的一生',
        wheelLabel: '元神转世',
        weight: 20,
        effects: [fx.ending('reincarnation-rebirth', '转世重生', 'reincarnation')],
      }),
      makeResult({
        id: 'ed-reincarnation-fail',
        text: '元神消散，魂飞魄散',
        wheelLabel: '魂飞魄散',
        weight: 30,
        effects: [fx.death('元神消散')],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ed-reincarnation-recover',
        text: '重伤恢复，继续修炼',
        wheelLabel: '重伤恢复',
        weight: 50,
        effects: [fx.clearFlag('severelyInjured'), fx.advanceHumanTime(5)],
      }),
    ],
  }),
];
