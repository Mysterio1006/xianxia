// src/events/beast-events.ts
// 妖兽路线补充事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const BEAST_EVENTS: GameEvent[] = [
  // === 妖兽进化：六大关卡 ===

  makeEvent({
    id: 'be-evolve-10',
    title: '十年开灵',
    description: '历经十年吐纳，妖力初聚，灵智微启，可尝试开灵进化。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(10),
        cond.lacksFlag('beastEvolved10'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-evolve-10-success',
        text: '灵智开启，妖力小成',
        wheelLabel: '灵智开启',
        weight: 100,
        effects: [
          fx.changeBeastYears(20),
          fx.setFlag('beastEvolved10', true),
          fx.addTrait('beast-wisdom'),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'be-evolve-10-stable',
        text: '稳扎稳打，积蓄妖力',
        wheelLabel: '稳扎稳打',
        weight: 60,
        effects: [
          fx.changeBeastYears(10),
          fx.setFlag('beastEvolved10', true),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'be-evolve-10-fail',
        text: '灵气逆行，妖力倒退',
        wheelLabel: '妖力倒退',
        weight: 25,
        effects: [
          fx.changeBeastYears(-5),
          fx.setFlag('beastEvolved10', true),
          fx.setFlag('injured', true),
          fx.advanceHumanTime(1),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-evolve-100-rebirth',
    title: '百年涅槃',
    description: '妖力达百年之限，体内妖丹将成，需以涅槃之火淬炼本体。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(100),
        cond.lacksFlag('beastEvolved100Rebirth'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-evolve-100-rebirth-success',
        text: '涅槃成功，妖丹凝结',
        wheelLabel: '妖丹凝结',
        weight: 80,
        effects: [
          fx.changeBeastYears(150),
          fx.setFlag('beastEvolved100Rebirth', true),
          fx.addTrait('beast-core'),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-evolve-100-rebirth-mutate',
        text: '涅槃异变，妖力属性转化',
        wheelLabel: '属性转化',
        weight: 30,
        effects: [
          fx.changeBeastYears(100),
          fx.setFlag('beastEvolved100Rebirth', true),
          fx.addTrait('beast-mutation'),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-evolve-100-rebirth-death',
        text: '涅槃失败，本体焚毁',
        wheelLabel: '本体焚毁',
        weight: 20,
        effects: [fx.death('百年涅槃失败，本体焚毁')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  makeEvent({
    id: 'be-evolve-1000-tribulation',
    title: '千年雷劫',
    description: '千年大限将至，天道降下妖兽雷劫，渡之则千年道行加身。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(1000),
        cond.lacksFlag('beastEvolved1000Tribulation'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-evolve-1000-tribulation-endure',
        text: '硬抗雷劫，妖体淬炼',
        wheelLabel: '硬抗雷劫',
        weight: 60,
        effects: [
          fx.changeBeastYears(2000),
          fx.setFlag('beastEvolved1000Tribulation', true),
          fx.addTrait('thunder-forged-body'),
          fx.advanceHumanTime(3),
        ],
      }),
      makeResult({
        id: 'be-evolve-1000-tribulation-dodge',
        text: '借阵法躲避雷劫',
        wheelLabel: '躲避雷劫',
        weight: 50,
        effects: [
          fx.changeBeastYears(800),
          fx.setFlag('beastEvolved1000Tribulation', true),
          fx.addKarma(-5),
          fx.advanceHumanTime(3),
        ],
      }),
      makeResult({
        id: 'be-evolve-1000-tribulation-death',
        text: '雷劫加身，化为飞灰',
        wheelLabel: '化为飞灰',
        weight: 25,
        effects: [fx.death('千年雷劫未能渡过')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  makeEvent({
    id: 'be-evolve-10000-bloodline',
    title: '万年血脉回溯',
    description: '万年妖力催动，体内远古血脉开始回溯觉醒，可窥见始祖真身。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(10000),
        cond.lacksFlag('beastEvolved10000Bloodline'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-evolve-10000-bloodline-awaken',
        text: '血脉回溯成功，觉醒始祖之血',
        wheelLabel: '始祖之血',
        weight: 50,
        effects: [
          fx.changeBeastYears(20000),
          fx.setFlag('beastEvolved10000Bloodline', true),
          fx.setFlag('beastBloodlineAwakened', true),
          fx.addBloodline('ancient-beast-blood'),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-evolve-10000-bloodline-partial',
        text: '血脉部分回溯，妖力大增',
        wheelLabel: '部分回溯',
        weight: 70,
        effects: [
          fx.changeBeastYears(15000),
          fx.setFlag('beastEvolved10000Bloodline', true),
          fx.addTrait('ancient-blood-trace'),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-evolve-10000-bloodline-reject',
        text: '本体无法承受始祖之血，经脉寸断',
        wheelLabel: '经脉寸断',
        weight: 20,
        effects: [
          fx.changeBeastYears(-5000),
          fx.setFlag('beastEvolved10000Bloodline', true),
          fx.setFlag('severelyInjured', true),
          fx.advanceHumanTime(5),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-evolve-100000-form',
    title: '十万年化形前夕',
    description: '十万年妖力圆满，体内妖力开始凝聚人形雏形，距离化形仅一步之遥。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(100000),
        cond.lacksFlag('beastEvolved100000Form'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-evolve-100000-form-condense',
        text: '人形雏形凝聚，妖力登峰',
        wheelLabel: '人形雏形',
        weight: 70,
        effects: [
          fx.changeBeastYears(150000),
          fx.setFlag('beastEvolved100000Form', true),
          fx.addTrait('human-form-bud'),
          fx.advanceHumanTime(10),
        ],
      }),
      makeResult({
        id: 'be-evolve-100000-form-bloodline',
        text: '以妖力反哺血脉，始祖真身浮现',
        wheelLabel: '始祖真身',
        weight: 30,
        effects: [
          fx.changeBeastYears(200000),
          fx.setFlag('beastEvolved100000Form', true),
          fx.addBloodline('primordial-beast-blood'),
          fx.beastEvolve({ speciesId: 'primordial-beast' }),
          fx.advanceHumanTime(10),
        ],
      }),
      makeResult({
        id: 'be-evolve-100000-form-death',
        text: '人形雏形崩溃，妖力溃散',
        wheelLabel: '妖力溃散',
        weight: 20,
        effects: [fx.death('十万年化形前夕妖力溃散')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  makeEvent({
    id: 'be-evolve-million',
    title: '百万年神兽',
    description: '百万年妖力已超凡入圣，可尝试突破神兽之限，踏入神兽之境。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(1000000),
        cond.lacksFlag('beastEvolvedMillion'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-evolve-million-success',
        text: '突破神兽之限，与天同寿',
        wheelLabel: '神兽之境',
        weight: 50,
        effects: [
          fx.changeBeastYears(2000000),
          fx.setFlag('beastEvolvedMillion', true),
          fx.addBloodline('divine-beast-blood'),
          fx.addTitle('divine-beast'),
          fx.addLifespan(5000),
          fx.advanceHumanTime(50),
        ],
      }),
      makeResult({
        id: 'be-evolve-million-dragon',
        text: '化龙飞升，成就真龙之体',
        wheelLabel: '化龙飞升',
        weight: 25,
        effects: [
          fx.beastEvolve({ speciesId: 'ancient-true-dragon' }),
          fx.addBloodline('true-dragon-blood'),
          fx.setFlag('beastEvolvedMillion', true),
          fx.addTitle('dragon-lord'),
          fx.changeBeastYears(3000000),
          fx.advanceHumanTime(50),
        ],
      }),
      makeResult({
        id: 'be-evolve-million-death',
        text: '神兽之劫加身，本体崩碎',
        wheelLabel: '本体崩碎',
        weight: 25,
        effects: [fx.death('百万年神兽突破失败')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // === 妖兽日常修炼 ===

  makeEvent({
    id: 'be-daily-moon',
    title: '月华吐纳',
    description: '皓月当空，月华如练，你盘踞高峰吐纳月华之力。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({
        id: 'be-daily-moon-full',
        text: '月华入体，妖力大涨',
        wheelLabel: '月华入体',
        weight: 80,
        effects: [fx.changeBeastYears(80), fx.advanceHumanTime(1)],
      }),
      makeResult({
        id: 'be-daily-moon-cloud',
        text: '云遮明月，所得有限',
        wheelLabel: '云遮明月',
        weight: 50,
        effects: [fx.changeBeastYears(30), fx.advanceHumanTime(1)],
      }),
      makeResult({
        id: 'be-daily-moon-insight',
        text: '顿悟月之道韵',
        wheelLabel: '月之道韵',
        weight: 20,
        effects: [
          fx.changeBeastYears(60),
          fx.addTrait('moon-affinity'),
          fx.advanceHumanTime(1),
        ],
      }),
    ],
  }),

  makeEvent({
    id: 'be-daily-sunrise',
    title: '日出采阳',
    description: '紫气东来，朝阳初升，你迎着朝阳采撷纯阳之气。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({
        id: 'be-daily-sunrise-absorb',
        text: '纯阳入体，妖力凝实',
        wheelLabel: '纯阳入体',
        weight: 80,
        effects: [fx.changeBeastYears(70), fx.advanceHumanTime(1)],
      }),
      makeResult({
        id: 'be-daily-sunrise-fierce',
        text: '阳气过盛，需调息平复',
        wheelLabel: '阳气过盛',
        weight: 40,
        effects: [fx.changeBeastYears(20), fx.advanceHumanTime(1)],
      }),
      makeResult({
        id: 'be-daily-sunrise-yang',
        text: '采得紫气，悟纯阳之道',
        wheelLabel: '纯阳之道',
        weight: 15,
        effects: [
          fx.changeBeastYears(50),
          fx.addTrait('sun-affinity'),
          fx.advanceHumanTime(1),
        ],
      }),
    ],
  }),

  makeEvent({
    id: 'be-daily-spirit-vein',
    title: '灵脉盘踞',
    description: '你寻得一条地下灵脉，盘踞其上吐纳，灵气源源不绝。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    results: [
      makeResult({
        id: 'be-daily-spirit-vein-absorb',
        text: '灵脉之力尽入妖体',
        wheelLabel: '灵脉入体',
        weight: 80,
        effects: [
          fx.changeBeastYears(500),
          fx.addLifespan(100),
          fx.advanceHumanTime(3),
        ],
      }),
      makeResult({
        id: 'be-daily-spirit-vein-guard',
        text: '盘踞灵脉长修',
        wheelLabel: '盘踞长修',
        weight: 60,
        effects: [
          fx.changeBeastYears(800),
          fx.addLifespan(200),
          fx.advanceHumanTime(8),
        ],
      }),
      makeResult({
        id: 'be-daily-spirit-vein-collapse',
        text: '汲取过度，灵脉崩毁',
        wheelLabel: '灵脉崩毁',
        weight: 25,
        effects: [
          fx.changeBeastYears(300),
          fx.addKarma(-10),
          fx.advanceHumanTime(3),
        ],
        riskLevel: 'normal',
      }),
    ],
  }),

  makeEvent({
    id: 'be-daily-storm',
    title: '风雷洗礼',
    description: '天际风雷大作，你迎风而立，借风雷之力淬炼妖体。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({
        id: 'be-daily-storm-forged',
        text: '风雷淬体，妖体坚韧',
        wheelLabel: '风雷淬体',
        weight: 70,
        effects: [
          fx.changeBeastYears(120),
          fx.addTrait('storm-forged'),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'be-daily-storm-insight',
        text: '于风暴中悟得风雷之韵',
        wheelLabel: '风雷之韵',
        weight: 30,
        effects: [
          fx.changeBeastYears(80),
          fx.addTrait('storm-affinity'),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'be-daily-storm-hurt',
        text: '风雷过猛，妖体受创',
        wheelLabel: '妖体受创',
        weight: 25,
        effects: [
          fx.changeBeastYears(30),
          fx.setFlag('injured', true),
          fx.advanceHumanTime(1),
        ],
        riskLevel: 'normal',
      }),
    ],
  }),

  // === 血脉觉醒（补充） ===

  makeEvent({
    id: 'be-bloodline-kunpeng',
    title: '鲲鹏血脉',
    description: '深海幽冥之中，体内沉睡的鲲鹏血脉开始苏醒，妖力呈现水风双属之象。',
    category: 'bloodline',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(5000),
        cond.lacksFlag('beastBloodlineKunpeng'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-bloodline-kunpeng-awaken',
        text: '鲲鹏血脉觉醒，化形为鲲',
        wheelLabel: '鲲鹏血脉',
        weight: 50,
        effects: [
          fx.addBloodline('kunpeng-blood'),
          fx.setFlag('beastBloodlineKunpeng', true),
          fx.setFlag('beastBloodlineAwakened', true),
          fx.beastEvolve({ speciesId: 'kunpeng-beast' }),
          fx.changeBeastYears(10000),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-bloodline-kunpeng-partial',
        text: '血脉半醒，得鲲鹏之翼',
        wheelLabel: '鲲鹏之翼',
        weight: 60,
        effects: [
          fx.addBloodline('kunpeng-blood'),
          fx.setFlag('beastBloodlineKunpeng', true),
          fx.addTrait('kunpeng-wings'),
          fx.changeBeastYears(5000),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-bloodline-kunpeng-fail',
        text: '血脉无法承受，妖力暴走',
        wheelLabel: '妖力暴走',
        weight: 25,
        effects: [
          fx.setFlag('beastBloodlineKunpeng', true),
          fx.setFlag('severelyInjured', true),
          fx.changeBeastYears(-2000),
          fx.advanceHumanTime(5),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-bloodline-xuanwu',
    title: '玄武血脉',
    description: '北冥深渊，一缕玄水黑气自体内升起，玄武血脉悄然萌动。',
    category: 'bloodline',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(5000),
        cond.lacksFlag('beastBloodlineXuanwu'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-bloodline-xuanwu-awaken',
        text: '玄武血脉觉醒，龟蛇合体',
        wheelLabel: '玄武血脉',
        weight: 45,
        effects: [
          fx.addBloodline('xuanwu-blood'),
          fx.setFlag('beastBloodlineXuanwu', true),
          fx.setFlag('beastBloodlineAwakened', true),
          fx.beastEvolve({ speciesId: 'xuanwu-beast' }),
          fx.addTrait('xuanwu-shell'),
          fx.changeBeastYears(10000),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-bloodline-xuanwu-shell',
        text: '得玄武甲护体',
        wheelLabel: '玄武甲',
        weight: 60,
        effects: [
          fx.addBloodline('xuanwu-blood'),
          fx.setFlag('beastBloodlineXuanwu', true),
          fx.addTrait('xuanwu-shell'),
          fx.changeBeastYears(5000),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-bloodline-xuanwu-drown',
        text: '玄水失控，妖体几近冰封',
        wheelLabel: '玄水冰封',
        weight: 20,
        effects: [
          fx.setFlag('beastBloodlineXuanwu', true),
          fx.setFlag('severelyInjured', true),
          fx.changeBeastYears(-1500),
          fx.advanceHumanTime(5),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-bloodline-baihu',
    title: '白虎血脉',
    description: '西极金风骤起，你体内一缕庚金杀气翻涌，白虎血脉将醒未醒。',
    category: 'bloodline',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(5000),
        cond.lacksFlag('beastBloodlineBaihu'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-bloodline-baihu-awaken',
        text: '白虎血脉觉醒，主杀伐之道',
        wheelLabel: '白虎血脉',
        weight: 45,
        effects: [
          fx.addBloodline('baihu-blood'),
          fx.setFlag('beastBloodlineBaihu', true),
          fx.setFlag('beastBloodlineAwakened', true),
          fx.beastEvolve({ speciesId: 'baihu-beast' }),
          fx.addTrait('baihu-slaughter'),
          fx.changeBeastYears(10000),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-bloodline-baihu-claw',
        text: '得白虎庚金爪',
        wheelLabel: '庚金爪',
        weight: 60,
        effects: [
          fx.addBloodline('baihu-blood'),
          fx.setFlag('beastBloodlineBaihu', true),
          fx.addTrait('baihu-claw'),
          fx.changeBeastYears(5000),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-bloodline-baihu-rampage',
        text: '杀气失控，屠戮生灵',
        wheelLabel: '杀气失控',
        weight: 20,
        effects: [
          fx.setFlag('beastBloodlineBaihu', true),
          fx.addKarma(-30),
          fx.setFlag('heartDemonStirring', true),
          fx.changeBeastYears(2000),
          fx.advanceHumanTime(5),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  // === 化形相关 ===

  makeEvent({
    id: 'be-transform-choice',
    title: '化形抉择',
    description: '妖力圆满，化形之机已至。你需抉择：化形为人，踏入修仙界？抑或保持妖身，继续深耕妖道？',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(100000),
        cond.lacksFlag('beastTransformChoice'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-transform-choice-human',
        text: '决意化形为人，准备渡化形劫',
        wheelLabel: '化形为人',
        weight: 60,
        effects: [
          fx.setFlag('beastTransformChoice', true),
          fx.setFlag('beastPrepareTransform', true),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-transform-choice-stay',
        text: '不化形，继续妖兽之身',
        wheelLabel: '保持妖兽',
        weight: 50,
        effects: [
          fx.setFlag('beastTransformChoice', true),
          fx.changeBeastYears(80000),
          fx.addTrait('beast-path-faithful'),
          fx.advanceHumanTime(10),
        ],
      }),
      makeResult({
        id: 'be-transform-choice-half',
        text: '半化形，得人形而保留妖身之力',
        wheelLabel: '半化形',
        weight: 30,
        effects: [
          fx.setFlag('beastTransformChoice', true),
          fx.addTrait('half-beast-form'),
          fx.changeBeastYears(50000),
          fx.advanceHumanTime(5),
        ],
      }),
    ],
  }),

  makeEvent({
    id: 'be-transform-tribulation',
    title: '化形天劫',
    description: '化形之劫降下，九重紫雷连绵不绝。渡之则化形为人，失败则魂飞魄散。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.hasFlag('beastPrepareTransform'),
        cond.lacksFlag('beastTransformed'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-transform-tribulation-success',
        text: '九重雷劫尽数渡过，化形为人',
        wheelLabel: '化形成人',
        weight: 50,
        effects: [
          fx.beastTransform({}),
          fx.setFlag('beastTransformed', true),
          fx.setRealm(4),
          fx.addTitle('beast-transformed'),
          fx.addTalent({ talentId: 'bloodline-awakening' }),
          fx.addLifespan(500),
          fx.advanceHumanTime(3),
        ],
      }),
      makeResult({
        id: 'be-transform-tribulation-partial',
        text: '渡过七重，重伤化形',
        wheelLabel: '重伤化形',
        weight: 30,
        effects: [
          fx.beastTransform({}),
          fx.setFlag('beastTransformed', true),
          fx.setRealm(3),
          fx.addTitle('beast-transformed'),
          fx.setFlag('severelyInjured', true),
          fx.advanceHumanTime(3),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'be-transform-tribulation-death',
        text: '雷劫加身，魂飞魄散',
        wheelLabel: '魂飞魄散',
        weight: 30,
        effects: [fx.death('化形天劫未能渡过')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  makeEvent({
    id: 'be-transform-aftermath',
    title: '化形后遗',
    description: '化形之后，妖性未褪，人性未稳，你需调和新旧两性，否则将走火入魔。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.hasFlag('beastTransformed'),
        cond.lacksFlag('beastTransformStable'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-transform-aftermath-harmony',
        text: '人妖两性调和，道心通明',
        wheelLabel: '两性调和',
        weight: 60,
        effects: [
          fx.setFlag('beastTransformStable', true),
          fx.changeCultivationProgress(80),
          fx.addTrait('beast-human-harmony'),
          fx.addLifespan(200),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-transform-aftermath-struggle',
        text: '妖性时现，需勤修压制',
        wheelLabel: '妖性时现',
        weight: 40,
        effects: [
          fx.setFlag('beastTransformStable', true),
          fx.addTrait('beast-nature-lingering'),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-transform-aftermath-rampage',
        text: '妖性失控，现原形屠戮一城',
        wheelLabel: '妖性失控',
        weight: 15,
        effects: [
          fx.setFlag('beastTransformStable', true),
          fx.addKarma(-80),
          fx.addReputation(-100),
          fx.setFlag('heartDemonStirring', true),
          fx.advanceHumanTime(3),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  // === 领地扩张 ===

  makeEvent({
    id: 'be-territory-expand',
    title: '领地扩张',
    description: '你的妖力渐强，原领地灵气已不足以支撑修炼，可向外扩张领地。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({
        id: 'be-territory-expand-conquer',
        text: '驱逐邻兽，吞并灵山',
        wheelLabel: '吞并灵山',
        weight: 70,
        effects: [
          fx.changeBeastYears(200),
          fx.addReputation(20),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-territory-expand-negotiate',
        text: '与邻兽结盟，共治灵脉',
        wheelLabel: '结盟共治',
        weight: 50,
        effects: [
          fx.changeBeastYears(150),
          fx.addReputation(30),
          fx.setFlag('beastAlliance', true),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-territory-expand-ambush',
        text: '扩张途中遭群兽围攻',
        wheelLabel: '群兽围攻',
        weight: 25,
        effects: [
          fx.changeBeastYears(50),
          fx.setFlag('severelyInjured', true),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-territory-war',
    title: '领地之战',
    description: '一头千年大妖觊觎你的领地，率众来攻。一场领地血战在所难免。',
    category: 'combat',
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(500)],
    results: [
      makeResult({
        id: 'be-territory-war-victory',
        text: '斩杀来犯大妖，吞其妖丹',
        wheelLabel: '斩杀大妖',
        weight: 60,
        effects: [
          fx.changeBeastYears(800),
          fx.addReputation(50),
          fx.addKarma(5),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-territory-war-defend',
        text: '险守领地，双方死伤惨重',
        wheelLabel: '险守领地',
        weight: 40,
        effects: [
          fx.changeBeastYears(200),
          fx.setFlag('severelyInjured', true),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'be-territory-war-death',
        text: '不敌大妖，陨落于领地之战',
        wheelLabel: '陨落',
        weight: 20,
        effects: [fx.death('领地之战中被大妖击杀')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  makeEvent({
    id: 'be-territory-sacred',
    title: '妖兽圣地',
    description: '你的领地已广袤千里，可立妖兽圣地，召集百兽朝拜，建立妖族秩序。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(50000),
        cond.lacksFlag('beastSacredLand'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-territory-sacred-establish',
        text: '建立妖兽圣地，百兽朝拜',
        wheelLabel: '百兽朝拜',
        weight: 70,
        effects: [
          fx.setFlag('beastSacredLand', true),
          fx.addReputation(200),
          fx.addTitle('beast-sacred-lord'),
          fx.changeBeastYears(10000),
          fx.addLifespan(500),
          fx.advanceHumanTime(10),
        ],
      }),
      makeResult({
        id: 'be-territory-sacred-ancient',
        text: '得远古妖兽响应，圣地根基更稳',
        wheelLabel: '远古响应',
        weight: 30,
        effects: [
          fx.setFlag('beastSacredLand', true),
          fx.addReputation(300),
          fx.addTitle('beast-sacred-lord'),
          fx.addTrait('ancient-beast-ally'),
          fx.changeBeastYears(20000),
          fx.addLifespan(800),
          fx.advanceHumanTime(10),
        ],
      }),
      makeResult({
        id: 'be-territory-sacred-rebel',
        text: '群兽不服，圣地内乱',
        wheelLabel: '群兽内乱',
        weight: 25,
        effects: [
          fx.setFlag('beastSacredLand', true),
          fx.addReputation(-50),
          fx.changeBeastYears(3000),
          fx.advanceHumanTime(10),
        ],
        riskLevel: 'normal',
      }),
    ],
  }),

  // === 妖兽之王 ===

  makeEvent({
    id: 'be-king-rise',
    title: '登临兽王',
    description: '你在一片山林中已无敌手，可自封为兽王，统御百兽。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(5000),
        cond.lacksFlag('beastKing'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-king-rise-proclaim',
        text: '自封兽王，百兽臣服',
        wheelLabel: '百兽臣服',
        weight: 80,
        effects: [
          fx.setFlag('beastKing', true),
          fx.addTitle('beast-king'),
          fx.addReputation(150),
          fx.changeBeastYears(2000),
          fx.addLifespan(300),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-king-rise-contest',
        text: '需先战胜旧兽王方可称王',
        wheelLabel: '挑战旧王',
        weight: 50,
        effects: [
          fx.changeBeastYears(1000),
          fx.setFlag('beastKingChallenge', true),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-king-rise-fail',
        text: '称王失败，被群兽驱逐',
        wheelLabel: '群兽驱逐',
        weight: 20,
        effects: [
          fx.changeBeastYears(-500),
          fx.addReputation(-50),
          fx.setFlag('beastKing', false),
          fx.advanceHumanTime(5),
        ],
        riskLevel: 'normal',
      }),
    ],
  }),

  makeEvent({
    id: 'be-king-challenge',
    title: '兽王挑战',
    description: '一头万年大妖不服你的统治，前来挑战兽王之位。',
    category: 'combat',
    routes: ['beast'],
    triggerConditions: [cond.hasFlag('beastKing')],
    results: [
      makeResult({
        id: 'be-king-challenge-crush',
        text: '一击震慑来犯者，兽王威名更盛',
        wheelLabel: '一击震慑',
        weight: 60,
        effects: [
          fx.changeBeastYears(1500),
          fx.addReputation(80),
          fx.addKarma(5),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-king-challenge-close',
        text: '险胜来犯者，本体重伤',
        wheelLabel: '险胜重伤',
        weight: 35,
        effects: [
          fx.changeBeastYears(500),
          fx.setFlag('severelyInjured', true),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'be-king-challenge-defeat',
        text: '不敌挑战者，王位易主',
        wheelLabel: '王位易主',
        weight: 25,
        effects: [
          fx.clearFlag('beastKing'),
          fx.removeTitle('beast-king'),
          fx.addReputation(-200),
          fx.changeBeastYears(-3000),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-king-rule',
    title: '兽王统治',
    description: '身为兽王，你需治理领地，调配群兽，稳固统治。',
    category: 'beast-route',
    routes: ['beast'],
    triggerConditions: [cond.hasFlag('beastKing')],
    results: [
      makeResult({
        id: 'be-king-rule-thriving',
        text: '群兽繁盛，领地灵气大增',
        wheelLabel: '群兽繁盛',
        weight: 70,
        effects: [
          fx.changeBeastYears(300),
          fx.addReputation(40),
          fx.addLifespan(50),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-king-rule-tributary',
        text: '群兽献宝，得灵物进贡',
        wheelLabel: '群兽进贡',
        weight: 50,
        effects: [
          fx.changeBeastYears(200),
          fx.addHerb('spirit-herb-tribute'),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-king-rule-rebellion',
        text: '群兽叛乱，需亲自镇压',
        wheelLabel: '亲自镇压',
        weight: 25,
        effects: [
          fx.changeBeastYears(100),
          fx.addKarma(-10),
          fx.setFlag('injured', true),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'normal',
      }),
    ],
  }),

  // === 妖兽与人类冲突 ===

  makeEvent({
    id: 'be-conflict-sect',
    title: '宗门征讨',
    description: '附近修仙宗门视你为妖患，派出执法弟子前来征讨。',
    category: 'combat',
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(500)],
    results: [
      makeResult({
        id: 'be-conflict-sect-annihilate',
        text: '尽灭执法弟子，威震宗门',
        wheelLabel: '尽灭执法',
        weight: 50,
        effects: [
          fx.changeBeastYears(800),
          fx.addReputation(60),
          fx.addKarma(-20),
          fx.setFlag('sect-enmity', true),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-conflict-sect-negotiate',
        text: '与宗门立约，划分领地',
        wheelLabel: '立约分地',
        weight: 50,
        effects: [
          fx.changeBeastYears(300),
          fx.addReputation(30),
          fx.addKarma(10),
          fx.setFlag('sect-pact', true),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-conflict-sect-death',
        text: '不敌宗门阵法，被擒杀取丹',
        wheelLabel: '被擒取丹',
        weight: 25,
        effects: [fx.death('被修仙宗门擒杀取丹')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  makeEvent({
    id: 'be-conflict-city',
    title: '城池围攻',
    description: '附近凡人城池请来散修围剿你的领地，意图将你逐出。',
    category: 'combat',
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(1000)],
    results: [
      makeResult({
        id: 'be-conflict-city-destroy',
        text: '反攻城池，屠尽散修',
        wheelLabel: '屠尽散修',
        weight: 50,
        effects: [
          fx.changeBeastYears(1000),
          fx.addReputation(50),
          fx.addKarma(-50),
          fx.addSpiritStones(500),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-conflict-city-frighten',
        text: '现身威慑，散修退去',
        wheelLabel: '现身威慑',
        weight: 60,
        effects: [
          fx.changeBeastYears(400),
          fx.addReputation(20),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-conflict-city-retreat',
        text: '不敌围攻，被迫迁徙',
        wheelLabel: '被迫迁徙',
        weight: 30,
        effects: [
          fx.changeBeastYears(-300),
          fx.setFlag('injured', true),
          fx.advanceHumanTime(3),
        ],
        riskLevel: 'normal',
      }),
    ],
  }),

  makeEvent({
    id: 'be-conflict-slayer',
    title: '妖兽屠戮者',
    description: '一名专猎妖兽的散修高手找上门来，誓要取你的妖丹炼宝。',
    category: 'combat',
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(2000)],
    results: [
      makeResult({
        id: 'be-conflict-slayer-devour',
        text: '反杀屠戮者，吞噬其修为',
        wheelLabel: '吞噬修为',
        weight: 55,
        effects: [
          fx.changeBeastYears(1500),
          fx.addKarma(-15),
          fx.addSpiritStones(300),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-conflict-slayer-spar',
        text: '不分胜负，结为怪异之交',
        wheelLabel: '结为怪交',
        weight: 30,
        effects: [
          fx.changeBeastYears(500),
          fx.addTrait('human-beast-friend'),
          fx.addReputation(40),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-conflict-slayer-death',
        text: '被屠戮者斩杀，妖丹被取',
        wheelLabel: '妖丹被取',
        weight: 20,
        effects: [fx.death('被妖兽屠戮者斩杀取丹')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // === 妖兽传承 ===

  makeEvent({
    id: 'be-inherit-ancient',
    title: '远古妖兽传承',
    description: '在一处荒废妖穴深处，你发现一具远古大妖遗骸，其妖丹中封存着远古传承。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(1000)],
    results: [
      makeResult({
        id: 'be-inherit-ancient-devour',
        text: '吞噬妖丹，承远古传承',
        wheelLabel: '承远古传承',
        weight: 60,
        effects: [
          fx.changeBeastYears(5000),
          fx.addBloodline('ancient-beast-blood'),
          fx.addTrait('ancient-beast-legacy'),
          fx.setFlag('beastBloodlineAwakened', true),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-inherit-ancient-insight',
        text: '观摩遗骸，悟远古妖道',
        wheelLabel: '悟远古妖道',
        weight: 50,
        effects: [
          fx.changeBeastYears(3000),
          fx.addTrait('ancient-beast-insight'),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-inherit-ancient-backlash',
        text: '传承力量过强，神识受创',
        wheelLabel: '神识受创',
        weight: 25,
        effects: [
          fx.changeBeastYears(1000),
          fx.setFlag('severelyInjured', true),
          fx.advanceHumanTime(5),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-inherit-secret',
    title: '妖兽秘境传承',
    description: '妖兽秘境开启，内有历代妖王留下的功法传承，但秘境中危险重重。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(5000),
        cond.lacksFlag('beastSecretInheritance'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-inherit-secret-king',
        text: '得妖王功法，妖力暴涨',
        wheelLabel: '妖王功法',
        weight: 50,
        effects: [
          fx.setFlag('beastSecretInheritance', true),
          fx.changeBeastYears(8000),
          fx.addTechnique('beast-king-art'),
          fx.addLifespan(300),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-inherit-secret-treasure',
        text: '得妖王遗留法宝',
        wheelLabel: '妖王法宝',
        weight: 40,
        effects: [
          fx.setFlag('beastSecretInheritance', true),
          fx.changeBeastYears(3000),
          fx.addArtifact({
            artifact: {
              id: 'beast-king-orb',
              name: '妖王珠',
              grade: 'treasure',
              years: 8000,
              skills: [],
            },
          }),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-inherit-secret-death',
        text: '触发秘境禁制，陨落其中',
        wheelLabel: '陨落秘境',
        weight: 20,
        effects: [fx.death('在妖兽秘境中触发禁制身死')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // === 法则感悟 ===

  makeEvent({
    id: 'be-law-beast',
    title: '妖之法则',
    description: '修炼有成，你开始感悟独属于妖族的法则之力——妖之法则。',
    category: 'special',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(50000),
        cond.lacksFlag('beastLawComprehended'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-law-beast-insight',
        text: '感悟妖之法则，妖力凝实',
        wheelLabel: '妖之法则',
        weight: 60,
        effects: [
          fx.setFlag('beastLawComprehended', true),
          fx.changeBeastYears(20000),
          fx.addTrait('beast-law-insight'),
          fx.addLifespan(500),
          fx.advanceHumanTime(10),
        ],
      }),
      makeResult({
        id: 'be-law-beast-domain',
        text: '法则凝聚，化妖之领域',
        wheelLabel: '妖之领域',
        weight: 30,
        effects: [
          fx.setFlag('beastLawComprehended', true),
          fx.changeBeastYears(15000),
          fx.addDomain({ domain: { id: 'beast-domain', name: '妖之领域' } }),
          fx.addLifespan(500),
          fx.advanceHumanTime(10),
        ],
      }),
      makeResult({
        id: 'be-law-beast-fail',
        text: '法则感悟失败，反噬元神',
        wheelLabel: '反噬元神',
        weight: 25,
        effects: [
          fx.setFlag('beastLawComprehended', true),
          fx.setFlag('severelyInjured', true),
          fx.changeBeastYears(-5000),
          fx.advanceHumanTime(10),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-law-nature',
    title: '自然法则',
    description: '盘踞天地之间，你感悟万物运转之理，开始触及自然法则。',
    category: 'special',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.beastYearsAtLeast(100000),
        cond.lacksFlag('beastNatureLawComprehended'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-law-nature-insight',
        text: '悟自然法则，与天地共鸣',
        wheelLabel: '自然法则',
        weight: 50,
        effects: [
          fx.setFlag('beastNatureLawComprehended', true),
          fx.changeBeastYears(30000),
          fx.addTrait('nature-law-insight'),
          fx.addLifespan(800),
          fx.advanceHumanTime(15),
        ],
      }),
      makeResult({
        id: 'be-law-nature-domain',
        text: '自然法则成域，化万物领域',
        wheelLabel: '万物领域',
        weight: 25,
        effects: [
          fx.setFlag('beastNatureLawComprehended', true),
          fx.changeBeastYears(20000),
          fx.addDomain({ domain: { id: 'nature-domain', name: '万物领域' } }),
          fx.addLifespan(800),
          fx.advanceHumanTime(15),
        ],
      }),
      makeResult({
        id: 'be-law-nature-fail',
        text: '法则感悟失败，反噬本体',
        wheelLabel: '反噬本体',
        weight: 25,
        effects: [
          fx.setFlag('beastNatureLawComprehended', true),
          fx.setFlag('severelyInjured', true),
          fx.changeBeastYears(-10000),
          fx.advanceHumanTime(15),
        ],
        riskLevel: 'risky',
      }),
    ],
  }),

  makeEvent({
    id: 'be-posthumous-transform',
    title: '死后化形',
    description: '渡劫失败身死，但你执念未消，残魂借最后一丝妖力化为人形，重获新生。',
    category: 'special',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [
      cond.allOf(
        cond.hasFlag('beastTransformChoice'),
        cond.lacksFlag('beastPosthumousTransform'),
      ),
    ],
    results: [
      makeResult({
        id: 'be-posthumous-transform-reborn',
        text: '残魂化形，重获新生',
        wheelLabel: '残魂化形',
        weight: 30,
        effects: [
          fx.setFlag('beastPosthumousTransform', true),
          fx.setFlag('beastTransformed', true),
          fx.beastTransform({}),
          fx.setRealm(2),
          fx.addTitle('posthumous-beast-human'),
          fx.addTrait('undying-obsession'),
          fx.addKarma(-20),
          fx.addLifespan(200),
          fx.advanceHumanTime(5),
        ],
      }),
      makeResult({
        id: 'be-posthumous-transform-ghost',
        text: '化形失败，化为妖鬼',
        wheelLabel: '化为妖鬼',
        weight: 40,
        effects: [
          fx.setFlag('beastPosthumousTransform', true),
          fx.setFlag('beastTransformed', true),
          fx.beastTransform({}),
          fx.setRealm(1),
          fx.addTrait('beast-ghost-form'),
          fx.addKarma(-50),
          fx.addLifespan(100),
          fx.advanceHumanTime(5),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'be-posthumous-transform-dissolve',
        text: '残魂终究散去，化为天地一缕妖气',
        wheelLabel: '残魂散去',
        weight: 30,
        effects: [fx.death('渡劫失败，残魂亦散')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // === 灵宠收服（人路线） ===

  makeEvent({
    id: 'be-spirit-pet-contract',
    title: '灵兽结契',
    description: '一只通灵之兽循你气息而来，似有结契之意。你可驯服它收为灵宠，或与之结下平等契约，共生共修。',
    category: 'adventure',
    oneShot: true,
    routes: ['human'],
    worldTypes: ['cultivation', 'xuanhuan', 'high-martial'],
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('hasSpiritBeast')],
    results: [
      makeResult({
        id: 'be-spirit-pet-contract-tame',
        text: '驯服灵兽，收为灵宠',
        wheelLabel: '驯服灵宠',
        weight: 50,
        effects: [
          fx.setFlag('hasSpiritBeast', true),
          fx.setFlag('beast-tamed', true),
          fx.addTrait('spirit-pet-bond'),
          fx.addReputation(30),
          fx.changeCultivationProgress(40),
          fx.addLifespan(50),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-spirit-pet-contract-pact',
        text: '与灵兽结契，血脉共鸣共生',
        wheelLabel: '契约共生',
        weight: 35,
        effects: [
          fx.setFlag('hasSpiritBeast', true),
          fx.setFlag('beast-contracted', true),
          fx.addTrait('spirit-pet-bond'),
          fx.addTrait('beast-tamer-trait'),
          fx.changeCultivationProgress(60),
          fx.addLifespan(80),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-spirit-pet-contract-fail',
        text: '灵兽野性难驯，挣脱离去',
        wheelLabel: '灵兽离去',
        weight: 25,
        effects: [fx.advanceHumanTime(1)],
        riskLevel: 'normal',
      }),
    ],
  }),

  makeEvent({
    id: 'be-spirit-pet-cub',
    title: '收服灵宠幼崽',
    description: '你在灵山深处发现一只失去亲长的灵兽幼崽，正值开灵之际，若精心驯养，可成终生灵宠。',
    category: 'adventure',
    oneShot: true,
    routes: ['human'],
    worldTypes: ['cultivation', 'xuanhuan', 'high-martial'],
    realmRange: [1, 6],
    triggerConditions: [cond.lacksFlag('has-beast-pet')],
    results: [
      makeResult({
        id: 'be-spirit-pet-cub-tame',
        text: '驯养幼崽，收为灵宠',
        wheelLabel: '收服灵宠',
        weight: 60,
        effects: [
          fx.setFlag('has-beast-pet', true),
          fx.setFlag('beast-tamed', true),
          fx.setFlag('beast-acquired', true),
          fx.addTrait('spirit-pet-bond'),
          fx.addReputation(20),
          fx.changeCultivationProgress(25),
          fx.addLifespan(30),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'be-spirit-pet-cub-bond',
        text: '幼崽与你血脉相连，灵宠亲近',
        wheelLabel: '灵宠亲近',
        weight: 25,
        effects: [
          fx.setFlag('has-beast-pet', true),
          fx.setFlag('beast-tamed', true),
          fx.setFlag('beast-acquired', true),
          fx.addTrait('spirit-pet-bond'),
          fx.addTrait('beast-tamer-trait'),
          fx.changeCultivationProgress(50),
          fx.addLifespan(60),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'be-spirit-pet-cub-escape',
        text: '幼崽惊惧挣脱，遁入山林',
        wheelLabel: '幼崽遁去',
        weight: 20,
        effects: [fx.advanceHumanTime(1)],
        riskLevel: 'normal',
      }),
    ],
  }),
];
