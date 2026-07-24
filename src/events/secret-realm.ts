// src/events/secret-realm.ts
// 秘境/奇遇事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const SECRET_REALM_EVENTS: GameEvent[] = [
  // === 古修洞府 / 上古遗迹 / 仙府秘境 (11) ===
  makeEvent({
    id: 'sr-ancient-cave-1',
    title: '古修洞府',
    description: '山中灵气波动，你寻到一处半掩于藤蔓下的古修洞府，门楣上符文已斑驳脱落。',
    category: 'adventure',
    oneShot: true,
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'sr-ancient-cave-1-legacy', text: '入内拜祭，得古修残卷传承', wheelLabel: '残卷传承', weight: 60, effects: [fx.addTechnique('ancient-cave-fragment'), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'sr-ancient-cave-1-herb', text: '在丹房中寻到几瓶陈年丹药', wheelLabel: '陈年丹药', weight: 50, effects: [fx.addPill('ancient-qi-pill'), fx.addPill('ancient-qi-pill'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'sr-ancient-cave-1-trap', text: '触动禁制，被炸伤', wheelLabel: '触发禁制', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-ancient-cave-1-empty', text: '洞府早已被洗劫一空', wheelLabel: '空空如也', weight: 25, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-cave-2',
    title: '傀儡守门',
    description: '深入古修洞府，迎面是一尊半朽的青铜傀儡，眼眶中灵光明灭不定。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'sr-ancient-cave-2-defeat', text: '力战傀儡，破其核心', wheelLabel: '破阵得宝', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'bronze-puppet-core', name: '青铜傀儡核', grade: 'spirit', years: 800, skills: ['机关之力'] } }), fx.changeCultivationProgress(35), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sr-ancient-cave-2-sneak', text: '以神识绕行，避开关卡', wheelLabel: '潜行通过', weight: 35, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'sr-ancient-cave-2-flee', text: '傀儡凶猛，狼狈逃出', wheelLabel: '狼狈逃出', weight: 25, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-ancient-cave-2-death', text: '傀儡一拳轰碎心脉', wheelLabel: '傀儡陨落', weight: 10, effects: [fx.death('陨落于古修洞府青铜傀儡')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-cave-3',
    title: '灵脉洞府',
    description: '一处建于灵脉节点上的洞府，内里灵气凝为白雾，盘膝吐纳片刻便觉神清气爽。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'sr-ancient-cave-3-meditate', text: '于灵脉之上闭关数月', wheelLabel: '灵脉闭关', weight: 70, effects: [fx.changeCultivationProgress(80), fx.advanceHumanTime(1), fx.addLifespan(20)] }),
      makeResult({ id: 'sr-ancient-cave-3-stone', text: '凿取灵脉结晶数块', wheelLabel: '灵脉结晶', weight: 50, effects: [fx.addSpiritStones(800), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sr-ancient-cave-3-collapse', text: '灵脉异动，洞府崩塌', wheelLabel: '洞府崩塌', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-ruins-1',
    title: '上古遗迹',
    description: '荒原之上突现一座半埋沙中的上古修仙城遗迹，残破阵法仍隐隐运转。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 6],
    results: [
      makeResult({ id: 'sr-ancient-ruins-1-treasure', text: '于废墟中拾得古宝', wheelLabel: '废墟古宝', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'ruins-ancient-art', name: '上古遗宝', grade: 'treasure', years: 8000, skills: ['远古威压'] } }), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sr-ancient-ruins-1-jade', text: '拾得一枚半残玉简', wheelLabel: '半残玉简', weight: 40, effects: [fx.addTechnique('ancient-ruins-jade'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sr-ancient-ruins-1-array', text: '陷入残阵，神识受损', wheelLabel: '残阵受损', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-ancient-ruins-1-death', text: '残阵反转，绞杀闯入者', wheelLabel: '残阵陨落', weight: 8, effects: [fx.death('陨落于上古遗迹残阵')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-ruins-2',
    title: '上古仙城',
    description: '海市蜃楼中浮现一座上古仙城，灵气浓郁得几乎凝为液态，似是远古仙宗遗址。',
    category: 'adventure',
    oneShot: true,
    realmRange: [4, 8],
    results: [
      makeResult({ id: 'sr-ancient-ruins-2-immortal-art', text: '于仙宗主殿拾得仙器残片', wheelLabel: '仙器残片', weight: 40, effects: [fx.addArtifact({ artifact: { id: 'immortal-city-fragment', name: '仙宗遗器', grade: 'immortal', years: 50000, skills: ['远古仙韵', '仙威'] } }), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'sr-ancient-ruins-2-scripture', text: '在藏经阁拾得仙家功法', wheelLabel: '仙家功法', weight: 30, effects: [fx.addTechnique('immortal-city-scripture'), fx.changeCultivationProgress(80), fx.addTalent({ talentId: 'prodigy' })] }),
      makeResult({ id: 'sr-ancient-ruins-2-domain', text: '仙城中央残存领域之痕', wheelLabel: '领域之痕', weight: 15, effects: [fx.addDomain({ domain: { id: 'ancient-immortal-domain', name: '上古仙域残痕' } }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-ancient-ruins-2-guardian', text: '仙宗护阵神兽复苏', wheelLabel: '神兽阻击', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-immortal-palace-1',
    title: '仙府秘境',
    description: '苍穹裂开一道金缝，一座流光溢彩的仙府自虚空中缓缓沉落，正是传说中的紫府秘境。',
    category: 'adventure',
    oneShot: true,
    realmRange: [5, 9],
    results: [
      makeResult({ id: 'sr-immortal-palace-1-elixir', text: '于丹房得紫府仙丹', wheelLabel: '紫府仙丹', weight: 30, effects: [fx.addPill('zi-fu-immortal-pill'), fx.changeCultivationProgress(80), fx.addLifespan(200)] }),
      makeResult({ id: 'sr-immortal-palace-1-immortal-art', text: '拾得仙家遗宝', wheelLabel: '仙家遗宝', weight: 25, effects: [fx.addArtifact({ artifact: { id: 'zi-fu-immortal-art', name: '紫府仙器', grade: 'immortal', years: 100000, skills: ['紫府仙光', '万法归一'] } }), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'sr-immortal-palace-1-ban', text: '触动仙禁，被雷火灼伤', wheelLabel: '仙禁灼伤', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-immortal-palace-1-death', text: '仙禁威压，神魂俱灭', wheelLabel: '陨落仙府', weight: 12, effects: [fx.death('陨落于紫府仙禁之下')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-immortal-mansion-1',
    title: '飞升仙人遗府',
    description: '九天之上有人飞升，遗府自云端坠下，散落一片流光宝气。',
    category: 'adventure',
    oneShot: true,
    realmRange: [6, 10],
    results: [
      makeResult({ id: 'sr-immortal-mansion-1-ascend-relic', text: '拾得飞升者遗留仙器', wheelLabel: '飞升仙器', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'ascension-relic', name: '飞升者遗宝', grade: 'immortal', years: 200000, skills: ['飞升仙韵', '大道回响'] } }), fx.changeCultivationProgress(100)] }),
      makeResult({ id: 'sr-immortal-mansion-1-dao', text: '观摩飞升者道痕，顿悟', wheelLabel: '飞升道痕', weight: 25, effects: [fx.addTalent({ talentId: 'reincarnation-memory' }), fx.addTechnique('ascension-dao-scripture'), fx.changeCultivationProgress(120)] }),
      makeResult({ id: 'sr-immortal-mansion-1-domain', text: '飞升者领域残痕笼罩', wheelLabel: '领域残痕', weight: 18, effects: [fx.addDomain({ domain: { id: 'ascension-domain', name: '飞升领域残痕' } }), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'sr-immortal-mansion-1-reject', text: '仙威过盛，肉身难以承受', wheelLabel: '仙威反噬', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(8)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-fallen-immortal-cave-1',
    title: '落难仙人洞府',
    description: '一具半坐化的仙人遗蜕盘膝洞中，眉心一处黑点显示其陨于天劫，遗府灵气仍浓。',
    category: 'adventure',
    oneShot: true,
    realmRange: [4, 8],
    results: [
      makeResult({ id: 'sr-fallen-immortal-cave-1-legacy', text: '仙人遗蜕前感悟其道', wheelLabel: '感悟仙道', weight: 35, effects: [fx.addTechnique('fallen-immortal-dao'), fx.changeCultivationProgress(90), fx.addTalent({ talentId: 'reincarnation-memory' })] }),
      makeResult({ id: 'sr-fallen-immortal-cave-1-immortal-pill', text: '于蒲团下拾得仙丹', wheelLabel: '仙丹', weight: 25, effects: [fx.addPill('fallen-immortal-pill'), fx.changeCultivationProgress(60), fx.addLifespan(300)] }),
      makeResult({ id: 'sr-fallen-immortal-cave-1-immortal-art', text: '仙人遗宝被你收取', wheelLabel: '仙人遗宝', weight: 20, effects: [fx.addArtifact({ artifact: { id: 'fallen-immortal-relic', name: '仙人遗宝', grade: 'immortal', years: 80000, skills: ['残余仙威', '劫火'] } }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-fallen-immortal-cave-1-reject', text: '仙人怨气未散，反噬入侵', wheelLabel: '怨气反噬', weight: 25, effects: [fx.setFlag('heart-demon-risk', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-fallen-immortal-cave-1-death', text: '劫火余威焚尽来者', wheelLabel: '劫火焚身', weight: 10, effects: [fx.death('陨落于落难仙人劫火余威')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-tomb-1',
    title: '古墓秘葬',
    description: '荒原塌陷露出一座青石古墓，墓门封以朱砂符箓，灵气内敛不散。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'sr-ancient-tomb-1-coffin', text: '开棺拾得陪葬古宝', wheelLabel: '陪葬古宝', weight: 45, effects: [fx.addArtifact({ artifact: { id: 'tomb-coffin-art', name: '陪葬古宝', grade: 'treasure', years: 5000, skills: ['阴寒之力'] } }), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sr-ancient-tomb-1-jade', text: '拾得墓主生前玉简', wheelLabel: '墓主玉简', weight: 35, effects: [fx.addTechnique('tomb-master-jade'), fx.changeCultivationProgress(25)] }),
      makeResult({ id: 'sr-ancient-tomb-1-curse', text: '开棺触发怨咒缠身', wheelLabel: '怨咒缠身', weight: 30, effects: [fx.setFlag('cursed', true), fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-tomb-2',
    title: '帝王古墓',
    description: '山腹中藏着一座规模宏大的帝王古墓，金碧辉煌却阴气森森，阵法层层。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-ancient-tomb-2-imperial-art', text: '入主墓室，得帝王遗宝', wheelLabel: '帝王遗宝', weight: 35, effects: [fx.addArtifact({ artifact: { id: 'imperial-tomb-art', name: '帝王遗宝', grade: 'treasure', years: 8000, skills: ['王道威压', '龙气'] } }), fx.changeCultivationProgress(45), fx.addTitle('imperial-tomb-raider')] }),
      makeResult({ id: 'sr-ancient-tomb-2-maid', text: '于偏殿拾得陪葬丹药', wheelLabel: '陪葬丹药', weight: 35, effects: [fx.addPill('imperial-tomb-pill'), fx.addPill('imperial-tomb-pill'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'sr-ancient-tomb-2-mechanism', text: '触机关，被流矢所伤', wheelLabel: '机关伤人', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-ancient-tomb-2-death', text: '触发护陵大阵，化为血雾', wheelLabel: '护陵陨落', weight: 12, effects: [fx.death('陨落于帝王古墓护陵大阵')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-immortal-fate-1',
    title: '仙缘巧合',
    description: '雨后山道上空无一物，唯独你脚下一枚石子泛起淡金光晕，似有仙缘指引。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'sr-immortal-fate-1-treasure', text: '循金光寻得仙家遗物', wheelLabel: '仙家遗物', weight: 35, effects: [fx.addArtifact({ artifact: { id: 'fate-immortal-art', name: '仙缘遗物', grade: 'immortal', years: 60000, skills: ['仙缘指引', '回光返照'] } }), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'sr-immortal-fate-1-talent', text: '仙缘点化，开启天赋', wheelLabel: '仙缘点化', weight: 30, effects: [fx.addTalent({ talentId: 'heaven-defying' }), fx.changeCultivationProgress(60), fx.addLifespan(100)] }),
      makeResult({ id: 'sr-immortal-fate-1-past-life', text: '仙缘勾连前世记忆', wheelLabel: '前世记忆', weight: 25, effects: [fx.setPastLife({ id: 'fate-past-life', name: '仙缘前世' }), fx.addTalent({ talentId: 'reincarnation-memory' }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-immortal-fate-1-mirage', text: '金光散去，原是海市幻象', wheelLabel: '幻象一场', weight: 25, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 天材地宝现世 / 灵脉 / 异宝 (6) ===
  makeEvent({
    id: 'sr-treasure-spring-1',
    title: '灵泉涌出',
    description: '地下灵脉突涌，一眼灵泉自石缝中喷薄而出，泉水清澈却凝如玉液。',
    category: 'adventure',
    oneShot: true,
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'sr-treasure-spring-1-bathe', text: '入泉沐浴，洗毛伐髓', wheelLabel: '洗毛伐髓', weight: 60, effects: [fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'sharp-mind' }), fx.addLifespan(10)] }),
      makeResult({ id: 'sr-treasure-spring-1-collect', text: '收取灵泉水数瓶', wheelLabel: '灵泉玉液', weight: 50, effects: [fx.addHerb('spirit-spring-water'), fx.addHerb('spirit-spring-water'), fx.addHerb('spirit-spring-water'), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'sr-treasure-spring-1-guardian', text: '守护灵兽苏醒，被击退', wheelLabel: '被击退', weight: 25, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-treasure-vein-1',
    title: '灵脉异动',
    description: '大地深处传来闷响，整条灵脉如苏醒巨龙般脉动，灵气冲天而起。',
    category: 'adventure',
    oneShot: true,
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sr-treasure-vein-1-cultivate', text: '盘膝吐纳，吸纳脉气', wheelLabel: '吸纳脉气', weight: 55, effects: [fx.changeCultivationProgress(80), fx.addLifespan(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-treasure-vein-1-stone', text: '掘地取灵石数枚', wheelLabel: '灵石脉心', weight: 45, effects: [fx.addSpiritStones(1500), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-treasure-vein-1-quake', text: '灵脉暴动，地裂崩塌', wheelLabel: '地脉崩塌', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-treasure-emerge-1',
    title: '异宝出世',
    description: '夜空骤亮，一道宝光自地底冲霄而上，方圆百里灵气为之震荡。',
    category: 'artifact',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-treasure-emerge-1-treasure', text: '抢占先机，收得异宝', wheelLabel: '收得异宝', weight: 40, effects: [fx.addArtifact({ artifact: { id: 'emerging-treasure', name: '出世异宝', grade: 'treasure', years: 10000, skills: ['宝光冲霄', '灵气聚引'] } }), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'lucky-star' })] }),
      makeResult({ id: 'sr-treasure-emerge-1-fight', text: '与同阶修士争抢异宝', wheelLabel: '争抢异宝', weight: 35, effects: [fx.setFlag('injured', true), fx.addArtifact({ artifact: { id: 'emerging-treasure-shard', name: '异宝残片', grade: 'spirit', years: 3000, skills: ['残余宝光'] } }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-treasure-emerge-1-fail', text: '异宝被强者截走', wheelLabel: '宝失于人', weight: 30, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sr-treasure-emerge-1-backfire', text: '强行收取被宝光反噬', wheelLabel: '宝光反噬', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-treasure-herb-1',
    title: '仙草现世',
    description: '深谷之中一株千年灵药忽然成精化形，化作青衣童子绕树而走，灵气四溢。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-treasure-herb-1-catch', text: '一番追逐，捕获灵药', wheelLabel: '捕获灵药', weight: 45, effects: [fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.changeCultivationProgress(40), fx.addTalent({ talentId: 'alchemy-talent' })] }),
      makeResult({ id: 'sr-treasure-herb-1-trade', text: '与药童约定，每年取一叶', wheelLabel: '结契取叶', weight: 30, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addLifespan(50), fx.addKarma(15)] }),
      makeResult({ id: 'sr-treasure-herb-1-release', text: '不忍伤其灵智，放其离去', wheelLabel: '放生灵药', weight: 25, effects: [fx.addKarma(30), fx.addTalent({ talentId: 'lucky-star' }), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'sr-treasure-herb-1-escape', text: '药童遁去无踪', wheelLabel: '药童遁去', weight: 25, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sr-treasure-mushroom-1',
    title: '灵芝化形',
    description: '朽木之上的一株万年灵芝忽地化为人形，自称已悟大道，欲与人论道。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sr-treasure-mushroom-1-discuss', text: '与灵芝论道三日三夜', wheelLabel: '论道悟法', weight: 50, effects: [fx.addTechnique('mushroom-dao'), fx.changeCultivationProgress(60), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'sr-treasure-mushroom-1-harvest', text: '趁其不备收取灵芝', wheelLabel: '收取灵芝', weight: 30, effects: [fx.addHerb('millennium-herb'), fx.changeCultivationProgress(35), fx.addKarma(-20)] }),
      makeResult({ id: 'sr-treasure-mushroom-1-friend', text: '与灵芝结为道友', wheelLabel: '结为道友', weight: 25, effects: [fx.addTrait('herb-friend'), fx.addLifespan(80), fx.addKarma(20)] }),
    ],
  }),

  makeEvent({
    id: 'sr-treasure-stone-1',
    title: '灵石矿脉',
    description: '荒山裂开一道深缝，露出一片未被开采的灵石矿脉，灵光闪烁诱人。',
    category: 'adventure',
    oneShot: true,
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'sr-treasure-stone-1-mine', text: '开矿数日，得灵石一袋', wheelLabel: '开矿取石', weight: 60, effects: [fx.addSpiritStones(800), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-treasure-stone-1-rare', text: '深处发现极品灵石', wheelLabel: '极品灵石', weight: 30, effects: [fx.addSpiritStones(2500), fx.addHerb('rare-herb'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sr-treasure-stone-1-collapse', text: '矿洞塌方，险些葬身', wheelLabel: '矿洞塌方', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  // === 神兽现世 (4) ===
  makeEvent({
    id: 'sr-divine-beast-1',
    title: '麒麟幼崽',
    description: '山涧中传来稚嫩嘶鸣，一只通体金鳞的麒麟幼崽正在溪边挣扎，似与母兽走散。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-divine-beast-1-raise', text: '收养麒麟幼崽，结契共生', wheelLabel: '收养麒麟', weight: 35, effects: [fx.addBloodline('qilin-blood'), fx.addTrait('beast-friend'), fx.addTalent({ talentId: 'beast-tamer' }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-divine-beast-1-help', text: '助其寻母，得母兽馈赠', wheelLabel: '助其寻母', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'qilin-mother-gift', name: '麒麟母馈', grade: 'immortal', years: 30000, skills: ['瑞兽赐福', '气运加身'] } }), fx.addKarma(40), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sr-divine-beast-1-kill', text: '杀害幼崽，取其血肉', wheelLabel: '害崽取血', weight: 15, effects: [fx.addBloodline('qilin-blood'), fx.addHerb('divine-beast-flesh'), fx.addKarma(-80), fx.setFlag('heart-demon-risk', true), fx.changeCultivationProgress(60)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-divine-beast-1-flee', text: '母兽归来，仓皇遁去', wheelLabel: '仓皇遁去', weight: 25, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sr-divine-beast-2',
    title: '真龙幼龙',
    description: '海底沟壑中一颗巨蛋自行裂开，一条浑身金鳞的幼龙蜿蜒而出，仰头望向于你。',
    category: 'bloodline',
    oneShot: true,
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'sr-divine-beast-2-contract', text: '与幼龙结契，血脉共鸣', wheelLabel: '血脉共鸣', weight: 30, effects: [fx.addBloodline('true-dragon-blood'), fx.addTrait('dragon-friend'), fx.addTalent({ talentId: 'beast-tamer' }), fx.changeCultivationProgress(80), fx.addLifespan(200)] }),
      makeResult({ id: 'sr-divine-beast-2-teach', text: '幼龙以龙语传授龙族秘法', wheelLabel: '龙语传法', weight: 30, effects: [fx.addTechnique('true-dragon-scripture'), fx.addBloodline('azure-dragon-blood'), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'sr-divine-beast-2-help', text: '护幼龙归海，得龙族馈赠', wheelLabel: '护龙归海', weight: 25, effects: [fx.addArtifact({ artifact: { id: 'dragon-clan-gift', name: '龙族馈赠', grade: 'immortal', years: 60000, skills: ['龙威', '海族之力'] } }), fx.addKarma(50), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-divine-beast-2-slay', text: '弑龙取血，龙族追杀', wheelLabel: '弑龙取血', weight: 12, effects: [fx.addBloodline('true-dragon-blood'), fx.addKarma(-120), fx.setFlag('wanted-by-sect', true), fx.setFlag('heart-demon-risk', true), fx.changeCultivationProgress(100)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-divine-beast-3',
    title: '凤凰涅槃',
    description: '九天之上火光骤起，一只浑身燃烧的凤凰自焚而落，正在涅槃之中，火光诱人。',
    category: 'bloodline',
    oneShot: true,
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'sr-divine-beast-3-witness', text: '旁观涅槃，悟凤凰真火', wheelLabel: '悟凤凰火', weight: 30, effects: [fx.addBloodline('true-phoenix-blood'), fx.addTechnique('phoenix-nirvana-fire'), fx.changeCultivationProgress(100), fx.addLifespan(300)] }),
      makeResult({ id: 'sr-divine-beast-3-feather', text: '拾得一根涅槃凤羽', wheelLabel: '涅槃凤羽', weight: 25, effects: [fx.addArtifact({ artifact: { id: 'phoenix-nirvana-feather', name: '涅槃凤羽', grade: 'divine', years: 200000, skills: ['南明离火', '涅槃之力'] } }), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'sr-divine-beast-3-rescue', text: '护其涅槃完成', wheelLabel: '护凤凰涅槃', weight: 20, effects: [fx.addBloodline('true-phoenix-blood'), fx.addKarma(60), fx.addTitle('phoenix-guardian'), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'sr-divine-beast-3-death', text: '凤凰真火焚身，化为灰烬', wheelLabel: '焚身陨落', weight: 12, effects: [fx.death('被凤凰涅槃真火焚身而亡')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-divine-beast-4',
    title: '鲲鹏现身',
    description: '北冥深处巨浪滔天，一尾数百丈的鲲鹏冲天而起，化形为鹏，遮天蔽日。',
    category: 'bloodline',
    oneShot: true,
    realmRange: [6, 11],
    results: [
      makeResult({ id: 'sr-divine-beast-4-blessing', text: '鲲鹏垂青，赐其血脉', wheelLabel: '鲲鹏赐血', weight: 25, effects: [fx.addBloodline('kunpeng-blood'), fx.addTechnique('kunpeng-scripture'), fx.changeCultivationProgress(120), fx.addLifespan(500)] }),
      makeResult({ id: 'sr-divine-beast-4-feather', text: '拾得鲲鹏落羽', wheelLabel: '鲲鹏落羽', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'kunpeng-feather', name: '鲲鹏羽', grade: 'divine', years: 300000, skills: ['风雷之力', '吞噬天地'] } }), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'sr-divine-beast-4-ride', text: '鲲鹏俯身载你一程', wheelLabel: '乘鲲鹏行', weight: 20, effects: [fx.addTalent({ talentId: 'lucky-star' }), fx.addReputation(100), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sr-divine-beast-4-death', text: '鲲鹏一吸，将你吞入腹中', wheelLabel: '鲲鹏吞身', weight: 10, effects: [fx.death('被鲲鹏一口吞噬')], riskLevel: 'deadly' }),
    ],
  }),

  // === 神秘老者 (4) ===
  makeEvent({
    id: 'sr-old-man-1',
    title: '弈棋老人',
    description: '深山古松下一白发老者独弈棋局，见你至，邀你落子一局。',
    category: 'special',
    oneShot: true,
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'sr-old-man-1-win', text: '棋艺超群，胜老者一局', wheelLabel: '胜老者', weight: 30, effects: [fx.addTalent({ talentId: 'prodigy' }), fx.addTechnique('chess-dao-insight'), fx.changeCultivationProgress(50), fx.addLifespan(20)] }),
      makeResult({ id: 'sr-old-man-1-lose', text: '虽败犹荣，老者点化', wheelLabel: '老者点化', weight: 50, effects: [fx.addTalent({ talentId: 'sharp-mind' }), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sr-old-man-1-listen', text: '静观棋局，悟天地之理', wheelLabel: '观棋悟道', weight: 35, effects: [fx.addTechnique('chess-dao-insight'), fx.changeCultivationProgress(25)] }),
    ],
  }),

  makeEvent({
    id: 'sr-old-man-2',
    title: '落难前辈',
    description: '荒野中一名浑身是血的老修士倒在路边，气息奄奄，似遭仇家追杀。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-old-man-2-save', text: '舍命相救，护其脱险', wheelLabel: '舍命相救', weight: 45, effects: [fx.addTechnique('senior-repayment-sutra'), fx.addArtifact({ artifact: { id: 'senior-relic', name: '前辈遗物', grade: 'treasure', years: 6000, skills: ['前辈恩泽'] } }), fx.addKarma(50), fx.addReputation(80), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-old-man-2-kill', text: '趁火打劫，取其储物袋', wheelLabel: '趁火打劫', weight: 25, effects: [fx.addSpiritStones(3000), fx.addArtifact({ artifact: { id: 'senior-storage-art', name: '前辈储物宝', grade: 'treasure', years: 5000, skills: ['前辈遗宝'] } }), fx.addKarma(-100), fx.setFlag('heart-demon-risk', true)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-old-man-2-ignore', text: '明哲保身，匆匆离去', wheelLabel: '明哲保身', weight: 30, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sr-old-man-2-die', text: '救人心切，被追兵所杀', wheelLabel: '救人身亡', weight: 15, effects: [fx.death('为救前辈而被追兵所杀')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-old-man-3',
    title: '醉道人',
    description: '城中酒肆一名衣衫褴褛的醉道人拉着你的衣袖，絮絮叨叨说有仙缘要送你。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sr-old-man-3-teach', text: '醉道人醉中传你真诀', wheelLabel: '醉传真诀', weight: 45, effects: [fx.addTechnique('drunk-dao-scripture'), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'sr-old-man-3-pill', text: '醉道人塞你一枚怪丹', wheelLabel: '怪丹入腹', weight: 35, effects: [fx.addPill('drunk-dao-pill'), fx.changeCultivationProgress(40), fx.addLifespan(30)] }),
      makeResult({ id: 'sr-old-man-3-drink', text: '陪醉道人痛饮三日', wheelLabel: '痛饮三日', weight: 30, effects: [fx.addTalent({ talentId: 'iron-will' }), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sr-old-man-3-crazy', text: '醉道人忽地翻脸行凶', wheelLabel: '醉道人翻脸', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-old-man-4',
    title: '大能寻传人',
    description: '云海之上凭空出现一名神色淡漠的玄衣老者，目光炯炯打量你良久，开口道："可愿做吾关门弟子？"',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'sr-old-man-4-accept', text: '叩拜为师，得大能传承', wheelLabel: '拜师大能', weight: 35, effects: [fx.addTechnique('mighty-one-scripture'), fx.addArtifact({ artifact: { id: 'master-token', name: '师门信物', grade: 'immortal', years: 80000, skills: ['师门庇护', '大道传承'] } }), fx.addTalent({ talentId: 'prodigy' }), fx.addTitle('mighty-disciple'), fx.changeCultivationProgress(100), fx.addLifespan(200)] }),
      makeResult({ id: 'sr-old-man-4-test', text: '老者出题考校，得偿所愿', wheelLabel: '考验通过', weight: 30, effects: [fx.addTechnique('mighty-test-scripture'), fx.addDomain({ domain: { id: 'mighty-master-domain', name: '大能道域' } }), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'sr-old-man-4-decline', text: '婉拒师恩，独立修行', wheelLabel: '婉拒师恩', weight: 20, effects: [fx.addKarma(10), fx.addTitle('independent-cultivator'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sr-old-man-4-anger', text: '触怒大能，被一掌打飞', wheelLabel: '触怒大能', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  // === 镜中世界 / 梦境 / 时空裂缝 / 前世缘 (4) ===
  makeEvent({
    id: 'sr-mirror-world-1',
    title: '古镜异世',
    description: '古董摊上一面青铜古镜忽然映出另一番天地，镜中人影正似你，却生活在另一个世界。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'sr-mirror-world-1-enter', text: '纵身入镜，游历镜中世界', wheelLabel: '入镜游历', weight: 35, effects: [fx.changeCultivationProgress(70), fx.addTalent({ talentId: 'reincarnation-memory' }), fx.addTechnique('mirror-world-scripture'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-mirror-world-1-treasure', text: '镜中拾得一件反照之宝', wheelLabel: '镜中遗宝', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'mirror-world-art', name: '镜中宝', grade: 'treasure', years: 10000, skills: ['镜花水月', '虚实相生'] } }), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sr-mirror-world-1-confusion', text: '镜中世界错乱，神智受损', wheelLabel: '镜中错乱', weight: 25, effects: [fx.setFlag('heart-demon-risk', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-mirror-world-1-death', text: '镜中世界崩塌，魂困镜内', wheelLabel: '魂困镜中', weight: 10, effects: [fx.death('魂困于镜中世界不得脱身')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-dream-cultivation-1',
    title: '梦中悟道',
    description: '入定后你做了一个奇梦，梦中有人在云端为你讲道，醒来时枕边竟真有半卷残书。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'sr-dream-cultivation-1-insight', text: '梦中讲道带来顿悟', wheelLabel: '梦中顿悟', weight: 50, effects: [fx.addTechnique('dream-dao-scripture'), fx.changeCultivationProgress(70), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'sr-dream-cultivation-1-scripture', text: '枕边残书乃梦中所得', wheelLabel: '梦中残书', weight: 30, effects: [fx.addTechnique('dream-relic-scripture'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sr-dream-cultivation-1-demon', text: '梦中陷入心魔，惊醒后大汗淋漓', wheelLabel: '梦魇入心', weight: 25, effects: [fx.setFlag('heart-demon-risk', true), fx.changeCultivationProgress(-10), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-time-rift-1',
    title: '时空裂缝',
    description: '虚空中骤然裂开一道时空裂缝，裂缝内可见远古洪荒景象，灵气逆流汹涌。',
    category: 'special',
    oneShot: true,
    realmRange: [5, 9],
    results: [
      makeResult({ id: 'sr-time-rift-1-past', text: '入裂缝窥见上古修炼之法', wheelLabel: '窥上古法', weight: 30, effects: [fx.addTechnique('ancient-time-scripture'), fx.addTalent({ talentId: 'reincarnation-memory' }), fx.changeCultivationProgress(90)] }),
      makeResult({ id: 'sr-time-rift-1-future', text: '入裂缝窥见未来天机', wheelLabel: '窥未来机', weight: 25, effects: [fx.addTalent({ talentId: 'prophecy' }), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'sr-time-rift-1-treasure', text: '裂缝边缘拾得失落之物', wheelLabel: '失落之物', weight: 25, effects: [fx.addArtifact({ artifact: { id: 'time-rift-relic', name: '失落之物', grade: 'immortal', years: 80000, skills: ['时空之力', '远古回响'] } }), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'sr-time-rift-1-confusion', text: '时空错乱，神智混乱', wheelLabel: '时空错乱', weight: 25, effects: [fx.setFlag('heart-demon-risk', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-time-rift-1-death', text: '被时空裂缝吞噬', wheelLabel: '时空吞噬', weight: 12, effects: [fx.death('被时空裂缝吞噬，魂飞魄散')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-past-life-1',
    title: '前世之物',
    description: '一缕奇异的牵引自远方而来，似乎前世所遗之物正在召唤于你。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasPastLife()],
    results: [
      makeResult({ id: 'sr-past-life-1-relic', text: '循引召寻得前世遗物', wheelLabel: '前世遗物', weight: 35, effects: [fx.addArtifact({ artifact: { id: 'past-life-relic', name: '前世遗宝', grade: 'immortal', years: 100000, skills: ['前世记忆', '宿命牵引'] } }), fx.addTalent({ talentId: 'reincarnation-memory' }), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'sr-past-life-1-technique', text: '前世所修功法涌入识海', wheelLabel: '前世功法', weight: 30, effects: [fx.addTechnique('past-life-scripture'), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'sr-past-life-1-domain', text: '前世道域残痕苏醒', wheelLabel: '前世道域', weight: 18, effects: [fx.addDomain({ domain: { id: 'past-life-domain', name: '前世道域' } }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-past-life-1-conflict', text: '前世记忆冲击今世道心', wheelLabel: '记忆冲突', weight: 25, effects: [fx.setFlag('heart-demon-risk', true), fx.changeCultivationProgress(-15), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 龙宫宝库 / 凤栖梧桐 (3) ===
  makeEvent({
    id: 'sr-dragon-palace-1',
    title: '海底龙宫',
    description: '深海之中一座流光宝气的龙宫若隐若现，宫门大开，似是被天劫摧毁后无人看守。',
    category: 'adventure',
    oneShot: true,
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'sr-dragon-palace-1-treasure', text: '于宝库中拾得龙宫遗宝', wheelLabel: '龙宫遗宝', weight: 35, effects: [fx.addArtifact({ artifact: { id: 'dragon-palace-immortal-art', name: '龙宫遗宝', grade: 'immortal', years: 80000, skills: ['龙威', '海族之力'] } }), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'sr-dragon-palace-1-blood', text: '于龙床前得龙血洗礼', wheelLabel: '龙血洗礼', weight: 25, effects: [fx.addBloodline('true-dragon-blood'), fx.addLifespan(300), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'sr-dragon-palace-1-scripture', text: '于偏殿拾得龙族秘法', wheelLabel: '龙族秘法', weight: 30, effects: [fx.addTechnique('dragon-palace-scripture'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-dragon-palace-1-guardian', text: '惊醒护宫蛟龙，被追杀', wheelLabel: '蛟龙追杀', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-dragon-palace-1-death', text: '护宫大阵启动，化为血水', wheelLabel: '龙宫陨落', weight: 10, effects: [fx.death('陨落于龙宫护阵之下')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sr-phoenix-tree-1',
    title: '凤栖梧桐',
    description: '荒原之上突生一株百丈梧桐，枝头停着一只通体雪白的雏凤，正对你婉转鸣叫。',
    category: 'bloodline',
    oneShot: true,
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'sr-phoenix-tree-1-blessing', text: '雏凤垂青，赐你凤凰血脉', wheelLabel: '雏凤赐血', weight: 30, effects: [fx.addBloodline('true-phoenix-blood'), fx.addTechnique('phoenix-scripture'), fx.addLifespan(400), fx.changeCultivationProgress(90)] }),
      makeResult({ id: 'sr-phoenix-tree-1-feather', text: '拾得一根雏凤落羽', wheelLabel: '雏凤落羽', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'phoenix-feather-art', name: '雏凤之羽', grade: 'divine', years: 150000, skills: ['南明离火', '凤凰余韵'] } }), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'sr-phoenix-tree-1-fruit', text: '摘得梧桐神果一枚', wheelLabel: '梧桐神果', weight: 25, effects: [fx.addHerb('phoenix-tree-fruit'), fx.addLifespan(200), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-phoenix-tree-1-guardian', text: '母凤归来，啄伤来犯者', wheelLabel: '母凤来袭', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-dragon-palace-2',
    title: '蛟龙秘藏',
    description: '湖底深处有一处蛟龙遗府，蛟龙已化龙飞升，留下一堆未带走的宝物。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-dragon-palace-2-treasure', text: '于蛟龙遗府拾得宝物', wheelLabel: '蛟龙遗宝', weight: 45, effects: [fx.addArtifact({ artifact: { id: 'jiao-relic-art', name: '蛟龙遗宝', grade: 'treasure', years: 8000, skills: ['蛟龙之力', '水族亲和'] } }), fx.changeCultivationProgress(45)] }),
      makeResult({ id: 'sr-dragon-palace-2-blood', text: '于蛟龙遗蜕前得蛟血', wheelLabel: '蛟血洗礼', weight: 30, effects: [fx.addBloodline('azure-dragon-blood'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-dragon-palace-2-pill', text: '于丹房拾得蛟龙内丹', wheelLabel: '蛟龙内丹', weight: 25, effects: [fx.addPill('jiao-inner-pill'), fx.changeCultivationProgress(40), fx.addLifespan(80)] }),
      makeResult({ id: 'sr-dragon-palace-2-death', text: '惊醒未化形的蛟龙分身', wheelLabel: '蛟龙反扑', weight: 12, effects: [fx.death('陨落于蛟龙分身反扑')], riskLevel: 'deadly' }),
    ],
  }),

  // === 远古战场 (3) ===
  makeEvent({
    id: 'sr-ancient-battle-1',
    title: '远古战场',
    description: '荒原之上遍布锈蚀兵刃与半石化尸骸，残存杀气扑面而来，是一片远古战场遗迹。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-ancient-battle-1-weapon', text: '于尸骸中拾得未锈古兵', wheelLabel: '远古古兵', weight: 40, effects: [fx.addArtifact({ artifact: { id: 'ancient-battle-weapon', name: '远古古兵', grade: 'treasure', years: 10000, skills: ['杀伐之气', '远古兵韵'] } }), fx.changeCultivationProgress(35)] }),
      makeResult({ id: 'sr-ancient-battle-1-insight', text: '于战场中央悟杀伐之道', wheelLabel: '悟杀伐道', weight: 35, effects: [fx.addTechnique('ancient-battle-killer-scripture'), fx.changeCultivationProgress(45), fx.addKarma(-20)] }),
      makeResult({ id: 'sr-ancient-battle-1-spirit', text: '为残魂超度，得善业', wheelLabel: '超度残魂', weight: 25, effects: [fx.addKarma(40), fx.addReputation(50), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sr-ancient-battle-1-resent', text: '战场怨气入体，魔障难消', wheelLabel: '怨气入体', weight: 20, effects: [fx.setFlag('heart-demon-risk', true), fx.setFlag('cursed', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-battle-2',
    title: '战场之灵',
    description: '远古战场中央凝聚出一尊半透明的人形战场之灵，似是当年统帅残识所化。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 8],
    results: [
      makeResult({ id: 'sr-ancient-battle-2-acknowledge', text: '战场之灵认可你的杀伐', wheelLabel: '之灵认可', weight: 30, effects: [fx.addTechnique('ancient-general-scripture'), fx.addArtifact({ artifact: { id: 'general-halberd', name: '统帅战戟', grade: 'immortal', years: 50000, skills: ['统帅之威', '杀伐之气'] } }), fx.addTitle('ancient-battle-inheritor'), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'sr-ancient-battle-2-fight', text: '与战场之灵鏖战获胜', wheelLabel: '鏖战之灵', weight: 30, effects: [fx.addTalent({ talentId: 'iron-will' }), fx.addTechnique('battle-spirit-killer'), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'sr-ancient-battle-2-domain', text: '战场之灵授予领域之痕', wheelLabel: '领域之痕', weight: 18, effects: [fx.addDomain({ domain: { id: 'battle-field-domain', name: '杀伐领域' } }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-ancient-battle-2-curse', text: '战场之灵诅咒缠身', wheelLabel: '之灵诅咒', weight: 20, effects: [fx.setFlag('cursed', true), fx.setFlag('heart-demon-risk', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-ancient-battle-3',
    title: '战场怨灵',
    description: '深夜远古战场怨灵齐出，遮天蔽日的鬼影向你扑来，杀气森寒入骨。',
    category: 'special',
    oneShot: true,
    realmRange: [5, 9],
    results: [
      makeResult({ id: 'sr-ancient-battle-3-purify', text: '施展佛道之力，超度怨灵', wheelLabel: '超度怨灵', weight: 30, effects: [fx.addKarma(80), fx.addReputation(100), fx.addTalent({ talentId: 'iron-will' }), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'sr-ancient-battle-3-absorb', text: '以邪法吞噬怨灵之力', wheelLabel: '吞噬怨灵', weight: 25, effects: [fx.addTechnique('wraith-devour-scripture'), fx.addKarma(-100), fx.setFlag('heart-demon-risk', true), fx.changeCultivationProgress(120)], riskLevel: 'risky' }),
      makeResult({ id: 'sr-ancient-battle-3-flee', text: '怨灵过多，狼狈遁走', wheelLabel: '狼狈遁走', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sr-ancient-battle-3-death', text: '怨灵入体，魂飞魄散', wheelLabel: '怨灵噬魂', weight: 15, effects: [fx.death('被远古战场怨灵吞噬魂魄')], riskLevel: 'deadly' }),
    ],
  }),

  // === 石碑 / 碑文 (3) ===
  makeEvent({
    id: 'sr-stone-tablet-1',
    title: '神秘石碑',
    description: '山腹深处一尊青石古碑凭空而立，碑上文字如蝌蚪游动，似在向你低语。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sr-stone-tablet-1-insight', text: '凝神观碑，感悟碑文之道', wheelLabel: '观碑悟道', weight: 50, effects: [fx.addTechnique('stone-tablet-scripture'), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'sr-stone-tablet-1-copy', text: '拓印碑文以备后日参悟', wheelLabel: '拓印碑文', weight: 35, effects: [fx.addTechnique('stone-tablet-rubbing'), fx.changeCultivationProgress(25)] }),
      makeResult({ id: 'sr-stone-tablet-1-backlash', text: '碑文道韵过盛，识海受损', wheelLabel: '识海受损', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-stone-tablet-2',
    title: '道纹石碑',
    description: '山顶云雾中一尊汉白玉石碑自生道纹，纹路流转间似有天地法则显化。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sr-stone-tablet-2-comprehend', text: '观道纹顿悟法则', wheelLabel: '顿悟法则', weight: 35, effects: [fx.addTechnique('dao-pattern-scripture'), fx.addDomain({ domain: { id: 'dao-pattern-domain', name: '道纹领域' } }), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'sr-stone-tablet-2-talent', text: '道纹点化，开启悟性', wheelLabel: '道纹点化', weight: 35, effects: [fx.addTalent({ talentId: 'prodigy' }), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-stone-tablet-2-rubbing', text: '拓下道纹以供参悟', wheelLabel: '拓道纹', weight: 30, effects: [fx.addTechnique('dao-pattern-rubbing'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sr-stone-tablet-2-backlash', text: '强行参悟，神识反噬', wheelLabel: '神识反噬', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-stone-tablet-3',
    title: '上古碑文',
    description: '荒漠深处一尊漆黑石碑通天而立，碑上文字无人能识，却透着上古洪荒气息。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'sr-stone-tablet-3-decipher', text: '识得上古文字，悟碑文真义', wheelLabel: '识上古文', weight: 25, effects: [fx.addTechnique('ancient-tablet-scripture'), fx.addTalent({ talentId: 'reincarnation-memory' }), fx.changeCultivationProgress(90), fx.addLifespan(100)] }),
      makeResult({ id: 'sr-stone-tablet-3-domain', text: '碑文道韵化为你之道域', wheelLabel: '碑文道域', weight: 20, effects: [fx.addDomain({ domain: { id: 'ancient-tablet-domain', name: '上古碑文道域' } }), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'sr-stone-tablet-3-fragment', text: '拓下部分碑文残篇', wheelLabel: '拓碑残篇', weight: 35, effects: [fx.addTechnique('ancient-tablet-fragment'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'sr-stone-tablet-3-curse', text: '碑文含上古诅咒，缠上闯入者', wheelLabel: '碑文诅咒', weight: 20, effects: [fx.setFlag('cursed', true), fx.setFlag('heart-demon-risk', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 山神土地 / 灵脉源头 (2) ===
  makeEvent({
    id: 'sr-mountain-god-1',
    title: '山神显灵',
    description: '入山采药时一阵清风拂过，半空浮现一位白须土地神，似有话要对你讲。',
    category: 'special',
    oneShot: true,
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'sr-mountain-god-1-guide', text: '山神指引，寻得山中宝地', wheelLabel: '山神指引', weight: 50, effects: [fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addSpiritStones(500), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'sr-mountain-god-1-teach', text: '山神传你山川风水之术', wheelLabel: '风水之术', weight: 35, effects: [fx.addTechnique('mountain-god-scripture'), fx.addTalent({ talentId: 'sharp-mind' }), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sr-mountain-god-1-task', text: '山神托你驱赶山中妖邪', wheelLabel: '驱赶妖邪', weight: 30, effects: [fx.addKarma(30), fx.addReputation(40), fx.addSpiritStones(300), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-mountain-god-1-offend', text: '不慎冲撞山神，被一阵风刮走', wheelLabel: '冲撞山神', weight: 20, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sr-spirit-spring-1',
    title: '灵脉源头',
    description: '循灵气波动深入山腹，终寻得一处灵脉源头，灵气如泉涌般喷薄而出。',
    category: 'adventure',
    oneShot: true,
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'sr-spirit-spring-1-cultivate', text: '于源头闭关修炼', wheelLabel: '源头闭关', weight: 45, effects: [fx.changeCultivationProgress(100), fx.addLifespan(100), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sr-spirit-spring-1-collect', text: '收取源头灵液数瓶', wheelLabel: '源头灵液', weight: 40, effects: [fx.addHerb('spirit-spring-water'), fx.addHerb('spirit-spring-water'), fx.addHerb('spirit-spring-water'), fx.addHerb('spirit-spring-water'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'sr-spirit-spring-1-stone', text: '掘取脉心灵石一袋', wheelLabel: '脉心灵石', weight: 35, effects: [fx.addSpiritStones(3000), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sr-spirit-spring-1-collapse', text: '源头灵气暴走，山崩地裂', wheelLabel: '源头暴走', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),
];
