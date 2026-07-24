// src/events/birth.ts
// 出生与觉醒事件 - 游戏开局

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const BIRTH_EVENTS: GameEvent[] = [
  // ===== 第一步：选择路线 =====
  makeEvent({
    id: 'birth-route-select',
    title: '降生之始',
    description: '你即将降生于这个修仙世界。选择你的存在形态。',
    category: 'birth',
    oneShot: true,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.lacksFlag('routeSelected')],
    results: [
      makeResult({
        id: 'birth-route-human',
        text: '以人身降生，踏上修仙之路（推荐）',
        wheelLabel: '人身降生',
        weight: 200,
        effects: [
          fx.setRoute('human'),
          fx.setFlag('routeSelected', true),
        ],
      }),
      makeResult({
        id: 'birth-route-beast',
        text: '以妖兽之身降生，化形修炼（高难度）',
        wheelLabel: '妖兽降生',
        weight: 50,
        effects: [
          fx.setRoute('beast'),
          fx.setFlag('routeSelected', true),
        ],
      }),
    ],
  }),

  // ===== 第二步：选择穿越方式 =====
  makeEvent({
    id: 'birth-transmigration-select',
    title: '命运前定',
    description: '在降生之前，天道问你：你将如何来到这个世界？',
    category: 'transmigration',
    oneShot: true,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.hasFlag('routeSelected'), cond.lacksFlag('transmigrationSelected')],
    results: [
      makeResult({
        id: 'transmigration-native',
        text: '原住民 - 土生土长的本世界居民，根基扎实',
        wheelLabel: '原住民',
        weight: 300,
        effects: [
          fx.setTransmigration('native'),
          fx.setFlag('transmigrationSelected', true),
          fx.addTrait('native-luck'),
        ],
      }),
      makeResult({
        id: 'transmigration-soul',
        text: '魂穿附身 - 灵魂穿越，附身原住民。前世记忆犹在，但肉身磨合期长',
        wheelLabel: '魂穿附身',
        weight: 200,
        effects: [
          fx.setTransmigration('soul'),
          fx.setFlag('transmigrationSelected', true),
          fx.setPastLife({
            mode: 'soul',
            originWorld: 'modern',
            identity: '现代灵魂',
            memories: ['前世为现代人，知晓一些修仙小说套路'],
            abilities: ['神识较强', '心智成熟'],
          }),
          fx.addTalent({ talentId: 'sharp-mind' }),
        ],
      }),
      makeResult({
        id: 'transmigration-body',
        text: '肉体穿越 - 整个人穿越，肉身强度高但需适应法则',
        wheelLabel: '肉体穿越',
        weight: 150,
        effects: [
          fx.setTransmigration('body'),
          fx.setFlag('transmigrationSelected', true),
          fx.setPastLife({
            mode: 'body',
            originWorld: 'modern',
            identity: '穿越者',
            memories: ['前世为现代人，肉身穿越而来'],
            abilities: ['肉身强度高', '心智成熟'],
          }),
          fx.addTalent({ talentId: 'strong-body' }),
        ],
      }),
      makeResult({
        id: 'transmigration-rebirth',
        text: '时光重生 - 时光倒流，回到年轻时期。带着前世记忆重来',
        wheelLabel: '时光重生',
        weight: 80,
        effects: [
          fx.setTransmigration('rebirth'),
          fx.setFlag('transmigrationSelected', true),
          fx.setPastLife({
            mode: 'rebirth',
            originWorld: 'cultivation',
            identity: '重生者',
            memories: ['前世修炼至金丹期，被同门背叛陨落'],
            abilities: ['预知未来', '修炼感悟深'],
          }),
          fx.addTalent({ talentId: 'iron-will' }),
        ],
      }),
    ],
  }),

  // ===== 第三步：选择世界类型 =====
  makeEvent({
    id: 'birth-world-select',
    title: '世界选择',
    description: '天道再问：你将降生于何种世界？',
    category: 'transmigration',
    oneShot: true,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.hasFlag('transmigrationSelected'), cond.lacksFlag('worldSelected')],
    results: [
      makeResult({
        id: 'world-low-martial',
        text: '武侠世界 - 江湖武林，刀光剑影。修仙只是传说，万中无一',
        wheelLabel: '武侠世界',
        weight: 80,
        effects: [
          fx.setWorldType('low-martial'),
          fx.setFlag('worldSelected', true),
          fx.setTimelineEra({ era: '江湖时代', description: '武林纷争不断的时代' }),
        ],
      }),
      makeResult({
        id: 'world-high-martial',
        text: '高武世界 - 武道通神，气吞山河。修仙者稀少但确实存在',
        wheelLabel: '高武世界',
        weight: 150,
        effects: [
          fx.setWorldType('high-martial'),
          fx.setFlag('worldSelected', true),
          fx.setTimelineEra({ era: '武道盛世', description: '武道登峰造极的时代' }),
        ],
      }),
      makeResult({
        id: 'world-xuanhuan',
        text: '玄幻世界 - 斗气魔法，武魂魂环，万千流派并存',
        wheelLabel: '玄幻世界',
        weight: 200,
        effects: [
          fx.setWorldType('xuanhuan'),
          fx.setFlag('worldSelected', true),
          fx.setTimelineEra({ era: '玄幻纪元', description: '万千流派并存的时代' }),
        ],
      }),
      makeResult({
        id: 'world-cultivation',
        text: '修仙世界 - 纯粹修仙界，宗门圣地遍布天地（推荐）',
        wheelLabel: '修仙世界',
        weight: 300,
        effects: [
          fx.setWorldType('cultivation'),
          fx.setFlag('worldSelected', true),
          fx.setTimelineEra({ era: '修仙盛世', description: '修仙者众多的盛世' }),
        ],
      }),
    ],
  }),

  // ===== 第四步：性别 =====
  makeEvent({
    id: 'birth-gender-select',
    title: '性别命定',
    description: '天道问你的最后一道：你将以何种性别降生？',
    category: 'birth',
    oneShot: true,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.hasFlag('worldSelected'), cond.lacksFlag('genderSelected')],
    results: [
      makeResult({
        id: 'gender-male',
        text: '男子 - 阳刚之体',
        wheelLabel: '男',
        weight: 250,
        effects: [
          fx.setGender({ gender: 'male' }),
          fx.setFlag('genderSelected', true),
        ],
      }),
      makeResult({
        id: 'gender-female',
        text: '女子 - 阴柔之体',
        wheelLabel: '女',
        weight: 250,
        effects: [
          fx.setGender({ gender: 'female' }),
          fx.setFlag('genderSelected', true),
        ],
      }),
    ],
  }),

  // ===== 第五步：先天道基觉醒 =====
  makeEvent({
    id: 'birth-innate-foundation',
    title: '先天道基',
    description: '降生之时，天道测定你的先天道基。这是你修仙的天赋根基，影响你的起点。',
    category: 'awakening',
    oneShot: true,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.hasFlag('genderSelected'), cond.lacksFlag('innateFoundationSet')],
    results: [
      makeResult({
        id: 'innate-none',
        text: '无道基 - 毫无修仙资质，注定凡人一生（5%）',
        wheelLabel: '无道基',
        weight: 25,
        effects: [
          fx.setInnateFoundation({}, 0),
          fx.setFlag('innateFoundationSet', true),
          fx.setAge(0),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'innate-low',
        text: '低道基 - 1-5级道基，资质平庸（30%）',
        wheelLabel: '低道基',
        weight: 150,
        effects: [
          { type: 'setInnateFoundation', selection: { level: 3 }, value: 3 },
          fx.setFlag('innateFoundationSet', true),
          fx.setAge(0),
        ],
      }),
      makeResult({
        id: 'innate-mid',
        text: '中道基 - 6-12级道基，资质尚可（40%）',
        wheelLabel: '中道基',
        weight: 200,
        effects: [
          { type: 'setInnateFoundation', selection: { level: 9 }, value: 9 },
          fx.setFlag('innateFoundationSet', true),
          fx.setAge(0),
        ],
      }),
      makeResult({
        id: 'innate-high',
        text: '高道基 - 13-19级道基，资质上佳（20%）',
        wheelLabel: '高道基',
        weight: 100,
        effects: [
          { type: 'setInnateFoundation', selection: { level: 16 }, value: 16 },
          fx.setFlag('innateFoundationSet', true),
          fx.setAge(0),
        ],
      }),
      makeResult({
        id: 'innate-perfect',
        text: '先天道体 - 20级满级道基，万年难遇的奇才（5%）',
        wheelLabel: '先天道体',
        weight: 25,
        effects: [
          { type: 'setInnateFoundation', selection: { level: 20 }, value: 20 },
          fx.setFlag('innateFoundationSet', true),
          fx.setFlag('isInnateDaoBody', true),
          fx.setDaoBody({ id: 'innate-dao-body' }, 10),
          fx.setAge(0),
        ],
      }),
    ],
  }),

  // ===== 第六步：灵根觉醒（仅修仙/玄幻世界，物理隔离武侠与高武） =====
  makeEvent({
    id: 'birth-spiritual-root-awaken',
    title: '灵根觉醒',
    description: '六岁时，你体内的灵根终于显现。这是修仙者最关键的资质，决定了你的修炼速度与上限。',
    category: 'awakening',
    oneShot: true,
    minAge: 6,
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [
      cond.lacksFlag('characterSetupComplete'),
      cond.hasFlag('innateFoundationSet'),
      cond.lacksFlag('spiritualRootAwakened'),
      cond.anyOf(cond.worldTypeIs('cultivation'), cond.worldTypeIs('xuanhuan')),
    ],
    results: [
      // 天灵根（5%）- 单一元素
      makeResult({
        id: 'root-metal-heaven',
        text: '金灵根 - 天灵根，剑修首选（1%）',
        wheelLabel: '金灵根',
        weight: 5,
        conditions: [cond.lacksFlag('spiritualRootAwakened')],
        effects: [
          fx.setSpiritualRoot({ root: '金灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-wood-heaven',
        text: '木灵根 - 天灵根，炼丹师首选（1%）',
        wheelLabel: '木灵根',
        weight: 5,
        effects: [
          fx.setSpiritualRoot({ root: '木灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-water-heaven',
        text: '水灵根 - 天灵根，符箓师偏爱（1%）',
        wheelLabel: '水灵根',
        weight: 5,
        effects: [
          fx.setSpiritualRoot({ root: '水灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-fire-heaven',
        text: '火灵根 - 天灵根，炼丹炼器首选（1%）',
        wheelLabel: '火灵根',
        weight: 5,
        effects: [
          fx.setSpiritualRoot({ root: '火灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-earth-heaven',
        text: '土灵根 - 天灵根，阵法师首选（1%）',
        wheelLabel: '土灵根',
        weight: 5,
        effects: [
          fx.setSpiritualRoot({ root: '土灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      // 变异天灵根（4%）- 异元素
      makeResult({
        id: 'root-thunder-variant',
        text: '雷灵根 - 变异天灵根，威力惊天（0.8%）',
        wheelLabel: '雷灵根',
        weight: 4,
        effects: [
          fx.setSpiritualRoot({ root: '雷灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-wind-variant',
        text: '风灵根 - 变异天灵根，速度无双（0.8%）',
        wheelLabel: '风灵根',
        weight: 4,
        effects: [
          fx.setSpiritualRoot({ root: '风灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-ice-variant',
        text: '冰灵根 - 变异天灵根，冰封万里（0.8%）',
        wheelLabel: '冰灵根',
        weight: 4,
        effects: [
          fx.setSpiritualRoot({ root: '冰灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-dark-variant',
        text: '暗灵根 - 变异天灵根，魔修首选（0.8%）',
        wheelLabel: '暗灵根',
        weight: 4,
        effects: [
          fx.setSpiritualRoot({ root: '暗灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-light-variant',
        text: '光灵根 - 变异天灵根，正道首选（0.8%）',
        wheelLabel: '光灵根',
        weight: 4,
        effects: [
          fx.setSpiritualRoot({ root: '光灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      // 真灵根（25%）- 2-3种属性
      makeResult({
        id: 'root-true-metal-water',
        text: '金水真灵根 - 双属性真灵根（4%）',
        wheelLabel: '金水真灵根',
        weight: 20,
        effects: [
          fx.setSpiritualRoot({ root: '金水真灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-true-wood-fire',
        text: '木火真灵根 - 双属性真灵根（4%）',
        wheelLabel: '木火真灵根',
        weight: 20,
        effects: [
          fx.setSpiritualRoot({ root: '木火真灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-true-water-wood',
        text: '水木真灵根 - 双属性真灵根（4%）',
        wheelLabel: '水木真灵根',
        weight: 20,
        effects: [
          fx.setSpiritualRoot({ root: '水木真灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-true-three',
        text: '三属性真灵根 - 修仙界主流（13%）',
        wheelLabel: '三属性真灵根',
        weight: 65,
        effects: [
          fx.setSpiritualRoot({ root: '三属性真灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      // 假灵根（30%）- 4-5种属性
      makeResult({
        id: 'root-false-four',
        text: '四属性假灵根 - 灵根驳杂（15%）',
        wheelLabel: '四属性假灵根',
        weight: 75,
        effects: [
          fx.setSpiritualRoot({ root: '四属性假灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-mixed-five',
        text: '五行杂灵根 - 五行俱全，修炼极慢（15%）',
        wheelLabel: '五行杂灵根',
        weight: 75,
        effects: [
          fx.setSpiritualRoot({ root: '五行杂灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
        riskLevel: 'risky',
      }),
      // 变异灵根（1%）- 双异元素
      makeResult({
        id: 'root-mutant-thunder-fire',
        text: '雷火变异灵根 - 双异灵根，威力惊天（0.3%）',
        wheelLabel: '雷火变异',
        weight: 1.5,
        effects: [
          fx.setSpiritualRoot({ root: '雷火变异灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-mutant-ice-wind',
        text: '冰风变异灵根 - 双异灵根，飘逸绝伦（0.3%）',
        wheelLabel: '冰风变异',
        weight: 1.5,
        effects: [
          fx.setSpiritualRoot({ root: '冰风变异灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-mutant-light-dark',
        text: '光暗变异灵根 - 正邪同修（0.3%）',
        wheelLabel: '光暗变异',
        weight: 1.5,
        effects: [
          fx.setSpiritualRoot({ root: '光暗变异灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
      }),
      // 特殊灵根（0.4%）- 混沌/鸿蒙/先天道体
      makeResult({
        id: 'root-special-chaos',
        text: '混沌灵根 - 万古难寻，可修炼一切功法（0.15%）',
        wheelLabel: '混沌灵根',
        weight: 0.75,
        effects: [
          fx.setSpiritualRoot({ root: '混沌灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('isChaosRoot', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-special-hongmeng',
        text: '鸿蒙灵根 - 开天辟地前的灵根（0.1%）',
        wheelLabel: '鸿蒙灵根',
        weight: 0.5,
        effects: [
          fx.setSpiritualRoot({ root: '鸿蒙灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('isHongmengRoot', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'root-special-dao-body',
        text: '先天道体灵根 - 与天地法则相通（0.15%）',
        wheelLabel: '先天道体',
        weight: 0.75,
        effects: [
          fx.setSpiritualRoot({ root: '先天道体灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('isInnateDaoBody', true),
          fx.setDaoBody({ id: 'innate-dao-body' }, 10),
          fx.setAge(6),
        ],
      }),
      // 无灵根（1%）
      makeResult({
        id: 'root-none',
        text: '无灵根 - 毫无灵根资质（1%）',
        wheelLabel: '无灵根',
        weight: 5,
        effects: [
          fx.setSpiritualRoot({ root: '无灵根' }),
          fx.setFlag('spiritualRootAwakened', true),
          fx.setAge(6),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  // ===== 第六步·武侠版：武学根骨测试（仅武侠/高武世界，物理隔离灵根） =====
  makeEvent({
    id: 'birth-martial-root-test',
    title: '武学根骨测试',
    description: '六岁时，家中请来武学师傅为你摸骨测资。你的武学根骨将决定日后武途的成就高低。此世并无灵根之说，唯武道至尊。',
    category: 'awakening',
    oneShot: true,
    minAge: 6,
    worldTypes: ['low-martial', 'high-martial'],
    triggerConditions: [
      cond.lacksFlag('characterSetupComplete'),
      cond.hasFlag('innateFoundationSet'),
      cond.lacksFlag('spiritualRootAwakened'),
      cond.anyOf(cond.worldTypeIs('low-martial'), cond.worldTypeIs('high-martial')),
    ],
    results: [
      makeResult({
        id: 'martial-root-supreme',
        text: '万中无一的武学奇才 - 根骨奇绝（5%）',
        wheelLabel: '武学奇才',
        weight: 25,
        effects: [
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('martialRootTested', true),
          fx.addTrait('martial-master'),
          fx.addTitle('heaven-pride'),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'martial-root-excellent',
        text: '上佳根骨 - 骨清髓灵，习武事半功倍（25%）',
        wheelLabel: '上佳根骨',
        weight: 125,
        effects: [
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('martialRootTested', true),
          fx.addTrait('internal-energy'),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'martial-root-good',
        text: '中上根骨 - 资质尚可，勤能补拙（40%）',
        wheelLabel: '中上根骨',
        weight: 200,
        effects: [
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('martialRootTested', true),
          fx.addTrait('body-tempering'),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'martial-root-ordinary',
        text: '平庸根骨 - 资质一般，需苦练方成（25%）',
        wheelLabel: '平庸根骨',
        weight: 125,
        effects: [
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('martialRootTested', true),
          fx.setAge(6),
        ],
      }),
      makeResult({
        id: 'martial-root-poor',
        text: '根骨拙劣 - 习武艰难，或可另辟蹊径（5%）',
        wheelLabel: '根骨拙劣',
        weight: 25,
        effects: [
          fx.setFlag('spiritualRootAwakened', true),
          fx.setFlag('martialRootTested', true),
          fx.addTrait('lightness'),
          fx.setAge(6),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  // ===== 第七步：容貌评定 =====
  makeEvent({
    id: 'birth-appearance',
    title: '容貌初显',
    description: '随着你的成长，容貌也渐渐长成。容貌虽非修炼根本，但有时也能成为机缘。',
    category: 'awakening',
    oneShot: true,
    minAge: 6,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.hasFlag('spiritualRootAwakened'), cond.lacksFlag('appearanceSet')],
    results: [
      makeResult({
        id: 'appearance-plain',
        text: '貌不惊人 - 容貌平平（30%）',
        wheelLabel: '貌不惊人',
        weight: 150,
        effects: [
          fx.setAppearance({ description: '貌不惊人' }, 1),
          fx.setFlag('appearanceSet', true),
        ],
      }),
      makeResult({
        id: 'appearance-normal',
        text: '端正清秀 - 容貌端正（35%）',
        wheelLabel: '端正清秀',
        weight: 175,
        effects: [
          fx.setAppearance({ description: '端正清秀' }, 2),
          fx.setFlag('appearanceSet', true),
        ],
      }),
      makeResult({
        id: 'appearance-good',
        text: '秀美可人 - 容貌秀美（20%）',
        wheelLabel: '秀美可人',
        weight: 100,
        effects: [
          fx.setAppearance({ description: '秀美可人' }, 3),
          fx.setFlag('appearanceSet', true),
        ],
      }),
      makeResult({
        id: 'appearance-beautiful',
        text: '清丽脱俗 - 容貌清丽（10%）',
        wheelLabel: '清丽脱俗',
        weight: 50,
        effects: [
          fx.setAppearance({ description: '清丽脱俗' }, 4),
          fx.setFlag('appearanceSet', true),
        ],
      }),
      makeResult({
        id: 'appearance-stunning',
        text: '国色天香 - 容貌惊艳（4%）',
        wheelLabel: '国色天香',
        weight: 20,
        effects: [
          fx.setAppearance({ description: '国色天香' }, 5),
          fx.setFlag('appearanceSet', true),
        ],
      }),
      makeResult({
        id: 'appearance-magnificent',
        text: '绝代风华 - 容貌无双（0.9%）',
        wheelLabel: '绝代风华',
        weight: 4.5,
        effects: [
          fx.setAppearance({ description: '绝代风华' }, 6),
          fx.setFlag('appearanceSet', true),
        ],
      }),
      makeResult({
        id: 'appearance-perfect',
        text: '倾国倾城 - 沉鱼落雁之貌（0.1%）',
        wheelLabel: '倾国倾城',
        weight: 0.5,
        effects: [
          fx.setAppearance({ description: '倾国倾城，沉鱼落雁' }, 7),
          fx.setFlag('appearanceSet', true),
        ],
      }),
    ],
  }),

  // ===== 童年事件 - 路线分支 =====
  makeEvent({
    id: 'childhood-begin',
    title: '童年时光',
    description: '你的童年即将开始，这段时光将影响你的一生。',
    category: 'childhood',
    oneShot: true,
    minAge: 6,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.hasFlag('appearanceSet'), cond.lacksFlag('childhoodBegan')],
    results: [
      makeResult({
        id: 'childhood-normal',
        text: '平凡童年 - 在家乡度过平凡童年',
        wheelLabel: '平凡童年',
        weight: 200,
        effects: [
          fx.setFlag('childhoodBegan', true),
          fx.advanceHumanTime(8),
        ],
      }),
      makeResult({
        id: 'childhood-rough',
        text: '苦难童年 - 父母早亡，流离失所',
        wheelLabel: '苦难童年',
        weight: 80,
        effects: [
          fx.setFlag('childhoodBegan', true),
          fx.setFlag('orphanChildhood', true),
          fx.addTrait('iron-will'),
          fx.advanceHumanTime(8),
        ],
      }),
      makeResult({
        id: 'childhood-wealthy',
        text: '富贵童年 - 出生豪门，锦衣玉食',
        wheelLabel: '富贵童年',
        weight: 60,
        effects: [
          fx.setFlag('childhoodBegan', true),
          fx.setFlag('wealthyChildhood', true),
          fx.addSpiritStones(100),
          fx.advanceHumanTime(8),
        ],
      }),
      makeResult({
        id: 'childhood-sect',
        text: '宗门童年 - 出生于修仙世家，从小耳濡目染',
        wheelLabel: '宗门童年',
        weight: 50,
        conditions: [cond.anyOf(cond.worldTypeIs('xuanhuan'), cond.worldTypeIs('cultivation'))],
        effects: [
          fx.setFlag('childhoodBegan', true),
          fx.setFlag('sectChildhood', true),
          fx.addTalent({ talentId: 'sharp-mind' }),
          fx.advanceHumanTime(8),
        ],
      }),
    ],
  }),

  // ===== 进入修炼之路（修仙/玄幻世界：踏足修仙；武侠/高武世界：步入武途） =====
  makeEvent({
    id: 'enter-cultivation',
    title: '踏入修行',
    description: '十二岁那年，你迎来了人生的转折点。修行之路向你敞开，你将如何选择？',
    category: 'qi-condensation',
    oneShot: true,
    minAge: 12,
    triggerConditions: [cond.lacksFlag('characterSetupComplete'), cond.hasFlag('childhoodBegan'), cond.lacksFlag('cultivationStarted')],
    results: [
      // === 修仙/玄幻世界：修仙之路 ===
      makeResult({
        id: 'cultivation-self',
        text: '自学修炼 - 偶得一本残缺功法，自行摸索修炼',
        wheelLabel: '自学修炼',
        weight: 100,
        conditions: [cond.anyOf(cond.worldTypeIs('xuanhuan'), cond.worldTypeIs('cultivation'))],
        effects: [
          fx.setFlag('cultivationStarted', true),
          fx.setFlag('cultivationMethod', 'self'),
          fx.addTechnique('basic-qi-condensation'),
          fx.setStoryBranch(3),
          fx.setRealm(1),
          fx.setFaction({ faction: 'wild' }),
        ],
      }),
      makeResult({
        id: 'cultivation-sect-right',
        text: '加入正道宗门 - 通过考核，成为正道宗门弟子',
        wheelLabel: '正道宗门',
        weight: 80,
        conditions: [cond.anyOf(cond.worldTypeIs('xuanhuan'), cond.worldTypeIs('cultivation'))],
        effects: [
          fx.setFlag('cultivationStarted', true),
          fx.setFlag('cultivationMethod', 'sect'),
          fx.setStoryBranch(1),
          fx.setRealm(1),
          fx.setFaction({ faction: 'righteous' }),
        ],
      }),
      makeResult({
        id: 'cultivation-sect-demonic',
        text: '加入魔道宗门 - 被魔修看中，收为弟子',
        wheelLabel: '魔道宗门',
        weight: 50,
        conditions: [cond.anyOf(cond.worldTypeIs('xuanhuan'), cond.worldTypeIs('cultivation'))],
        effects: [
          fx.setFlag('cultivationStarted', true),
          fx.setFlag('cultivationMethod', 'sect'),
          fx.setStoryBranch(2),
          fx.setRealm(1),
          fx.setFaction({ faction: 'demonic' }),
        ],
      }),
      // === 武侠/高武世界：武途之路（底层用 requiredBranch=1 名门正派 / =3 散人侠客） ===
      makeResult({
        id: 'cultivation-martial-sect-right',
        text: '拜入武林名门正派 - 蒙师收录，成为名门正派弟子',
        wheelLabel: '名门正派',
        weight: 100,
        conditions: [cond.anyOf(cond.worldTypeIs('low-martial'), cond.worldTypeIs('high-martial'))],
        effects: [
          fx.setFlag('cultivationStarted', true),
          fx.setFlag('cultivationMethod', 'sect'),
          fx.setFlag('martialSectJoined', true),
          fx.setStoryBranch(1),
          fx.setRealm(1),
          fx.setFaction({ faction: 'righteous' }),
          fx.addTechnique('basic-martial-art'),
          fx.addTrait('sect-disciple'),
        ],
      }),
      makeResult({
        id: 'cultivation-martial-sect-evil',
        text: '投身邪教魔门 - 拜入邪门，修习阴毒武功',
        wheelLabel: '邪教魔门',
        weight: 50,
        conditions: [cond.anyOf(cond.worldTypeIs('low-martial'), cond.worldTypeIs('high-martial'))],
        effects: [
          fx.setFlag('cultivationStarted', true),
          fx.setFlag('cultivationMethod', 'sect'),
          fx.setFlag('martialSectJoined', true),
          fx.setStoryBranch(2),
          fx.setRealm(1),
          fx.setFaction({ faction: 'demonic' }),
          fx.addTechnique('basic-evil-art'),
          fx.addTrait('sect-disciple'),
        ],
      }),
      makeResult({
        id: 'cultivation-martial-lone',
        text: '独行江湖 - 不拜师门，做一名散人侠客',
        wheelLabel: '散人侠客',
        weight: 80,
        conditions: [cond.anyOf(cond.worldTypeIs('low-martial'), cond.worldTypeIs('high-martial'))],
        effects: [
          fx.setFlag('cultivationStarted', true),
          fx.setFlag('cultivationMethod', 'self'),
          fx.setStoryBranch(3),
          fx.setRealm(1),
          fx.setFaction({ faction: 'wild' }),
          fx.addTechnique('basic-martial-art'),
          fx.addTrait('lone-knight'),
        ],
      }),
      // === 兜底：放弃修行（无条件，防卡死） ===
      makeResult({
        id: 'cultivation-give-up',
        text: '暂不修行 - 自认资质平庸，且先做个寻常百姓',
        wheelLabel: '暂不修行',
        weight: 30,
        effects: [
          fx.setFlag('cultivationStarted', true),
          fx.setFlag('gaveUpCultivation', true),
          fx.setRealm(0),
          fx.setFaction({ faction: 'neutral' }),
          fx.setStoryBranch(3),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),
];
