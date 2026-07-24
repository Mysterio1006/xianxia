// src/events/death-events.ts
// 死亡事件池 - 世界观物理隔离，每个事件均含"侥幸逃生"兜底选项
// 法则三：绝对必须包含无 conditions 限制的兜底选项，weight 较高

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const DEATH_EVENTS: GameEvent[] = [
  // ===== 一、仇敌追杀（全世界通用，文本随世界变化）=====

  makeEvent({
    id: 'death-enemy-assassination',
    title: '仇敌夜袭',
    description: '深夜，一股杀意将你惊醒。你早先结下的生死仇敌终于寻上门来，誓要取你性命。',
    category: 'karma',
    oneShot: true,
    triggerConditions: [
      cond.hasFlag('hasEnemy'),
      cond.lacksFlag('deathEnemyAssassinationDone'),
      cond.ageAtLeast(20),
    ],
    results: [
      makeResult({
        id: 'death-enemy-assassination-fight',
        text: '拔刀迎战，生死相搏',
        wheelLabel: '拔刀迎战',
        weight: 60,
        effects: [
          fx.setFlag('deathEnemyAssassinationDone', true),
          fx.setFlag('injured', true),
          fx.addKarma(-5),
          fx.addReputation(20),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-enemy-assassination-flee',
        text: '趁夜色突围，远走他乡',
        wheelLabel: '突围远走',
        weight: 80,
        effects: [
          fx.setFlag('deathEnemyAssassinationDone', true),
          fx.setFlag('injured', true),
          fx.addReputation(-10),
          fx.advanceHumanTime(2),
        ],
      }),
      // 兜底：侥幸逃生（无 conditions）
      makeResult({
        id: 'death-enemy-assassination-escape',
        text: '侥幸脱身，仇敌扑空',
        wheelLabel: '侥幸脱身',
        weight: 100,
        effects: [
          fx.setFlag('deathEnemyAssassinationDone', true),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-enemy-assassination-slain',
        text: '寡不敌众，命丧仇敌之手',
        wheelLabel: '命丧仇敌',
        weight: 25,
        effects: [fx.death('遭仇敌夜袭，寡不敌众而亡'), fx.ending('death-enemy', '仇敌之手', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 二、走火入魔身亡（修仙/玄幻世界专属）=====

  makeEvent({
    id: 'death-deviation',
    title: '走火入魔',
    description: '修炼之时灵气逆行，经脉紊乱，一股狂暴之力在体内横冲直撞。若不能及时压制，恐有走火入魔之险。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [
      cond.anyOf(cond.hasFlag('deviation'), cond.hasFlag('minorDeviation')),
      cond.lacksFlag('deathDeviationDone'),
      cond.realmAtLeast(2),
    ],
    results: [
      makeResult({
        id: 'death-deviation-suppress',
        text: '运功压制，强行归顺逆乱灵气',
        wheelLabel: '运功压制',
        weight: 70,
        effects: [
          fx.setFlag('deathDeviationDone', true),
          fx.clearFlag('deviation'),
          fx.clearFlag('minorDeviation'),
          fx.changeCultivationProgress(30),
          fx.advanceHumanTime(1),
        ],
      }),
      // 兜底：侥幸平复（无 conditions）
      makeResult({
        id: 'death-deviation-recover',
        text: '灵气自行平复，险之又险',
        wheelLabel: '侥幸平复',
        weight: 100,
        effects: [
          fx.setFlag('deathDeviationDone', true),
          fx.clearFlag('minorDeviation'),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-deviation-fall',
        text: '走火入魔，灵台崩碎',
        wheelLabel: '灵台崩碎',
        weight: 20,
        effects: [fx.death('走火入魔，灵台崩碎而亡'), fx.ending('death-deviation', '走火入魔', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 三、武道反噬（武侠/高武世界专属）=====

  makeEvent({
    id: 'death-martial-backlash',
    title: '武道反噬',
    description: '强行修炼上乘武学，真气在经脉中逆行冲撞，五脏六腑如遭重击。若不能化解，恐有经脉尽断之危。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['low-martial', 'high-martial'],
    triggerConditions: [
      cond.anyOf(cond.hasFlag('deviation'), cond.hasFlag('minorDeviation')),
      cond.lacksFlag('deathMartialBacklashDone'),
      cond.realmAtLeast(2),
    ],
    results: [
      makeResult({
        id: 'death-martial-backlash-channel',
        text: '盘膝调息，引导逆乱真气归元',
        wheelLabel: '调息归元',
        weight: 70,
        effects: [
          fx.setFlag('deathMartialBacklashDone', true),
          fx.clearFlag('deviation'),
          fx.clearFlag('minorDeviation'),
          fx.changeCultivationProgress(25),
          fx.advanceHumanTime(1),
        ],
      }),
      // 兜底：侥幸化解（无 conditions）
      makeResult({
        id: 'death-martial-backlash-ease',
        text: '真气渐渐平顺，化险为夷',
        wheelLabel: '化险为夷',
        weight: 100,
        effects: [
          fx.setFlag('deathMartialBacklashDone', true),
          fx.clearFlag('minorDeviation'),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-martial-backlash-rupture',
        text: '经脉尽断，武功全废',
        wheelLabel: '经脉尽断',
        weight: 20,
        effects: [fx.death('武道反噬，经脉尽断而亡'), fx.ending('death-backlash', '武道反噬', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 四、剧毒攻心（全世界通用）=====

  makeEvent({
    id: 'death-poison',
    title: '剧毒攻心',
    description: '体内潜伏的剧毒终于发作，毒素侵入心脉，四肢渐感麻木。若不及时祛毒，恐有性命之忧。',
    category: 'karma',
    oneShot: true,
    triggerConditions: [
      cond.hasFlag('poisoned'),
      cond.lacksFlag('deathPoisonDone'),
      cond.ageAtLeast(16),
    ],
    results: [
      makeResult({
        id: 'death-poison-force',
        text: '强运真气逼毒，硬抗毒力',
        wheelLabel: '强运逼毒',
        weight: 50,
        conditions: [cond.realmAtLeast(2)],
        effects: [
          fx.setFlag('deathPoisonDone', true),
          fx.clearFlag('poisoned'),
          fx.setFlag('injured', true),
          fx.addKarma(5),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-poison-herb',
        text: '寻药祛毒，以毒攻毒',
        wheelLabel: '寻药祛毒',
        weight: 60,
        effects: [
          fx.setFlag('deathPoisonDone', true),
          fx.clearFlag('poisoned'),
          fx.addSpiritStones(-200),
          fx.advanceHumanTime(2),
        ],
      }),
      // 兜底：侥幸祛毒（无 conditions）
      makeResult({
        id: 'death-poison-survive',
        text: '毒素自行消散，侥幸生还',
        wheelLabel: '侥幸生还',
        weight: 100,
        effects: [
          fx.setFlag('deathPoisonDone', true),
          fx.clearFlag('poisoned'),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-poison-fatal',
        text: '毒发身亡，回天乏术',
        wheelLabel: '毒发身亡',
        weight: 20,
        effects: [fx.death('剧毒攻心，毒发身亡'), fx.ending('death-poison', '剧毒攻心', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 五、江湖比武身亡（武侠/高武世界专属）=====

  makeEvent({
    id: 'death-duel-martial',
    title: '生死比武',
    description: '江湖中人寻你比武，扬言不死不休。对方来势汹汹，武艺高强，此战凶险万分。',
    category: 'combat',
    worldTypes: ['low-martial', 'high-martial'],
    triggerConditions: [
      cond.lacksFlag('deathDuelMartialRecent'),
      cond.ageAtLeast(18),
      cond.realmAtLeast(1),
    ],
    results: [
      makeResult({
        id: 'death-duel-martial-win',
        text: '拼死一搏，险胜对手',
        wheelLabel: '险胜对手',
        weight: 50,
        effects: [
          fx.setFlag('deathDuelMartialRecent', true),
          fx.setFlag('injured', true),
          fx.addReputation(30),
          fx.addKarma(-5),
          fx.changeCultivationProgress(40),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-duel-martial-draw',
        text: '惺惺相惜，以和为贵',
        wheelLabel: '以和为贵',
        weight: 70,
        effects: [
          fx.setFlag('deathDuelMartialRecent', true),
          fx.addReputation(15),
          fx.advanceHumanTime(1),
        ],
      }),
      // 兜底：婉言谢绝（无 conditions）
      makeResult({
        id: 'death-duel-martial-decline',
        text: '婉言谢绝，避其锋芒',
        wheelLabel: '避其锋芒',
        weight: 100,
        effects: [
          fx.setFlag('deathDuelMartialRecent', true),
          fx.addReputation(-5),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-duel-martial-slain',
        text: '不敌对手，命丧擂台',
        wheelLabel: '命丧擂台',
        weight: 15,
        effects: [fx.death('比武不敌，命丧擂台'), fx.ending('death-duel', '比武身亡', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 六、斗法身亡（修仙/玄幻世界专属）=====

  makeEvent({
    id: 'death-duel-cultivation',
    title: '夺宝斗法',
    description: '一处秘境中现世的天材地宝引来群修争夺，你与一名修士狭路相逢，对方目露杀机，斗法一触即发。',
    category: 'combat',
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [
      cond.lacksFlag('deathDuelCultivationRecent'),
      cond.ageAtLeast(18),
      cond.realmAtLeast(2),
    ],
    results: [
      makeResult({
        id: 'death-duel-cultivation-win',
        text: '施展全力，斩杀对手',
        wheelLabel: '斩杀对手',
        weight: 45,
        effects: [
          fx.setFlag('deathDuelCultivationRecent', true),
          fx.addSpiritStones(300),
          fx.addKarma(-15),
          fx.addReputation(25),
          fx.changeCultivationProgress(50),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-duel-cultivation-negotiate',
        text: '以物换和，各取所需',
        wheelLabel: '以物换和',
        weight: 60,
        effects: [
          fx.setFlag('deathDuelCultivationRecent', true),
          fx.addSpiritStones(-100),
          fx.addReputation(10),
          fx.advanceHumanTime(1),
        ],
      }),
      // 兜底：远遁避开（无 conditions）
      makeResult({
        id: 'death-duel-cultivation-retreat',
        text: '三十六计走为上，远遁避开',
        wheelLabel: '远遁避开',
        weight: 100,
        effects: [
          fx.setFlag('deathDuelCultivationRecent', true),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-duel-cultivation-slain',
        text: '斗法落败，元神俱灭',
        wheelLabel: '元神俱灭',
        weight: 15,
        effects: [fx.death('夺宝斗法落败，元神俱灭'), fx.ending('death-duel', '斗法身亡', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 七、天劫殒命（修仙世界专属，高境界）=====

  makeEvent({
    id: 'death-tribulation',
    title: '天劫降临',
    description: '修炼至高深境界，天道降下雷劫。九重天雷滚滚而来，渡之则脱胎换骨，渡不过则形神俱灭。',
    category: 'tribulation',
    oneShot: true,
    worldTypes: ['cultivation'],
    triggerConditions: [
      cond.lacksFlag('deathTribulationDone'),
      cond.realmAtLeast(7),
    ],
    results: [
      makeResult({
        id: 'death-tribulation-endure',
        text: '硬抗天劫，以肉身淬道',
        wheelLabel: '硬抗天劫',
        weight: 50,
        effects: [
          fx.setFlag('deathTribulationDone', true),
          fx.setFlag('severelyInjured', true),
          fx.changeCultivationProgress(80),
          fx.addTrait('tribulation-buff'),
          fx.addLifespan(200),
          fx.advanceHumanTime(3),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'death-tribulation-aid',
        text: '祭出法宝御劫',
        wheelLabel: '法宝御劫',
        weight: 60,
        conditions: [cond.hasArtifactCount(1)],
        effects: [
          fx.setFlag('deathTribulationDone', true),
          fx.changeAllArtifactYears(-500),
          fx.changeCultivationProgress(60),
          fx.advanceHumanTime(3),
        ],
      }),
      // 兜底：天劫自行消散（无 conditions）
      makeResult({
        id: 'death-tribulation-dissipate',
        text: '天劫忽而消散，虚惊一场',
        wheelLabel: '虚惊一场',
        weight: 100,
        effects: [
          fx.setFlag('deathTribulationDone', true),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'death-tribulation-perish',
        text: '天劫加身，形神俱灭',
        wheelLabel: '形神俱灭',
        weight: 20,
        effects: [fx.death('天劫加身，形神俱灭'), fx.ending('death-tribulation', '陨落于天劫', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 八、寿元将尽（全世界通用，世界感知）=====
  // 此事件作为寿命检查的补充：当年龄接近当前世界寿命上限时触发
  // 低武世界文本改为"气血衰败"，修仙世界为"天人五衰"

  makeEvent({
    id: 'death-old-age-low-martial',
    title: '气血衰败',
    description: '岁月不饶人，你感到气血日渐衰败，筋骨不复当年。江湖风雨半生，终究敌不过天命。',
    category: 'ending',
    oneShot: true,
    worldTypes: ['low-martial'],
    triggerConditions: [
      cond.lacksFlag('deathOldAgeDone'),
      cond.ageAtLeast(90),
    ],
    results: [
      makeResult({
        id: 'death-old-age-low-martial-pass-away',
        text: '寿终正寝，含笑而逝',
        wheelLabel: '寿终正寝',
        weight: 60,
        effects: [fx.ending('death-old-age', '寿终正寝', 'death'), fx.setFlag('deathOldAgeDone', true)],
      }),
      makeResult({
        id: 'death-old-age-low-martial-legacy',
        text: '临终传功，将毕生武学授于后人',
        wheelLabel: '临终传功',
        weight: 50,
        effects: [
          fx.addKarma(30),
          fx.addReputation(50),
          fx.ending('death-old-age', '寿终正寝', 'death'),
          fx.setFlag('deathOldAgeDone', true),
        ],
      }),
      // 兜底：强撑时日（无 conditions）
      makeResult({
        id: 'death-old-age-low-martial-linger',
        text: '强撑残躯，再续数载',
        wheelLabel: '强撑时日',
        weight: 100,
        effects: [
          fx.addLifespan(15),
          fx.setFlag('deathOldAgeDone', true),
          fx.advanceHumanTime(3),
        ],
      }),
    ],
  }),

  makeEvent({
    id: 'death-old-age-high-martial',
    title: '大限将至',
    description: '武道虽通神，终有尽头。你感到体内真气日渐稀薄，寿元之火摇摇欲坠。',
    category: 'ending',
    oneShot: true,
    worldTypes: ['high-martial'],
    triggerConditions: [
      cond.lacksFlag('deathOldAgeDone'),
      cond.ageAtLeast(120),
    ],
    results: [
      makeResult({
        id: 'death-old-age-high-martial-pass-away',
        text: '盘坐而化，武道圆满',
        wheelLabel: '盘坐而化',
        weight: 55,
        effects: [fx.ending('death-old-age', '寿终正寝', 'death'), fx.setFlag('deathOldAgeDone', true)],
      }),
      makeResult({
        id: 'death-old-age-high-martial-breakthrough',
        text: '拼死冲击，以求延寿',
        wheelLabel: '拼死冲击',
        weight: 40,
        effects: [
          fx.changeCultivationProgress(80),
          fx.addLifespan(30),
          fx.setFlag('deathOldAgeDone', true),
          fx.setFlag('severelyInjured', true),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'risky',
      }),
      // 兜底：静养调息（无 conditions）
      makeResult({
        id: 'death-old-age-high-martial-rest',
        text: '闭关静养，顺应天命',
        wheelLabel: '闭关静养',
        weight: 100,
        effects: [
          fx.addLifespan(20),
          fx.setFlag('deathOldAgeDone', true),
          fx.advanceHumanTime(3),
        ],
      }),
    ],
  }),

  makeEvent({
    id: 'death-old-age-cultivation',
    title: '天人五衰',
    description: '天道有感，天人五衰之象渐显。灵气散逸，肉身渐枯，若不能突破桎梏，终将化为尘土。',
    category: 'ending',
    oneShot: true,
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [
      cond.lacksFlag('deathOldAgeDone'),
      cond.realmBelow(9),
      cond.ageAtLeast(120),
    ],
    results: [
      makeResult({
        id: 'death-old-age-cultivation-breakthrough',
        text: '背水一战，强行突破延寿',
        wheelLabel: '强行突破',
        weight: 45,
        effects: [
          fx.changeCultivationProgress(100),
          fx.addLifespan(50),
          fx.setFlag('deathOldAgeDone', true),
          fx.setFlag('heartDemonStirring', true),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'risky',
      }),
      makeResult({
        id: 'death-old-age-cultivation-pass-away',
        text: '寿元耗尽，坐化洞府',
        wheelLabel: '坐化洞府',
        weight: 40,
        effects: [fx.ending('death-old-age', '寿元耗尽', 'death'), fx.setFlag('deathOldAgeDone', true)],
      }),
      // 兜底：服丹续命（无 conditions）
      makeResult({
        id: 'death-old-age-cultivation-pill',
        text: '服下续命丹药，再图后计',
        wheelLabel: '丹药续命',
        weight: 100,
        effects: [
          fx.addLifespan(40),
          fx.setFlag('deathOldAgeDone', true),
          fx.advanceHumanTime(2),
        ],
      }),
    ],
  }),

  // ===== 九、心魔反噬（修仙/玄幻世界，高境界）=====

  makeEvent({
    id: 'death-heart-demon',
    title: '心魔反噬',
    description: '修炼日深，道心中潜伏的心魔终于苏醒。它化作你最深的执念与恐惧，试图吞噬你的神识。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [
      cond.anyOf(cond.hasFlag('heartDemonStirring'), cond.hasFlag('heart-demon-risk')),
      cond.lacksFlag('deathHeartDemonDone'),
      cond.realmAtLeast(4),
    ],
    results: [
      makeResult({
        id: 'death-heart-demon-conquer',
        text: '以道心镇压心魔',
        wheelLabel: '镇压心魔',
        weight: 55,
        effects: [
          fx.setFlag('deathHeartDemonDone', true),
          fx.clearFlag('heartDemonStirring'),
          fx.clearFlag('heart-demon-risk'),
          fx.changeCultivationProgress(60),
          fx.addKarma(15),
          fx.advanceHumanTime(2),
        ],
      }),
      makeResult({
        id: 'death-heart-demon-compromise',
        text: '与心魔妥协，各退一步',
        wheelLabel: '与心魔妥协',
        weight: 50,
        effects: [
          fx.setFlag('deathHeartDemonDone', true),
          fx.clearFlag('heart-demon-risk'),
          fx.addKarma(-20),
          fx.addTrait('corrupted'),
          fx.advanceHumanTime(2),
        ],
        riskLevel: 'risky',
      }),
      // 兜底：心魔自行退散（无 conditions）
      makeResult({
        id: 'death-heart-demon-recede',
        text: '心魔暂退，神识得安',
        wheelLabel: '心魔暂退',
        weight: 100,
        effects: [
          fx.setFlag('deathHeartDemonDone', true),
          fx.clearFlag('heart-demon-risk'),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-heart-demon-devour',
        text: '心魔吞噬神识，沦为行尸',
        wheelLabel: '沦为行尸',
        weight: 15,
        effects: [fx.death('心魔反噬，神识被吞噬'), fx.ending('death-heart-demon', '心魔反噬', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),

  // ===== 十、江湖暗算（武侠/高武世界，声望高时触发）=====

  makeEvent({
    id: 'death-ambush-martial',
    title: '江湖暗算',
    description: '你名声渐响，引来小人嫉恨。归途之中，暗处忽飞来数枚毒镖，伏兵四起。',
    category: 'combat',
    worldTypes: ['low-martial', 'high-martial'],
    triggerConditions: [
      cond.lacksFlag('deathAmbushMartialRecent'),
      cond.ageAtLeast(20),
      cond.realmAtLeast(2),
    ],
    results: [
      makeResult({
        id: 'death-ambush-martial-counter',
        text: '听声辨位，反手反击',
        wheelLabel: '反手反击',
        weight: 55,
        effects: [
          fx.setFlag('deathAmbushMartialRecent', true),
          fx.setFlag('hasEnemy', true),
          fx.addReputation(15),
          fx.changeCultivationProgress(30),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-ambush-martial-dodge',
        text: '轻功闪避，全身而退',
        wheelLabel: '轻功闪避',
        weight: 70,
        effects: [
          fx.setFlag('deathAmbushMartialRecent', true),
          fx.setFlag('injured', true),
          fx.advanceHumanTime(1),
        ],
      }),
      // 兜底：蒙面人相救（无 conditions）
      makeResult({
        id: 'death-ambush-martial-rescued',
        text: '蒙面人出手相救，化险为夷',
        wheelLabel: '化险为夷',
        weight: 100,
        effects: [
          fx.setFlag('deathAmbushMartialRecent', true),
          fx.addKarma(10),
          fx.advanceHumanTime(1),
        ],
      }),
      makeResult({
        id: 'death-ambush-martial-killed',
        text: '暗算得手，命丧荒野',
        wheelLabel: '命丧荒野',
        weight: 15,
        effects: [fx.death('遭江湖暗算，命丧荒野'), fx.ending('death-ambush', '江湖暗算', 'death')],
        riskLevel: 'deadly',
      }),
    ],
  }),
];
