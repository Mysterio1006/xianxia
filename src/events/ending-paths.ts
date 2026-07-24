// src/events/ending-paths.ts
// 新结局路径事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const ENDING_PATHS_EVENTS: GameEvent[] = [
  // === 隐居深山 ===
  makeEvent({
    id: 'ep-hermit-1',
    title: '归隐深山',
    description: '历经修仙路上的尔虞我诈，你心生倦意，决定归隐深山，远离尘嚣。',
    category: 'ending',
    oneShot: true,
    minAge: 120,
    realmRange: [4, 9],
    triggerConditions: [cond.lacksFlag('ep-hermit-decision')],
    results: [
      makeResult({
        id: 'ep-hermit-1-seclude',
        text: '结庐深山，与天地为伴',
        wheelLabel: '归隐深山',
        weight: 25,
        effects: [
          fx.setFlag('ep-hermit-decision', true),
          fx.ending('seclusion-mountain-hermit', '隐居深山', 'seclusion'),
        ],
        riskLevel: 'safe',
      }),
      makeResult({
        id: 'ep-hermit-1-continue',
        text: '仙道未成，岂能轻言放弃',
        wheelLabel: '继续修炼',
        weight: 75,
        effects: [
          fx.setFlag('ep-hermit-decision', true),
          fx.changeCultivationProgress(20),
        ],
      }),
    ],
  }),

  // === 入世为帝 ===
  makeEvent({
    id: 'ep-emperor-1',
    title: '凡间帝业',
    description: '修为有成，凡间王朝恳请你的支持。你可入世为帝，建立万世基业。',
    category: 'ending',
    oneShot: true,
    minAge: 100,
    realmRange: [5, 9],
    triggerConditions: [
      cond.lacksFlag('ep-emperor-decision'),
      cond.hasFlag('cultivationStarted'),
    ],
    results: [
      makeResult({
        id: 'ep-emperor-1-accept',
        text: '入世为帝，建立不朽王朝',
        wheelLabel: '入世为帝',
        weight: 25,
        effects: [
          fx.setFlag('ep-emperor-decision', true),
          fx.addTitle('mortal-emperor'),
          fx.addReputation(1000),
          fx.ending('legendary-mortal-emperor', '入世为帝', 'legendary'),
        ],
      }),
      makeResult({
        id: 'ep-emperor-1-refuse',
        text: '修仙之人不染凡尘',
        wheelLabel: '婉拒王朝',
        weight: 75,
        effects: [
          fx.setFlag('ep-emperor-decision', true),
          fx.changeCultivationProgress(30),
          fx.addReputation(100),
        ],
      }),
    ],
  }),

  // === 散游天下 ===
  makeEvent({
    id: 'ep-wander-1',
    title: '散游天下',
    description: '你厌倦了宗门纷争，决定散游天下，以天地为家，逍遥度日。',
    category: 'ending',
    oneShot: true,
    minAge: 150,
    realmRange: [4, 9],
    triggerConditions: [cond.lacksFlag('ep-wander-decision')],
    results: [
      makeResult({
        id: 'ep-wander-1-accept',
        text: '一壶酒，一柄剑，四海为家',
        wheelLabel: '散游天下',
        weight: 25,
        effects: [
          fx.setFlag('ep-wander-decision', true),
          fx.ending('seclusion-wandering-cultivator', '散游天下', 'seclusion'),
        ],
      }),
      makeResult({
        id: 'ep-wander-1-refuse',
        text: '心有所系，暂不远行',
        wheelLabel: '继续修炼',
        weight: 75,
        effects: [
          fx.setFlag('ep-wander-decision', true),
          fx.changeCultivationProgress(15),
        ],
      }),
    ],
  }),

  // === 化身天道 ===
  makeEvent({
    id: 'ep-heavenly-dao-1',
    title: '天道之契',
    description: '修为已至大乘圆满，你感应到天道虚位以待，可舍弃自我，化身天道，永镇寰宇。',
    category: 'special',
    oneShot: true,
    minAge: 1000,
    realmRange: [9, 11],
    triggerConditions: [
      cond.lacksFlag('ep-heavenly-dao-decision'),
      cond.hasAnyDomain(),
    ],
    results: [
      makeResult({
        id: 'ep-heavenly-dao-1-merge',
        text: '舍弃自我，化身天道',
        wheelLabel: '化身天道',
        weight: 15,
        effects: [
          fx.setFlag('ep-heavenly-dao-decision', true),
          fx.ending('transcend-heavenly-dao', '化身天道', 'transcend'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-heavenly-dao-1-refuse',
        text: '我命由我，不由天',
        wheelLabel: '保留自我',
        weight: 85,
        effects: [
          fx.setFlag('ep-heavenly-dao-decision', true),
          fx.changeCultivationProgress(40),
          fx.addKarma(50),
        ],
      }),
    ],
  }),

  // === 转世重修 ===
  makeEvent({
    id: 'ep-reincarnation-1',
    title: '元神抉择',
    description: '飞升劫难将临，你面前有两条路：以元神转世重修，或拼死一搏飞升。',
    category: 'ending',
    oneShot: true,
    minAge: 500,
    realmRange: [8, 10],
    triggerConditions: [cond.lacksFlag('ep-reincarnation-decision')],
    results: [
      makeResult({
        id: 'ep-reincarnation-1-fail',
        text: '飞升失败，元神转世重修',
        wheelLabel: '飞升失败转世',
        weight: 20,
        effects: [
          fx.setFlag('ep-reincarnation-decision', true),
          fx.ending('reincarnation-failed-ascension', '飞升失败转世', 'reincarnation'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-reincarnation-1-choice',
        text: '主动选择转世，求来世更进',
        wheelLabel: '主动转世',
        weight: 15,
        effects: [
          fx.setFlag('ep-reincarnation-decision', true),
          fx.ending('reincarnation-voluntary', '转世重修', 'reincarnation'),
        ],
      }),
      makeResult({
        id: 'ep-reincarnation-1-fight',
        text: '拼死一搏，强行飞升',
        wheelLabel: '强行飞升',
        weight: 65,
        effects: [
          fx.setFlag('ep-reincarnation-decision', true),
          fx.changeRealm(1),
          fx.advanceHumanTime(10),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  // === 魔帝之路 ===
  makeEvent({
    id: 'ep-demonic-emperor-1',
    title: '魔帝之路',
    description: '你已修至魔道巅峰，魔界共主之位虚位以待。继续吞噬魔气，可成魔帝，但将永堕魔道。',
    category: 'ending',
    oneShot: true,
    minAge: 300,
    realmRange: [7, 10],
    triggerConditions: [
      cond.lacksFlag('ep-demonic-emperor-decision'),
      cond.factionIs('demonic'),
    ],
    results: [
      makeResult({
        id: 'ep-demonic-emperor-1-ascend',
        text: '吞噬万魔，登临魔帝之位',
        wheelLabel: '魔帝登位',
        weight: 25,
        effects: [
          fx.setFlag('ep-demonic-emperor-decision', true),
          fx.addTitle('demonic-emperor'),
          fx.addKarma(-500),
          fx.addReputation(-1000),
          fx.ending('corruption-demonic-emperor', '魔帝之路', 'corruption'),
        ],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ep-demonic-emperor-1-resist',
        text: '魔心未泯，悬崖勒马',
        wheelLabel: '悬崖勒马',
        weight: 30,
        effects: [
          fx.setFlag('ep-demonic-emperor-decision', true),
          fx.changeCultivationProgress(20),
          fx.clearNegativeFlags(),
        ],
      }),
      makeResult({
        id: 'ep-demonic-emperor-1-continue',
        text: '暂且观望，徐图后计',
        wheelLabel: '徐图后计',
        weight: 45,
        effects: [
          fx.setFlag('ep-demonic-emperor-decision', true),
          fx.changeCultivationProgress(10),
          fx.addKarma(-50),
        ],
      }),
    ],
  }),

  // === 剑道至尊 ===
  makeEvent({
    id: 'ep-sword-master-1',
    title: '剑道至尊',
    description: '你的剑道已臻化境，天下剑修皆尊你为尊。开宗立派，传承剑道？还是化为剑仙，长存天地？',
    category: 'ending',
    oneShot: true,
    minAge: 300,
    realmRange: [7, 10],
    triggerConditions: [
      cond.lacksFlag('ep-sword-master-decision'),
      cond.hasTalent('sword-affinity'),
    ],
    results: [
      makeResult({
        id: 'ep-sword-master-1-legend',
        text: '开宗立派，成就剑道至尊',
        wheelLabel: '剑道至尊',
        weight: 25,
        effects: [
          fx.setFlag('ep-sword-master-decision', true),
          fx.addTitle('sword-ancestor'),
          fx.addReputation(2000),
          fx.ending('legendary-sword-supreme', '剑道至尊', 'legendary'),
        ],
      }),
      makeResult({
        id: 'ep-sword-master-1-immortal',
        text: '以身化剑，成剑仙长生',
        wheelLabel: '化为剑仙',
        weight: 15,
        effects: [
          fx.setFlag('ep-sword-master-decision', true),
          fx.addTitle('sword-immortal'),
          fx.ending('immortal-sword-immortal', '剑仙', 'immortal'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-sword-master-1-continue',
        text: '剑道无穷，继续求索',
        wheelLabel: '继续求索',
        weight: 60,
        effects: [
          fx.setFlag('ep-sword-master-decision', true),
          fx.changeCultivationProgress(30),
        ],
      }),
    ],
  }),

  // === 丹道宗师 ===
  makeEvent({
    id: 'ep-alchemy-master-1',
    title: '丹道宗师',
    description: '你炼丹之术已登峰造极，万丹臣服。开宗立派成丹道宗师？还是炼就九转金丹，飞升仙界？',
    category: 'ending',
    oneShot: true,
    minAge: 250,
    realmRange: [6, 10],
    triggerConditions: [
      cond.lacksFlag('ep-alchemy-master-decision'),
      cond.hasTalent('alchemy-affinity'),
    ],
    results: [
      makeResult({
        id: 'ep-alchemy-master-1-legend',
        text: '开宗立派，成就丹道宗师',
        wheelLabel: '丹道宗师',
        weight: 25,
        effects: [
          fx.setFlag('ep-alchemy-master-decision', true),
          fx.addTitle('alchemy-ancestor'),
          fx.addReputation(1500),
          fx.ending('legendary-alchemy-master', '丹道宗师', 'legendary'),
        ],
      }),
      makeResult({
        id: 'ep-alchemy-master-1-ascend',
        text: '炼就九转金丹，丹成飞升',
        wheelLabel: '丹成飞升',
        weight: 15,
        effects: [
          fx.setFlag('ep-alchemy-master-decision', true),
          fx.ending('ascension-alchemy', '丹道飞升', 'ascension'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-alchemy-master-1-continue',
        text: '丹道无涯，继续钻研',
        wheelLabel: '继续钻研',
        weight: 60,
        effects: [
          fx.setFlag('ep-alchemy-master-decision', true),
          fx.changeCultivationProgress(25),
        ],
      }),
    ],
  }),

  // === 阵法祖师 ===
  makeEvent({
    id: 'ep-formation-ancestor-1',
    title: '阵法祖师',
    description: '你的阵法之道已超越前人，开宗立派可成阵法祖师，名垂青史。',
    category: 'ending',
    oneShot: true,
    minAge: 250,
    realmRange: [6, 10],
    triggerConditions: [
      cond.lacksFlag('ep-formation-ancestor-decision'),
      cond.hasTalent('formation-affinity'),
    ],
    results: [
      makeResult({
        id: 'ep-formation-ancestor-1-legend',
        text: '开宗立派，成就阵法祖师',
        wheelLabel: '阵法祖师',
        weight: 25,
        effects: [
          fx.setFlag('ep-formation-ancestor-decision', true),
          fx.addTitle('formation-ancestor'),
          fx.addReputation(1500),
          fx.ending('legendary-formation-ancestor', '阵法祖师', 'legendary'),
        ],
      }),
      makeResult({
        id: 'ep-formation-ancestor-1-continue',
        text: '阵道无穷，继续参悟',
        wheelLabel: '继续参悟',
        weight: 75,
        effects: [
          fx.setFlag('ep-formation-ancestor-decision', true),
          fx.changeCultivationProgress(25),
        ],
      }),
    ],
  }),

  // === 炼器大宗 ===
  makeEvent({
    id: 'ep-crafting-grandmaster-1',
    title: '炼器大宗',
    description: '你的炼器之术已冠绝天下，凡器在手皆可化为神器。开宗立派，成炼器大宗？',
    category: 'ending',
    oneShot: true,
    minAge: 250,
    realmRange: [6, 10],
    triggerConditions: [
      cond.lacksFlag('ep-crafting-grandmaster-decision'),
      cond.hasTalent('crafting-affinity'),
    ],
    results: [
      makeResult({
        id: 'ep-crafting-grandmaster-1-legend',
        text: '开宗立派，成就炼器大宗',
        wheelLabel: '炼器大宗',
        weight: 25,
        effects: [
          fx.setFlag('ep-crafting-grandmaster-decision', true),
          fx.addTitle('crafting-grandmaster'),
          fx.addReputation(1500),
          fx.ending('legendary-crafting-grandmaster', '炼器大宗', 'legendary'),
        ],
      }),
      makeResult({
        id: 'ep-crafting-grandmaster-1-continue',
        text: '器道无穷，继续精研',
        wheelLabel: '继续精研',
        weight: 75,
        effects: [
          fx.setFlag('ep-crafting-grandmaster-decision', true),
          fx.changeCultivationProgress(25),
        ],
      }),
    ],
  }),

  // === 万妖之王 ===
  makeEvent({
    id: 'ep-beast-king-1',
    title: '万妖之王',
    description: '你已修成妖族巅峰，万妖臣服。统一妖族，称王万妖？',
    category: 'ending',
    oneShot: true,
    minAge: 500,
    realmRange: [7, 10],
    triggerConditions: [
      cond.lacksFlag('ep-beast-king-decision'),
      cond.isBeastRoute(),
    ],
    results: [
      makeResult({
        id: 'ep-beast-king-1-legend',
        text: '统一妖族，称王万妖',
        wheelLabel: '万妖之王',
        weight: 25,
        effects: [
          fx.setFlag('ep-beast-king-decision', true),
          fx.addTitle('beast-king'),
          fx.addReputation(2000),
          fx.ending('legendary-beast-king', '万妖之王', 'legendary'),
        ],
      }),
      makeResult({
        id: 'ep-beast-king-1-continue',
        text: '妖道漫长，继续修炼',
        wheelLabel: '继续修炼',
        weight: 75,
        effects: [
          fx.setFlag('ep-beast-king-decision', true),
          fx.changeCultivationProgress(30),
        ],
      }),
    ],
  }),

  // === 红尘大梦 ===
  makeEvent({
    id: 'ep-mortal-dream-1',
    title: '红尘大梦',
    description: '一觉醒来，前尘往事恍如大梦一场。是修仙问道，还是入红尘享一世繁华？',
    category: 'ending',
    oneShot: true,
    minAge: 200,
    realmRange: [5, 9],
    triggerConditions: [cond.lacksFlag('ep-mortal-dream-decision')],
    results: [
      makeResult({
        id: 'ep-mortal-dream-1-embrace',
        text: '红尘大梦，纵享一世繁华',
        wheelLabel: '红尘大梦',
        weight: 20,
        effects: [
          fx.setFlag('ep-mortal-dream-decision', true),
          fx.ending('seclusion-mortal-dream', '红尘大梦', 'seclusion'),
        ],
      }),
      makeResult({
        id: 'ep-mortal-dream-1-wake',
        text: '大梦初醒，仙道方是真途',
        wheelLabel: '梦醒修道',
        weight: 80,
        effects: [
          fx.setFlag('ep-mortal-dream-decision', true),
          fx.changeCultivationProgress(35),
        ],
      }),
    ],
  }),

  // === 时空旅者 ===
  makeEvent({
    id: 'ep-time-traveler-1',
    title: '时空之缝',
    description: '你触碰到时空法则的边缘，可舍弃肉身，化为时空旅者，游走于古今未来。',
    category: 'special',
    oneShot: true,
    minAge: 800,
    realmRange: [8, 11],
    triggerConditions: [
      cond.lacksFlag('ep-time-traveler-decision'),
      cond.hasDomain('time-space'),
    ],
    results: [
      makeResult({
        id: 'ep-time-traveler-1-transcend',
        text: '舍弃肉身，化身时空旅者',
        wheelLabel: '时空旅者',
        weight: 20,
        effects: [
          fx.setFlag('ep-time-traveler-decision', true),
          fx.ending('transcend-time-traveler', '时空旅者', 'transcend'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-time-traveler-1-refuse',
        text: '固守当下，不为虚妄所动',
        wheelLabel: '固守当下',
        weight: 80,
        effects: [
          fx.setFlag('ep-time-traveler-decision', true),
          fx.changeCultivationProgress(40),
        ],
      }),
    ],
  }),

  // === 镇守界域 ===
  makeEvent({
    id: 'ep-realm-guardian-1',
    title: '界域之守',
    description: '此界即将面临外域入侵，你需做出选择：化为界域守护神，永镇此方天地？还是以一身修为护界，慷慨赴死？',
    category: 'ending',
    oneShot: true,
    minAge: 500,
    realmRange: [7, 10],
    triggerConditions: [cond.lacksFlag('ep-realm-guardian-decision')],
    results: [
      makeResult({
        id: 'ep-realm-guardian-1-immortal',
        text: '化为界域守护神，永镇天地',
        wheelLabel: '镇守界域',
        weight: 20,
        effects: [
          fx.setFlag('ep-realm-guardian-decision', true),
          fx.addTitle('realm-guardian'),
          fx.ending('immortal-realm-guardian', '镇守界域', 'immortal'),
        ],
      }),
      makeResult({
        id: 'ep-realm-guardian-1-sacrifice',
        text: '以身殉界，护众生周全',
        wheelLabel: '以身殉界',
        weight: 15,
        effects: [
          fx.setFlag('ep-realm-guardian-decision', true),
          fx.death('以身殉界'),
          fx.ending('death-realm-sacrifice', '殉界而亡', 'death'),
        ],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ep-realm-guardian-1-continue',
        text: '另寻他法，抵御外域',
        wheelLabel: '另寻他法',
        weight: 65,
        effects: [
          fx.setFlag('ep-realm-guardian-decision', true),
          fx.changeCultivationProgress(30),
          fx.addReputation(200),
        ],
      }),
    ],
  }),

  // === 传承道统 ===
  makeEvent({
    id: 'ep-lineage-1',
    title: '道统传承',
    description: '你的修为已至极限，难以再进一步。可将毕生所学凝成道统传承，开宗立派；或以自身为薪，点燃道统，传于后世。',
    category: 'ending',
    oneShot: true,
    minAge: 600,
    realmRange: [7, 10],
    triggerConditions: [cond.lacksFlag('ep-lineage-decision')],
    results: [
      makeResult({
        id: 'ep-lineage-1-legend',
        text: '开宗立派，传承道统',
        wheelLabel: '传承道统',
        weight: 25,
        effects: [
          fx.setFlag('ep-lineage-decision', true),
          fx.addTitle('lineage-founder'),
          fx.addReputation(2000),
          fx.ending('legendary-lineage-inheritance', '传承道统', 'legendary'),
        ],
      }),
      makeResult({
        id: 'ep-lineage-1-sacrifice',
        text: '以身为薪，点燃道统',
        wheelLabel: '以身殉道',
        weight: 15,
        effects: [
          fx.setFlag('ep-lineage-decision', true),
          fx.death('以身殉道，传承道统'),
          fx.ending('death-lineage-sacrifice', '殉道传薪', 'death'),
        ],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ep-lineage-1-continue',
        text: '再寻机缘，继续修炼',
        wheelLabel: '继续修炼',
        weight: 60,
        effects: [
          fx.setFlag('ep-lineage-decision', true),
          fx.changeCultivationProgress(25),
        ],
      }),
    ],
  }),

  // === 与道同灭 ===
  makeEvent({
    id: 'ep-dao-destruction-1',
    title: '与道同灭',
    description: '你感应到大道将倾，可有两种选择：与道同灭，化入永恒虚无；或舍身护道，与道偕亡。',
    category: 'ending',
    oneShot: true,
    minAge: 1000,
    realmRange: [9, 11],
    triggerConditions: [
      cond.lacksFlag('ep-dao-destruction-decision'),
      cond.hasAnyDomain(),
    ],
    results: [
      makeResult({
        id: 'ep-dao-destruction-1-transcend',
        text: '与道同灭，化入永恒',
        wheelLabel: '与道同灭',
        weight: 20,
        effects: [
          fx.setFlag('ep-dao-destruction-decision', true),
          fx.ending('transcend-dao-destruction', '与道同灭', 'transcend'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-dao-destruction-1-death',
        text: '舍身护道，与道偕亡',
        wheelLabel: '与道偕亡',
        weight: 15,
        effects: [
          fx.setFlag('ep-dao-destruction-decision', true),
          fx.death('与道偕亡，舍身护道'),
          fx.ending('death-dao-guardian', '殉道而亡', 'death'),
        ],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ep-dao-destruction-1-survive',
        text: '逆天而行，重塑大道',
        wheelLabel: '逆天而行',
        weight: 65,
        effects: [
          fx.setFlag('ep-dao-destruction-decision', true),
          fx.changeCultivationProgress(50),
          fx.addKarma(100),
        ],
      }),
    ],
  }),

  // === 化身为剑 ===
  makeEvent({
    id: 'ep-sword-ascension-1',
    title: '化身为剑',
    description: '剑道至极，无需肉身。你可化身为剑，斩破虚空，飞升仙界，永为剑仙。',
    category: 'ending',
    oneShot: true,
    minAge: 500,
    realmRange: [8, 11],
    triggerConditions: [
      cond.lacksFlag('ep-sword-ascension-decision'),
      cond.hasTalent('sword-affinity'),
      cond.hasArtifactCount(1),
    ],
    results: [
      makeResult({
        id: 'ep-sword-ascension-1-ascend',
        text: '化身为剑，斩破虚空飞升',
        wheelLabel: '化身为剑',
        weight: 25,
        effects: [
          fx.setFlag('ep-sword-ascension-decision', true),
          fx.ending('ascension-sword', '化身为剑', 'ascension'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-sword-ascension-1-continue',
        text: '剑道无穷，再寻突破',
        wheelLabel: '继续修炼',
        weight: 75,
        effects: [
          fx.setFlag('ep-sword-ascension-decision', true),
          fx.changeCultivationProgress(35),
        ],
      }),
    ],
  }),

  // === 入魔成神 ===
  makeEvent({
    id: 'ep-demonic-god-1',
    title: '入魔成神',
    description: '你的魔功已臻极致，可吞噬天道本源，入魔成神，永堕魔神之位。然此去不归，再无回头。',
    category: 'ending',
    oneShot: true,
    minAge: 800,
    realmRange: [9, 11],
    triggerConditions: [
      cond.lacksFlag('ep-demonic-god-decision'),
      cond.hasTrait('corrupted'),
    ],
    results: [
      makeResult({
        id: 'ep-demonic-god-1-corrupt',
        text: '吞噬天道，入魔成神',
        wheelLabel: '入魔成神',
        weight: 20,
        effects: [
          fx.setFlag('ep-demonic-god-decision', true),
          fx.addTitle('demonic-god'),
          fx.addKarma(-2000),
          fx.ending('corruption-demonic-god', '入魔成神', 'corruption'),
        ],
        riskLevel: 'deadly',
      }),
      makeResult({
        id: 'ep-demonic-god-1-redeem',
        text: '魔心尚存一丝清明，回头是岸',
        wheelLabel: '回头是岸',
        weight: 30,
        effects: [
          fx.setFlag('ep-demonic-god-decision', true),
          fx.clearNegativeFlags(),
          fx.changeCultivationProgress(20),
          fx.addKarma(100),
        ],
      }),
      makeResult({
        id: 'ep-demonic-god-1-continue',
        text: '徐图后计，再寻机缘',
        wheelLabel: '徐图后计',
        weight: 50,
        effects: [
          fx.setFlag('ep-demonic-god-decision', true),
          fx.changeCultivationProgress(15),
          fx.addKarma(-100),
        ],
      }),
    ],
  }),

  // === 顿悟成佛 ===
  makeEvent({
    id: 'ep-buddha-1',
    title: '顿悟成佛',
    description: '于菩提树下打坐七日七夜，你忽生大觉悟。可放下执念，立地成佛，普度众生。',
    category: 'special',
    oneShot: true,
    minAge: 400,
    realmRange: [7, 11],
    triggerConditions: [
      cond.lacksFlag('ep-buddha-decision'),
      cond.factionIsNot('demonic'),
    ],
    results: [
      makeResult({
        id: 'ep-buddha-1-enlighten',
        text: '放下执念，立地成佛',
        wheelLabel: '顿悟成佛',
        weight: 20,
        effects: [
          fx.setFlag('ep-buddha-decision', true),
          fx.addTitle('buddha-enlightened'),
          fx.addKarma(500),
          fx.ending('transcend-buddha', '顿悟成佛', 'transcend'),
        ],
        riskLevel: 'safe',
      }),
      makeResult({
        id: 'ep-buddha-1-refuse',
        text: '仙道为重，不愿舍身',
        wheelLabel: '继续修仙',
        weight: 80,
        effects: [
          fx.setFlag('ep-buddha-decision', true),
          fx.changeCultivationProgress(40),
        ],
      }),
    ],
  }),

  // === 万劫不灭 ===
  makeEvent({
    id: 'ep-indestructible-1',
    title: '万劫不灭',
    description: '历经万劫而不灭，你的肉身与神魂已坚不可摧。可化为万劫不灭之体，永恒长存；或借万劫之力，飞升上界。',
    category: 'ending',
    oneShot: true,
    minAge: 1000,
    realmRange: [9, 11],
    triggerConditions: [
      cond.lacksFlag('ep-indestructible-decision'),
      cond.spinCountAtLeast(30),
    ],
    results: [
      makeResult({
        id: 'ep-indestructible-1-transcend',
        text: '化为万劫不灭之体，永恒长存',
        wheelLabel: '万劫不灭',
        weight: 25,
        effects: [
          fx.setFlag('ep-indestructible-decision', true),
          fx.addTitle('indestructible-body'),
          fx.ending('transcend-indestructible', '万劫不灭', 'transcend'),
        ],
      }),
      makeResult({
        id: 'ep-indestructible-1-ascend',
        text: '借万劫之力，飞升上界',
        wheelLabel: '万劫飞升',
        weight: 15,
        effects: [
          fx.setFlag('ep-indestructible-decision', true),
          fx.ending('ascension-indestructible', '万劫飞升', 'ascension'),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'ep-indestructible-1-continue',
        text: '根基未稳，再历劫难',
        wheelLabel: '继续历劫',
        weight: 60,
        effects: [
          fx.setFlag('ep-indestructible-decision', true),
          fx.changeCultivationProgress(40),
        ],
      }),
    ],
  }),
];
