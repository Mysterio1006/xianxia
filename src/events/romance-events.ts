// src/events/romance-events.ts
// 情缘事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const ROMANCE_EVENTS: GameEvent[] = [
  // === 邂逅道侣 (8 个) ===
  makeEvent({
    id: 'rm-meet-saved-1',
    title: '危难逢君·被道侣所救',
    description: '你与邪修斗法身受重伤，跌落荒野。昏迷前恍惚见一道身影掠至，将你抱起。醒来时已在洞府之中，一位气质出尘的修士正在为你渡气疗伤。',
    category: 'romance',
    oneShot: true,
    realmRange: [1, 7],
    triggerConditions: [cond.lacksFlag('metCompanion')],
    results: [
      makeResult({ id: 'rm-meet-saved-1-grateful', text: '以身相许，结为道侣', wheelLabel: '以身相许', weight: 60, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.changeCultivationProgress(20), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-saved-1-friend', text: '拜为知己，他日必报', wheelLabel: '拜为知己', weight: 50, effects: [fx.setFlag('metCompanion', true), fx.setFlag('metRmSaviorFriend', true), fx.addReputation(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-saved-1-cold', text: '冷言道谢，独自离去', wheelLabel: '冷言离去', weight: 25, effects: [fx.setFlag('metCompanion', true), fx.addKarma(-3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-meet-save-1',
    title: '危难逢君·救彼于厄',
    description: '深山妖兽出没处，传来女子/男子惊呼求救之声。你赶到时，见一位修士正被三头妖狼围攻，已是强弩之末。',
    category: 'romance',
    oneShot: true,
    realmRange: [1, 7],
    triggerConditions: [cond.lacksFlag('metCompanion')],
    results: [
      makeResult({ id: 'rm-meet-save-1-hero', text: '奋力斩妖，舍身相救', wheelLabel: '舍身相救', weight: 70, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.addKarma(15), fx.addReputation(15), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-save-1-aid', text: '远程助阵，礼尚往来', wheelLabel: '远程助阵', weight: 50, effects: [fx.setFlag('metCompanion', true), fx.setFlag('metRmSavedFriend', true), fx.addKarma(5), fx.addSpiritStones(50), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-save-1-late', text: '赶到时已晚，人已陨落', wheelLabel: '为时已晚', weight: 25, effects: [fx.setFlag('metCompanion', true), fx.addKarma(-5), fx.addTrait('grief'), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'rm-meet-sect-assign-1',
    title: '宗门指派·阴阳双修',
    description: '宗门长老将你唤去，言道宗门有一脉单传的双修功法，须择资质相合之人共修。已为你选好一位同门师兄弟/姐妹，命你二人结为道侣共修此法。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 6],
    triggerConditions: [cond.lacksFlag('metCompanion'), cond.factionIsNot('wild')],
    results: [
      makeResult({ id: 'rm-meet-sect-assign-1-accept', text: '领命结侣，共修双修功法', wheelLabel: '领命结侣', weight: 70, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.setFlag('daoCompanionSectAssigned', true), fx.addTrait('has-companion'), fx.addTechnique('dual-cultivation-secret'), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-meet-sect-assign-1-protest', text: '以道心未定为由推辞', wheelLabel: '推辞不受', weight: 35, effects: [fx.setFlag('metCompanion', true), fx.setFlag('rmSectAssignDeclined', true), fx.addReputation(-5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-sect-assign-1-flee', text: '不辞而别，叛出宗门', wheelLabel: '叛出宗门', weight: 15, effects: [fx.setFlag('metCompanion', true), fx.setStoryBranch(3), fx.setFaction({ faction: 'wild' }), fx.addKarma(-10), fx.addReputation(-20), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'rm-meet-chance-1',
    title: '邂逅·仙山月下',
    description: '夜游仙山之巅，月华如水。一位独立崖畔的修士正吹箫品茗，听见脚步声回眸一笑。两人论道品茶，竟觉相见恨晚。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 8],
    triggerConditions: [cond.lacksFlag('metCompanion')],
    results: [
      makeResult({ id: 'rm-meet-chance-1-love', text: '月下论道，渐生情愫', wheelLabel: '渐生情愫', weight: 60, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.changeCultivationProgress(25), fx.addLifespan(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-chance-1-friend', text: '结为道友，常来品茶', wheelLabel: '结为道友', weight: 50, effects: [fx.setFlag('metCompanion', true), fx.setFlag('metRmTeaFriend', true), fx.addReputation(5), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-chance-1-miss', text: '匆匆一面，未留姓名', wheelLabel: '匆匆一面', weight: 30, effects: [fx.setFlag('metCompanion', true), fx.addLifespan(5), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-meet-tournament-1',
    title: '比武相识·擂台之上',
    description: '宗门大比的擂台之上，你与一位同辈修士棋逢对手。三百招后难分胜负，相视而笑。赛后对方主动前来结交，言语间惺惺相惜。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('metCompanion')],
    results: [
      makeResult({ id: 'rm-meet-tournament-1-bond', text: '英雄相惜，结为道侣', wheelLabel: '英雄相惜', weight: 55, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.addReputation(20), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-tournament-1-rival', text: '立约为友，日后切磋', wheelLabel: '立约切磋', weight: 50, effects: [fx.setFlag('metCompanion', true), fx.setFlag('metRmSparringPartner', true), fx.addReputation(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-meet-tournament-1-arrogant', text: '傲然不屑，扬长而去', wheelLabel: '傲然不屑', weight: 20, effects: [fx.setFlag('metCompanion', true), fx.addReputation(-10), fx.addKarma(-3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-meet-dual-select-1',
    title: '双修大会·择侣之礼',
    description: '十年一度的双修大会在邻宗举办，诸多年轻俊彦齐聚。各人展示修为功法，寻觅体质功法相合之人。你亦在受邀之列。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('metCompanion')],
    results: [
      makeResult({ id: 'rm-meet-dual-select-1-match', text: '寻得相合之人，缔结道侣', wheelLabel: '缔结道侣', weight: 50, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.setFlag('daoCompanionMarried', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.addTechnique('dual-cultivation-harmony'), fx.changeCultivationProgress(60), fx.addLifespan(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-meet-dual-select-1-ordinary', text: '选一位功法相合者共修', wheelLabel: '寻常共修', weight: 40, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-meet-dual-select-1-none', text: '环顾无人可配，独自归去', wheelLabel: '独自归去', weight: 25, effects: [fx.setFlag('metCompanion', true), fx.addReputation(5), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-meet-bloodline-1',
    title: '血脉相吸·命中注定',
    description: '一次历练途中，你忽觉体内血脉躁动，循感而去，竟遇一位血脉与之共鸣的修士。两人初见便如有前世之缘，灵识相触即生异象。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('metCompanion'), cond.hasBloodlineCount(1)],
    results: [
      makeResult({ id: 'rm-meet-bloodline-1-bond', text: '血脉交融，结为道侣', wheelLabel: '血脉交融', weight: 55, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.addTrait('bloodline-resonance'), fx.changeCultivationProgress(40), fx.addLifespan(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-meet-bloodline-1-study', text: '共研血脉之秘，不涉情爱', wheelLabel: '共研血脉', weight: 35, effects: [fx.setFlag('metCompanion', true), fx.setFlag('metRmBloodlineResearcher', true), fx.changeCultivationProgress(25), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-meet-bloodline-1-fear', text: '心生忌惮，速速离去', wheelLabel: '心生忌惮', weight: 15, effects: [fx.setFlag('metCompanion', true), fx.addKarma(-3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-meet-life-death-1',
    title: '生死相托·绝境结侣',
    description: '陷入古修洞府的禁制之中，毒雾弥漫，机关重重。你与一位素昧平生的修士被困一处，唯有互相信任、生死相托方能闯出。绝境之中，二人情谊迅速升温。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('metCompanion')],
    results: [
      makeResult({ id: 'rm-meet-life-death-1-escape-love', text: '携手闯出，结为生死道侣', wheelLabel: '生死道侣', weight: 55, effects: [fx.setFlag('metCompanion', true), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.addTrait('life-death-bond'), fx.changeCultivationProgress(35), fx.addArtifact({ artifact: { id: 'rm-life-death-jade', name: '生死同心玉', grade: 'treasure', years: 5000, skills: ['同心感应'] } }), fx.addLifespan(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-meet-life-death-1-escape-friend', text: '携手闯出，结为生死之交', wheelLabel: '生死之交', weight: 40, effects: [fx.setFlag('metCompanion', true), fx.setFlag('metRmLifeDeathFriend', true), fx.addReputation(15), fx.addSpiritStones(100), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-meet-life-death-1-betray', text: '危急时将对方推入机关', wheelLabel: '推入机关', weight: 12, effects: [fx.setFlag('metCompanion', true), fx.addKarma(-50), fx.addTrait('evil-act'), fx.changeCultivationProgress(40), fx.addReputation(-30), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 道侣日常 (6 个) ===
  makeEvent({
    id: 'rm-daily-dual-1',
    title: '道侣日常·阴阳双修',
    description: '夜阑人静，与道侣于洞府之中盘膝相对，运转双修心法。灵气如潮水般在二人经脉间往复流转，默契无间。',
    category: 'romance',
    realmRange: [2, 9],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-daily-dual-1-perfect', text: '心神合一，双修圆满', wheelLabel: '双修圆满', weight: 60, effects: [fx.changeCultivationProgress(50), fx.addLifespan(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-daily-dual-1-steady', text: '双修平稳，循序渐进', wheelLabel: '双修平稳', weight: 80, effects: [fx.changeCultivationProgress(25), fx.addLifespan(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-daily-dual-1-disrupt', text: '心绪不宁，气息逆乱', wheelLabel: '气息逆乱', weight: 25, effects: [fx.changeCultivationProgress(-10), fx.setFlag('injured', true), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'rm-daily-sparring-1',
    title: '道侣日常·切磋论剑',
    description: '后山演武场，与道侣以道法相较，剑影纵横。彼此毫不留情却又点到为止，胜负之间各有所悟。',
    category: 'romance',
    realmRange: [2, 8],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-daily-sparring-1-win', text: '险胜一招，得悟剑意', wheelLabel: '险胜一招', weight: 50, effects: [fx.changeCultivationProgress(35), fx.addReputation(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-daily-sparring-1-lose', text: '惜败一招，受教精进', wheelLabel: '惜败一招', weight: 50, effects: [fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-daily-sparring-1-draw', text: '势均力敌，尽兴而归', wheelLabel: '势均力敌', weight: 60, effects: [fx.changeCultivationProgress(30), fx.addTrait('deep-bond'), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-daily-gift-1',
    title: '道侣日常·互赠信物',
    description: '道侣从历练归来，赠你一枚温润玉佩，言道见此玉如见其人。你亦回赠一件亲手炼制的法器，二人相视而笑。',
    category: 'romance',
    realmRange: [2, 9],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-daily-gift-1-artifact', text: '回赠亲手炼制的法器', wheelLabel: '回赠法器', weight: 60, effects: [fx.addArtifact({ artifact: { id: 'rm-companion-jade', name: '道侣所赠同心佩', grade: 'spirit', years: 1500, skills: ['心意相通'] } }), fx.addTrait('deep-bond'), fx.addLifespan(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-daily-gift-1-stones', text: '回赠灵石以助其修炼', wheelLabel: '回赠灵石', weight: 50, effects: [fx.spendSpiritStones(100), fx.addArtifact({ artifact: { id: 'rm-companion-jade', name: '道侣所赠同心佩', grade: 'spirit', years: 1500, skills: ['心意相通'] } }), fx.addTrait('deep-bond'), fx.addKarma(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-daily-gift-1-neglect', text: '事务繁忙，未及回礼', wheelLabel: '未及回礼', weight: 25, effects: [fx.addArtifact({ artifact: { id: 'rm-companion-jade', name: '道侣所赠同心佩', grade: 'spirit', years: 1500, skills: ['心意相通'] } }), fx.setFlag('rmCompanionSlighted', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-daily-talk-1',
    title: '道侣日常·月夜论道',
    description: '十五之夜，与道侣并肩于洞府屋顶。论及修行之道、人间百态，不觉天明。两人对大道的见解相互补充，颇有启发。',
    category: 'romance',
    realmRange: [2, 9],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-daily-talk-1-insight', text: '论道有悟，境界松动', wheelLabel: '论道有悟', weight: 55, effects: [fx.changeCultivationProgress(35), fx.addLifespan(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-daily-talk-1-comfort', text: '畅谈心事，心绪舒畅', wheelLabel: '畅谈心事', weight: 60, effects: [fx.changeCultivationProgress(15), fx.clearFlag('heartDemonStirring'), fx.addLifespan(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-daily-talk-1-argue', text: '论道渐生分歧，不欢而散', wheelLabel: '不欢而散', weight: 25, effects: [fx.changeCultivationProgress(5), fx.setFlag('rmCompanionArgued', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-daily-travel-1',
    title: '道侣日常·同游仙山',
    description: '久居洞府，道侣提议外出游玩。二人化去修为气息，扮作寻常游历修士，共赏仙山胜景。',
    category: 'romance',
    realmRange: [2, 9],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-daily-travel-1-scenic', text: '游历尽兴，神清气爽', wheelLabel: '游历尽兴', weight: 70, effects: [fx.changeCultivationProgress(20), fx.addLifespan(15), fx.addTrait('deep-bond'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-daily-travel-1-treasure', text: '途中偶遇异宝，二人平分', wheelLabel: '偶遇异宝', weight: 25, effects: [fx.addSpiritStones(300), fx.addHerb('rare-spirit-herb'), fx.addTrait('deep-bond'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-daily-travel-1-ambush', text: '途中遇袭，二人联手退敌', wheelLabel: '途中遇袭', weight: 25, effects: [fx.changeCultivationProgress(15), fx.addKarma(5), fx.setFlag('injured', true), fx.addTrait('deep-bond'), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'rm-daily-heal-1',
    title: '道侣日常·疗伤渡气',
    description: '道侣历练归来身负重伤，你立刻为其渡气疗伤，又取出珍藏丹药为其续命。三日三夜不曾合眼。',
    category: 'romance',
    realmRange: [2, 9],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-daily-heal-1-success', text: '道侣转危为安，感激涕零', wheelLabel: '转危为安', weight: 70, effects: [fx.spendSpiritStones(50), fx.restoreHealth({ clearSevere: true }), fx.addTrait('deep-bond'), fx.addKarma(15), fx.addLifespan(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-daily-heal-1-costly', text: '耗尽珍藏丹药，终救回道侣', wheelLabel: '耗尽丹药', weight: 40, effects: [fx.spendSpiritStones(200), fx.restoreHealth({ clearSevere: true }), fx.addTrait('deep-bond'), fx.addKarma(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-daily-heal-1-fail', text: '回天乏术，道侣重伤不治', wheelLabel: '回天乏术', weight: 15, effects: [fx.clearFlag('hasCompanion'), fx.setFlag('daoCompanionDeceased', true), fx.addTrait('grief'), fx.addKarma(10), fx.changeCultivationProgress(-20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 道侣冲突 (4 个) ===
  makeEvent({
    id: 'rm-conflict-jealousy-1',
    title: '道侣冲突·醋意横生',
    description: '近日你与一位红颜/蓝颜知己过从甚密，道侣看在眼中，醋意渐生。今日终于忍不住发作，质问你心中究竟有谁。',
    category: 'romance',
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-conflict-jealousy-1-reassure', text: '柔声安抚，重申道侣之约', wheelLabel: '柔声安抚', weight: 60, effects: [fx.addTrait('deep-bond'), fx.addLifespan(10), fx.changeCultivationProgress(10), fx.clearFlag('rmCompanionSlighted'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-conflict-jealousy-1-explain', text: '解释原委，三人坦诚相见', wheelLabel: '坦诚相见', weight: 35, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-conflict-jealousy-1-quarrel', text: '不甘被管束，激烈争吵', wheelLabel: '激烈争吵', weight: 30, effects: [fx.setFlag('rmCompanionArgued', true), fx.addKarma(-3), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'rm-conflict-path-1',
    title: '道侣冲突·道不同不相为谋',
    description: '修行理念日渐分歧：你欲入世斩妖除魔，道侣却欲出世清修；你修剑道求锋锐，道侣修丹道求平和。道不同，渐行渐远。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmPathConflictResolved')],
    results: [
      makeResult({ id: 'rm-conflict-path-1-compromise', text: '相互迁就，各退一步', wheelLabel: '相互迁就', weight: 50, effects: [fx.setFlag('rmPathConflictResolved', true), fx.addTrait('deep-bond'), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-conflict-path-1-separate', text: '暂且分居，各修各道', wheelLabel: '暂且分居', weight: 35, effects: [fx.setFlag('rmPathConflictResolved', true), fx.setFlag('daoCompanionSeparated', true), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-conflict-path-1-breakup', text: '道不同终成陌路，和平分手', wheelLabel: '和平分手', weight: 20, effects: [fx.setFlag('rmPathConflictResolved', true), fx.clearFlag('hasCompanion'), fx.addTrait('heartbroken'), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'rm-conflict-accusation-1',
    title: '道侣冲突·不忠之疑',
    description: '有心人在道侣耳边进谗言，说你与外人私相授受、暗通款曲。道侣怒不可遏，将一封伪造信件掷于你面前。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmAccusationResolved')],
    results: [
      makeResult({ id: 'rm-conflict-accusation-1-prove', text: '查证伪造者，洗清冤屈', wheelLabel: '洗清冤屈', weight: 50, effects: [fx.setFlag('rmAccusationResolved', true), fx.addTrait('deep-bond'), fx.addKarma(10), fx.addReputation(10), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-conflict-accusation-1-bear', text: '默默忍受，时间会证清白', wheelLabel: '默默忍受', weight: 30, effects: [fx.setFlag('rmAccusationResolved', true), fx.setFlag('rmCompanionSlighted', true), fx.addTrait('grief'), fx.changeCultivationProgress(-5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-conflict-accusation-1-rage', text: '怒极反目，愤而离去', wheelLabel: '怒极反目', weight: 18, effects: [fx.setFlag('rmAccusationResolved', true), fx.clearFlag('hasCompanion'), fx.setFlag('daoCompanionSeparated', true), fx.addTrait('heartbroken'), fx.addKarma(-5), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'rm-conflict-family-1',
    title: '道侣冲突·家族阻挠',
    description: '道侣所在的世家大族派人前来，言道你出身低微、不配其族子弟，奉上灵石万两要你离开。道侣亦被族中长辈强行带回族中"思过"。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmFamilyConflictResolved')],
    results: [
      makeResult({ id: 'rm-conflict-family-1-rescue', text: '孤身闯入世家，强抢道侣归', wheelLabel: '强抢道侣', weight: 45, effects: [fx.setFlag('rmFamilyConflictResolved', true), fx.addTrait('deep-bond'), fx.addKarma(10), fx.addReputation(-15), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-conflict-family-1-prove', text: '潜心修炼，以实力折服其族', wheelLabel: '以实力折服', weight: 35, effects: [fx.setFlag('rmFamilyConflictResolved', true), fx.addTrait('deep-bond'), fx.changeCultivationProgress(60), fx.addReputation(20), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rm-conflict-family-1-accept', text: '自知难敌世家，含泪放手', wheelLabel: '含泪放手', weight: 20, effects: [fx.setFlag('rmFamilyConflictResolved', true), fx.clearFlag('hasCompanion'), fx.setFlag('daoCompanionSeparated', true), fx.addSpiritStones(10000), fx.addTrait('heartbroken'), fx.addKarma(-5), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 道侣背叛 (3 个) ===
  makeEvent({
    id: 'rm-betrayal-power-1',
    title: '道侣背叛·为权弑侣',
    description: '你与道侣同探秘境，获得一枚可结金丹/凝元婴的上古灵丹。道侣忽然面露狰狞，言道此丹只能一人服用，趁你不备背后偷袭。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmBetrayalPowerResolved')],
    results: [
      makeResult({ id: 'rm-betrayal-power-1-survive', text: '识破奸谋，反伤道侣', wheelLabel: '识破反伤', weight: 40, effects: [fx.setFlag('rmBetrayalPowerResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.clearFlag('hasCompanion'), fx.addTrait('heartbroken'), fx.addTrait('revenge'), fx.addPill('ancient-spirit-pill'), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-betrayal-power-1-kill', text: '含泪诛杀道侣，取丹而去', wheelLabel: '含泪诛杀', weight: 30, effects: [fx.setFlag('rmBetrayalPowerResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.setFlag('daoCompanionDeceased', true), fx.clearFlag('hasCompanion'), fx.addPill('ancient-spirit-pill'), fx.addKarma(-30), fx.addTrait('killer-intent'), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-betrayal-power-1-fall', text: '猝不及防，重伤垂死', wheelLabel: '重伤垂死', weight: 25, effects: [fx.setFlag('rmBetrayalPowerResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.clearFlag('hasCompanion'), fx.setFlag('severelyInjured', true), fx.addTrait('heartbroken'), fx.addTrait('revenge'), fx.changeCultivationProgress(-50), fx.advanceHumanTime(3)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'rm-betrayal-sect-1',
    title: '道侣背叛·为宗门倒戈',
    description: '你与道侣分属不同宗门。两宗因灵脉之争开战，道侣奉其宗主之命前来"修好"，实则暗中布下大阵，欲取你性命。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 8],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmBetrayalSectResolved')],
    results: [
      makeResult({ id: 'rm-betrayal-sect-1-detect', text: '识破大阵，及时遁走', wheelLabel: '识破遁走', weight: 45, effects: [fx.setFlag('rmBetrayalSectResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.clearFlag('hasCompanion'), fx.addTrait('heartbroken'), fx.addTrait('revenge'), fx.addKarma(10), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-betrayal-sect-1-trap', text: '陷入大阵，险死还生', wheelLabel: '险死还生', weight: 30, effects: [fx.setFlag('rmBetrayalSectResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.clearFlag('hasCompanion'), fx.setFlag('severelyInjured', true), fx.addTrait('heartbroken'), fx.addTrait('revenge'), fx.changeCultivationProgress(-30), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-betrayal-sect-1-slay', text: '当场诛杀道侣，斩阵而出', wheelLabel: '诛杀道侣', weight: 20, effects: [fx.setFlag('rmBetrayalSectResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.setFlag('daoCompanionDeceased', true), fx.clearFlag('hasCompanion'), fx.addKarma(-25), fx.addTrait('killer-intent'), fx.addTrait('revenge'), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'rm-betrayal-enemy-1',
    title: '道侣背叛·投敌献宝',
    description: '你与道侣被邪修强者围困。道侣忽然变脸，将你的底细全数告知邪修，并献出你二人共有的镇身法宝以求活命，让你独挡邪修。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmBetrayalEnemyResolved')],
    results: [
      makeResult({ id: 'rm-betrayal-enemy-1-counter', text: '舍宝拼死反扑，斩杀邪修', wheelLabel: '斩杀邪修', weight: 35, effects: [fx.setFlag('rmBetrayalEnemyResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.clearFlag('hasCompanion'), fx.addTrait('revenge'), fx.addKarma(15), fx.addReputation(20), fx.addSpiritStones(500), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-betrayal-enemy-1-escape', text: '强运秘法遁走，元气大伤', wheelLabel: '强运遁走', weight: 35, effects: [fx.setFlag('rmBetrayalEnemyResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.clearFlag('hasCompanion'), fx.setFlag('severelyInjured', true), fx.addTrait('heartbroken'), fx.addTrait('revenge'), fx.changeCultivationProgress(-40), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-betrayal-enemy-1-die', text: '寡不敌众，陨落于邪修之手', wheelLabel: '陨落于邪修', weight: 18, effects: [fx.setFlag('rmBetrayalEnemyResolved', true), fx.setFlag('daoCompanionBetrayed', true), fx.clearFlag('hasCompanion'), fx.death('道侣投敌献宝，孤身陨落于邪修围攻')], riskLevel: 'deadly' }),
    ],
  }),

  // === 道侣牺牲 (3 个) ===
  makeEvent({
    id: 'rm-sacrifice-tribulation-1',
    title: '道侣牺牲·代渡天劫',
    description: '你渡天劫之际，最后一道九霄神雷威力远超预估，元神将散。道侣不顾一切飞扑而来，以己身挡下神雷，将生机尽数渡与你。',
    category: 'romance',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmSacrificeTribulationResolved')],
    results: [
      makeResult({ id: 'rm-sacrifice-tribulation-1-survive', text: '道侣陨落，你承载其遗志突破', wheelLabel: '承载遗志', weight: 60, effects: [fx.setFlag('rmSacrificeTribulationResolved', true), fx.setFlag('daoCompanionDeceased', true), fx.clearFlag('hasCompanion'), fx.addTrait('grief'), fx.addTrait('revenge'), fx.setFlag('heartDemonStirring', true), fx.changeRealm(1), fx.changeCultivationProgress(80), fx.addLifespan(50), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-sacrifice-tribulation-1-both', text: '道侣重伤，二人共渡难关', wheelLabel: '共渡难关', weight: 30, effects: [fx.setFlag('rmSacrificeTribulationResolved', true), fx.setFlag('severelyInjured', true), fx.addTrait('deep-bond'), fx.changeRealm(1), fx.changeCultivationProgress(50), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-sacrifice-tribulation-1-fail', text: '道侣代死亦未能挽回，二人同陨', wheelLabel: '二人同陨', weight: 12, effects: [fx.setFlag('rmSacrificeTribulationResolved', true), fx.clearFlag('hasCompanion'), fx.death('天劫威力超限，道侣代死亦未能挽回，二人同陨于神雷之下')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'rm-sacrifice-enemy-1',
    title: '道侣牺牲·为你挡剑',
    description: '魔道强者偷袭，一柄寒光剑直取你后心。道侣身法快如闪电，挡在你身前，那柄剑贯穿其胸膛。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmSacrificeEnemyResolved')],
    results: [
      makeResult({ id: 'rm-sacrifice-enemy-1-kill', text: '怒极斩杀魔修，抱道侣而泣', wheelLabel: '斩魔泣侣', weight: 55, effects: [fx.setFlag('rmSacrificeEnemyResolved', true), fx.setFlag('daoCompanionDeceased', true), fx.clearFlag('hasCompanion'), fx.addTrait('grief'), fx.addTrait('revenge'), fx.addKarma(20), fx.addReputation(30), fx.addSpiritStones(500), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-sacrifice-enemy-1-save', text: '速取珍藏丹药，救回道侣一命', wheelLabel: '救回道侣', weight: 30, effects: [fx.setFlag('rmSacrificeEnemyResolved', true), fx.spendSpiritStones(500), fx.restoreHealth({ clearSevere: true }), fx.addTrait('deep-bond'), fx.addKarma(15), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-sacrifice-enemy-1-both-die', text: '魔修势大，道侣死而你亦随之', wheelLabel: '同归黄泉', weight: 12, effects: [fx.setFlag('rmSacrificeEnemyResolved', true), fx.clearFlag('hasCompanion'), fx.death('魔修偷袭，道侣挡剑而亡，你亦力竭而陨')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'rm-sacrifice-poison-1',
    title: '道侣牺牲·以身试毒',
    description: '你身中上古奇毒，无药可解。道侣遍访名医不得其方，竟以身试毒，研究出以毒攻毒之法，将解药渡与你，自己却毒入膏肓。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmSacrificePoisonResolved')],
    results: [
      makeResult({ id: 'rm-sacrifice-poison-1-recover', text: '你毒解而道侣毒发，含泪送终', wheelLabel: '含泪送终', weight: 55, effects: [fx.setFlag('rmSacrificePoisonResolved', true), fx.setFlag('daoCompanionDeceased', true), fx.clearFlag('hasCompanion'), fx.restoreHealth({ clearSevere: true, clearPoison: true }), fx.addTrait('grief'), fx.addTrait('revenge'), fx.addKarma(20), fx.addLifespan(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-sacrifice-poison-1-both-cure', text: '及时觅得另一解药，二人皆愈', wheelLabel: '二人皆愈', weight: 30, effects: [fx.setFlag('rmSacrificePoisonResolved', true), fx.spendSpiritStones(800), fx.restoreHealth({ clearSevere: true, clearPoison: true }), fx.addTrait('deep-bond'), fx.addKarma(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-sacrifice-poison-1-both-die', text: '道侣毒发，你亦毒发，相拥而亡', wheelLabel: '相拥而亡', weight: 12, effects: [fx.setFlag('rmSacrificePoisonResolved', true), fx.clearFlag('hasCompanion'), fx.death('道侣以身试毒，二人皆毒入膏肓，相拥而亡')], riskLevel: 'deadly' }),
    ],
  }),

  // === 凡人情缘 (3 个) ===
  makeEvent({
    id: 'rm-mortal-meet-1',
    title: '凡间邂逅·红尘一梦',
    description: '化凡游历时，你与一位凡间书生/姑娘邂逅于江南水乡。对方虽无灵根，却温婉知礼，谈吐风雅，让你动了凡心。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('rmMetMortalLove')],
    results: [
      makeResult({ id: 'rm-mortal-meet-1-love', text: '与凡人结缘，共度凡间岁月', wheelLabel: '凡间结缘', weight: 50, effects: [fx.setFlag('rmMetMortalLove', true), fx.setFlag('rmMortalLoveActive', true), fx.addTrait('has-mortal-love'), fx.changeCultivationProgress(15), fx.addKarma(10), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rm-mortal-meet-1-friend', text: '结为知己，不涉情爱', wheelLabel: '凡间知己', weight: 40, effects: [fx.setFlag('rmMetMortalLove', true), fx.setFlag('metRmMortalFriend', true), fx.addKarma(5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-mortal-meet-1-leave', text: '仙凡殊途，断然离去', wheelLabel: '仙凡殊途', weight: 30, effects: [fx.setFlag('rmMetMortalLove', true), fx.addKarma(3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-mortal-tragic-1',
    title: '红颜薄命·凡侣早逝',
    description: '与凡侣相伴数十年，对方已是白发苍苍，你却容颜依旧。今夜凡侣病重，握着你的手气息渐弱，言道此生无悔，唯憾不能陪你长久。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 8],
    minAge: 60,
    triggerConditions: [cond.hasFlag('rmMortalLoveActive'), cond.lacksFlag('rmMortalLoveEnded')],
    results: [
      makeResult({ id: 'rm-mortal-tragic-1-stay', text: '守候至其最后一刻，含泪送别', wheelLabel: '含泪送别', weight: 70, effects: [fx.setFlag('rmMortalLoveEnded', true), fx.clearFlag('rmMortalLoveActive'), fx.addTrait('grief'), fx.addTrait('mortal-bond-memory'), fx.addKarma(15), fx.addLifespan(20), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-mortal-tragic-1-extend', text: '耗尽珍藏续命丹，再延十年', wheelLabel: '续命十年', weight: 30, effects: [fx.setFlag('rmMortalLoveEnded', true), fx.spendSpiritStones(2000), fx.addTrait('deep-bond'), fx.addKarma(20), fx.addLifespan(10), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'rm-mortal-tragic-1-fail-save', text: '强渡真元续命，致自己重伤', wheelLabel: '强渡真元', weight: 20, effects: [fx.setFlag('rmMortalLoveEnded', true), fx.clearFlag('rmMortalLoveActive'), fx.setFlag('severelyInjured', true), fx.addTrait('grief'), fx.addKarma(10), fx.changeCultivationProgress(-30), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'rm-mortal-immortal-gap-1',
    title: '仙凡之隔·天寿鸿沟',
    description: '百年岁月匆匆，你的凡侣已入暮年。看着对方渐渐佝偻的背影，你终于明白：仙凡之间，不仅隔着一道天堑，更隔着数百年的寿元鸿沟。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 8],
    minAge: 100,
    triggerConditions: [cond.hasFlag('rmMortalLoveActive'), cond.lacksFlag('rmImmortalGapResolved')],
    results: [
      makeResult({ id: 'rm-mortal-immortal-gap-1-seek', text: '寻访延寿仙丹，为凡侣续命', wheelLabel: '寻丹续命', weight: 45, effects: [fx.setFlag('rmImmortalGapResolved', true), fx.spendSpiritStones(5000), fx.addPill('longevity-pill'), fx.addTrait('deep-bond'), fx.addKarma(25), fx.addLifespan(30), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-mortal-immortal-gap-1-ascend', text: '强行替凡侣开灵根，引其入道', wheelLabel: '替开灵根', weight: 25, effects: [fx.setFlag('rmImmortalGapResolved', true), fx.setFlag('severelyInjured', true), fx.setFlag('rmMortalLoveAscended', true), fx.addTrait('deep-bond'), fx.addKarma(30), fx.changeCultivationProgress(-20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-mortal-immortal-gap-1-farewell', text: '与凡侣道别，独自归山修行', wheelLabel: '独自归山', weight: 30, effects: [fx.setFlag('rmImmortalGapResolved', true), fx.clearFlag('rmMortalLoveActive'), fx.addTrait('heartbroken'), fx.addTrait('grief'), fx.addKarma(5), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 红颜/蓝颜知己 (3 个) ===
  makeEvent({
    id: 'rm-confidante-female-1',
    title: '红颜知己·琴心相照',
    description: '一位女修闻名仙城，才情出众却不染情爱。你与之相识于琴会，数次往来竟成莫逆。她虽非你道侣，却是你最可信赖的知己。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 8],
    triggerConditions: [cond.lacksFlag('rmMetFemaleConfidante')],
    results: [
      makeResult({ id: 'rm-confidante-female-1-bond', text: '结为红颜知己，常相往来', wheelLabel: '红颜知己', weight: 60, effects: [fx.setFlag('rmMetFemaleConfidante', true), fx.addTrait('female-confidante'), fx.addTalent({ talentId: 'sharp-mind' }), fx.changeCultivationProgress(20), fx.addReputation(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-confidante-female-1-info', text: '得其相助，获知秘境情报', wheelLabel: '获知情报', weight: 40, effects: [fx.setFlag('rmMetFemaleConfidante', true), fx.addTrait('female-confidante'), fx.addSpiritStones(200), fx.addHerb('rare-spirit-herb'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-confidante-female-1-fall', text: '日久生情，超越知己之界', wheelLabel: '日久生情', weight: 25, effects: [fx.setFlag('rmMetFemaleConfidante', true), fx.setFlag('hasCompanion', true), fx.setFlag('metCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'rm-confidante-male-1',
    title: '蓝颜知己·肝胆相照',
    description: '一次酒楼偶遇，你与一位男修因论道而相识，越谈越投机。此后数次往来，二人肝胆相照，成莫逆之交。彼此皆是修行人，不涉儿女情长。',
    category: 'romance',
    oneShot: true,
    realmRange: [2, 8],
    triggerConditions: [cond.lacksFlag('rmMetMaleConfidante')],
    results: [
      makeResult({ id: 'rm-confidante-male-1-bond', text: '结为蓝颜知己，共闯江湖', wheelLabel: '蓝颜知己', weight: 60, effects: [fx.setFlag('rmMetMaleConfidante', true), fx.addTrait('male-confidante'), fx.addTalent({ talentId: 'iron-will' }), fx.changeCultivationProgress(20), fx.addReputation(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-confidante-male-1-aid', text: '得其相助，化解一场危机', wheelLabel: '化解危机', weight: 40, effects: [fx.setFlag('rmMetMaleConfidante', true), fx.addTrait('male-confidante'), fx.clearNegativeFlags(), fx.addKarma(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-confidante-male-1-fall', text: '日久生情，结为道侣', wheelLabel: '结为道侣', weight: 25, effects: [fx.setFlag('rmMetMaleConfidante', true), fx.setFlag('hasCompanion', true), fx.setFlag('metCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'rm-confidante-old-flame-1',
    title: '旧情难忘·故人重逢',
    description: '仙城闹市，你与一位数百年前的旧情人/旧知己不期而遇。当年因修行之故而别，今见其已成元婴修士，眉目间犹有当年神韵。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.lacksFlag('rmMetOldFlame')],
    results: [
      makeResult({ id: 'rm-confidante-old-flame-1-rekindle', text: '旧情复燃，重新在一起', wheelLabel: '旧情复燃', weight: 40, effects: [fx.setFlag('rmMetOldFlame', true), fx.setFlag('hasCompanion', true), fx.setFlag('metCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.addTrait('old-flame-reunited'), fx.changeCultivationProgress(35), fx.addLifespan(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-confidante-old-flame-1-friend', text: '一笑泯旧情，做回知己', wheelLabel: '一笑泯情', weight: 45, effects: [fx.setFlag('rmMetOldFlame', true), fx.addTrait('female-confidante'), fx.changeCultivationProgress(20), fx.addReputation(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-confidante-old-flame-1-avoid', text: '远远避开，不欲相见', wheelLabel: '远远避开', weight: 30, effects: [fx.setFlag('rmMetOldFlame', true), fx.addTrait('grief'), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 求婚/缔约 (3 个) ===
  makeEvent({
    id: 'rm-marriage-proposal-1',
    title: '求婚·以信物为誓',
    description: '与道侣相恋多年，你终于决定正式求婚。亲手炼制一枚同心戒，于月圆之夜单膝跪地，奉上信物。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmProposalResolved')],
    results: [
      makeResult({ id: 'rm-marriage-proposal-1-accept', text: '道侣含羞应允，缔结同心', wheelLabel: '含羞应允', weight: 70, effects: [fx.setFlag('rmProposalResolved', true), fx.setFlag('daoCompanionMarried', true), fx.addTrait('deep-bond'), fx.addTrait('dao-companion-pact'), fx.addArtifact({ artifact: { id: 'rm-twin-ring', name: '同心双戒', grade: 'treasure', years: 8000, skills: ['道侣共鸣'] } }), fx.addLifespan(40), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-marriage-proposal-1-delay', text: '道侣言道修行要紧，暂缓婚事', wheelLabel: '暂缓婚事', weight: 25, effects: [fx.setFlag('rmProposalResolved', true), fx.addTrait('deep-bond'), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-marriage-proposal-1-reject', text: '道侣婉拒，言道缘分已尽', wheelLabel: '婉拒分手', weight: 12, effects: [fx.setFlag('rmProposalResolved', true), fx.clearFlag('hasCompanion'), fx.setFlag('daoCompanionSeparated', true), fx.addTrait('heartbroken'), fx.addKarma(-3), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'rm-marriage-ceremony-1',
    title: '缔约大典·仙见证之',
    description: '宗门为你们举办隆重的道侣缔约大典，请太上长老主婚，三十六峰弟子观礼。二人于祖师像前互换信物，立下三生之约。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmCeremonyResolved')],
    results: [
      makeResult({ id: 'rm-marriage-ceremony-1-grand', text: '大典圆满，全宗同庆', wheelLabel: '全宗同庆', weight: 70, effects: [fx.setFlag('rmCeremonyResolved', true), fx.setFlag('daoCompanionMarried', true), fx.addTrait('deep-bond'), fx.addTrait('dao-companion-pact'), fx.addTitle('dao-companion'), fx.addReputation(50), fx.addLifespan(50), fx.changeCultivationProgress(50), fx.addSpiritStones(500), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-marriage-ceremony-1-quiet', text: '不愿张扬，私下缔约即可', wheelLabel: '私下缔约', weight: 30, effects: [fx.setFlag('rmCeremonyResolved', true), fx.setFlag('daoCompanionMarried', true), fx.addTrait('deep-bond'), fx.addTrait('dao-companion-pact'), fx.addLifespan(30), fx.changeCultivationProgress(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-marriage-ceremony-1-disrupt', text: '大典之际有人来闹事', wheelLabel: '闹事者至', weight: 18, effects: [fx.setFlag('rmCeremonyResolved', true), fx.setFlag('daoCompanionMarried', true), fx.addTrait('deep-bond'), fx.addReputation(20), fx.addKarma(15), fx.setFlag('injured', true), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'rm-marriage-snatching-1',
    title: '抢亲事件·夺人之侣',
    description: '你心仪之人被家族强行许配给世家公子，今日正是其大婚之期。你单枪匹马闯入迎亲队伍，要抢走心上人。',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('rmSnatchingResolved'), cond.lacksFlag('hasCompanion')],
    results: [
      makeResult({ id: 'rm-marriage-snatching-1-success', text: '势如破竹，成功抢亲', wheelLabel: '成功抢亲', weight: 40, effects: [fx.setFlag('rmSnatchingResolved', true), fx.setFlag('hasCompanion', true), fx.setFlag('metCompanion', true), fx.setFlag('daoCompanionMarried', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.addKarma(10), fx.addReputation(-15), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-marriage-snatching-1-both-flee', text: '携心上人血战突围，远遁他乡', wheelLabel: '血战突围', weight: 35, effects: [fx.setFlag('rmSnatchingResolved', true), fx.setFlag('hasCompanion', true), fx.setFlag('metCompanion', true), fx.setFlag('daoCompanionMarried', true), fx.setFlag('severelyInjured', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.addReputation(-25), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'rm-marriage-snatching-1-fail', text: '寡不敌众，被世家高手围杀', wheelLabel: '被围杀', weight: 18, effects: [fx.setFlag('rmSnatchingResolved', true), fx.setFlag('severelyInjured', true), fx.addTrait('heartbroken'), fx.addKarma(-5), fx.changeCultivationProgress(-30), fx.advanceHumanTime(3)], riskLevel: 'deadly' }),
    ],
  }),

  // === 子嗣 (3 个) ===
  makeEvent({
    id: 'rm-child-birth-1',
    title: '喜得麟儿·道侣诞子',
    description: '道侣有孕，十月怀胎后诞下一子/女。婴儿啼声清亮，甫一出生便有灵气汇聚之象，似有灵根资质。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmChildBirthResolved')],
    results: [
      makeResult({ id: 'rm-child-birth-1-talent', text: '婴儿天赋异禀，灵根上等', wheelLabel: '天赋异禀', weight: 45, effects: [fx.setFlag('rmChildBirthResolved', true), fx.setFlag('hasChild', true), fx.addTrait('has-child'), fx.addTrait('blessed-lineage'), fx.addKarma(20), fx.addReputation(15), fx.addLifespan(30), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-child-birth-1-normal', text: '婴儿灵根中等，资质寻常', wheelLabel: '资质寻常', weight: 45, effects: [fx.setFlag('rmChildBirthResolved', true), fx.setFlag('hasChild', true), fx.addTrait('has-child'), fx.addKarma(15), fx.addLifespan(20), fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-child-birth-1-weak', text: '婴儿早产体弱，须倾力调养', wheelLabel: '早产体弱', weight: 20, effects: [fx.setFlag('rmChildBirthResolved', true), fx.setFlag('hasChild', true), fx.addTrait('has-child'), fx.spendSpiritStones(300), fx.addKarma(10), fx.addLifespan(10), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'rm-child-talent-1',
    title: '子嗣天赋·初测灵根',
    description: '子嗣满三岁，正是测灵根之时。请来宗门长老为其开光测灵，灵根资质将决定其今后的修行之路。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasChild'), cond.lacksFlag('rmChildTalentResolved')],
    results: [
      makeResult({ id: 'rm-child-talent-1-prodigy', text: '测得仙灵根，万众瞩目', wheelLabel: '仙灵根', weight: 25, effects: [fx.setFlag('rmChildTalentResolved', true), fx.setFlag('rmChildProdigy', true), fx.addTrait('blessed-lineage'), fx.addReputation(30), fx.addKarma(15), fx.addLifespan(20), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-child-talent-1-good', text: '测得双灵根，资质上佳', wheelLabel: '双灵根', weight: 45, effects: [fx.setFlag('rmChildTalentResolved', true), fx.addTrait('blessed-lineage'), fx.addReputation(15), fx.addLifespan(15), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'rm-child-talent-1-poor', text: '测得五灵根，资质平平', wheelLabel: '五灵根', weight: 30, effects: [fx.setFlag('rmChildTalentResolved', true), fx.addTrait('has-child'), fx.addLifespan(10), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-child-grow-1',
    title: '子嗣成长·教导之责',
    description: '子嗣已长成少年/少女，到了正式拜师修行的年纪。你须为其择一良师，或亲自教导，奠定其修行根基。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 10],
    triggerConditions: [cond.hasFlag('hasChild'), cond.lacksFlag('rmChildGrownResolved')],
    results: [
      makeResult({ id: 'rm-child-grow-1-teach', text: '亲自收为弟子，倾囊相授', wheelLabel: '亲自教导', weight: 50, effects: [fx.setFlag('rmChildGrownResolved', true), fx.setFlag('childGrown', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addTrait('blessed-lineage'), fx.addKarma(15), fx.addReputation(15), fx.changeCultivationProgress(15), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rm-child-grow-1-sect', text: '送入宗门，拜入名师门下', wheelLabel: '送入宗门', weight: 45, effects: [fx.setFlag('rmChildGrownResolved', true), fx.setFlag('childGrown', true), fx.addTrait('blessed-lineage'), fx.addReputation(10), fx.addKarma(10), fx.changeCultivationProgress(5), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rm-child-grow-1-mortal', text: '子嗣无志修行，愿为凡人', wheelLabel: '愿为凡人', weight: 18, effects: [fx.setFlag('rmChildGrownResolved', true), fx.setFlag('childGrown', true), fx.addTrait('mortal-descendant'), fx.addKarma(5), fx.addLifespan(20), fx.advanceHumanTime(5)] }),
    ],
  }),

  // === 重逢 (2 个) ===
  makeEvent({
    id: 'rm-reunion-separated-1',
    title: '重逢·别后经年',
    description: '当年因故分离的道侣，百年后竟在异乡仙城重逢。对方眉目依旧，只是鬓边添了几缕霜白。两人在月下相视无言。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('daoCompanionSeparated'), cond.lacksFlag('rmReunionResolved')],
    results: [
      makeResult({ id: 'rm-reunion-separated-1-reunite', text: '冰释前嫌，重归于好', wheelLabel: '重归于好', weight: 55, effects: [fx.setFlag('rmReunionResolved', true), fx.clearFlag('daoCompanionSeparated'), fx.setFlag('hasCompanion', true), fx.addTrait('deep-bond'), fx.addTrait('reunited-lovers'), fx.addLifespan(30), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-reunion-separated-1-friend', text: '往事如烟，做回道友', wheelLabel: '做回道友', weight: 35, effects: [fx.setFlag('rmReunionResolved', true), fx.clearFlag('daoCompanionSeparated'), fx.addTrait('female-confidante'), fx.addReputation(5), fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rm-reunion-separated-1-pass', text: '相见不如怀念，相忘于江湖', wheelLabel: '相忘江湖', weight: 25, effects: [fx.setFlag('rmReunionResolved', true), fx.clearFlag('daoCompanionSeparated'), fx.addTrait('grief'), fx.addKarma(5), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rm-reunion-reincarnated-1',
    title: '重逢·转世再遇',
    description: '你陨落的道侣曾立下重誓，愿以转世之身再续前缘。百年后你于一处小镇偶遇一位少年/少女，眉眼间竟有故人神韵，灵识相触之下你确认：是道侣转世。',
    category: 'romance',
    oneShot: true,
    realmRange: [5, 10],
    triggerConditions: [cond.hasFlag('daoCompanionDeceased'), cond.lacksFlag('rmReincarnateReunionResolved')],
    results: [
      makeResult({ id: 'rm-reunion-reincarnated-1-awaken', text: '唤醒其前世记忆，再续前缘', wheelLabel: '唤醒记忆', weight: 40, effects: [fx.setFlag('rmReincarnateReunionResolved', true), fx.clearFlag('daoCompanionDeceased'), fx.setFlag('hasCompanion', true), fx.addTrait('has-companion'), fx.addTrait('deep-bond'), fx.addTrait('reunited-lovers'), fx.addTrait('past-life-bond'), fx.addKarma(40), fx.addLifespan(60), fx.changeCultivationProgress(50), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-reunion-reincarnated-1-raise', text: '不唤醒记忆，收其为徒栽培', wheelLabel: '收徒栽培', weight: 35, effects: [fx.setFlag('rmReincarnateReunionResolved', true), fx.clearFlag('daoCompanionDeceased'), fx.setFlag('hasDisciple', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addTrait('past-life-bond'), fx.addKarma(25), fx.addLifespan(30), fx.changeCultivationProgress(30), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-reunion-reincarnated-1-protect', text: '默默守护，不打扰其新生', wheelLabel: '默默守护', weight: 30, effects: [fx.setFlag('rmReincarnateReunionResolved', true), fx.clearFlag('daoCompanionDeceased'), fx.addTrait('past-life-bond'), fx.addKarma(20), fx.addLifespan(20), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 情劫与致命 (2 个) ===
  makeEvent({
    id: 'rm-deadly-tribulation-1',
    title: '情劫考验·爱恨交缠',
    description: '突破之际，九霄情劫降临。雷云中浮现道侣身影，雷劫幻象告诉你：唯斩情丝方可证大道，或与道侣共渡情劫、携手飞升。',
    category: 'romance',
    oneShot: true,
    realmRange: [5, 10],
    triggerConditions: [cond.hasFlag('hasCompanion'), cond.lacksFlag('rmLoveTribulationResolved')],
    results: [
      makeResult({ id: 'rm-deadly-tribulation-1-ascend-together', text: '与道侣携手共渡，二人同飞升', wheelLabel: '携手飞升', weight: 30, effects: [fx.setFlag('rmLoveTribulationResolved', true), fx.addTrait('dao-companion-ascend'), fx.addTrait('deep-bond'), fx.addKarma(50), fx.addReputation(80), fx.addLifespan(200), fx.changeRealm(2), fx.changeCultivationProgress(100), fx.addTitle('ascended-couple'), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rm-deadly-tribulation-1-survive', text: '险渡情劫，道侣重伤', wheelLabel: '险渡情劫', weight: 40, effects: [fx.setFlag('rmLoveTribulationResolved', true), fx.setFlag('severelyInjured', true), fx.addTrait('deep-bond'), fx.addKarma(20), fx.changeRealm(1), fx.changeCultivationProgress(60), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-deadly-tribulation-1-sever', text: '斩断情丝，独自证道飞升', wheelLabel: '斩情证道', weight: 25, effects: [fx.setFlag('rmLoveTribulationResolved', true), fx.clearFlag('hasCompanion'), fx.setFlag('daoCompanionSeparated', true), fx.addTrait('heartless-dao'), fx.addKarma(-30), fx.addReputation(-20), fx.changeRealm(2), fx.changeCultivationProgress(80), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-deadly-tribulation-1-fail', text: '情劫反噬，二人同陨于雷火', wheelLabel: '同陨雷火', weight: 12, effects: [fx.setFlag('rmLoveTribulationResolved', true), fx.clearFlag('hasCompanion'), fx.death('情劫反噬，二人无法割舍，同陨于九霄情雷之下')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'rm-deadly-heartbreak-1',
    title: '失恋疗伤·心魔缠身',
    description: '道侣背叛/分手后，你心如刀绞，日渐消瘦。心魔趁虚而入，幻作道侣模样日夜在你识海中纠缠。是沉沦，还是化悲愤为修行的动力？',
    category: 'romance',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasTrait('heartbroken'), cond.lacksFlag('rmHeartbreakResolved')],
    results: [
      makeResult({ id: 'rm-deadly-heartbreak-1-rise', text: '化悲愤为力量，斩心魔证道', wheelLabel: '斩魔证道', weight: 45, effects: [fx.setFlag('rmHeartbreakResolved', true), fx.clearFlag('heartDemonStirring'), fx.addTrait('heartless-dao'), fx.addKarma(10), fx.addLifespan(40), fx.changeCultivationProgress(60), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rm-deadly-heartbreak-1-heal', text: '云游四方，借山水疗心伤', wheelLabel: '云游疗伤', weight: 40, effects: [fx.setFlag('rmHeartbreakResolved', true), fx.clearFlag('heartDemonStirring'), fx.clearNegativeFlags(), fx.addLifespan(20), fx.changeCultivationProgress(25), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rm-deadly-heartbreak-1-seek', text: '化悲痛为执念，誓要复仇', wheelLabel: '誓要复仇', weight: 25, effects: [fx.setFlag('rmHeartbreakResolved', true), fx.addTrait('revenge'), fx.addTrait('killer-intent'), fx.addKarma(-15), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
      makeResult({ id: 'rm-deadly-heartbreak-1-die', text: '心魔吞噬元神，抱憾而亡', wheelLabel: '心魔吞噬', weight: 12, effects: [fx.setFlag('rmHeartbreakResolved', true), fx.death('失恋心魔缠身，无法化解，元神被心魔吞噬而亡')], riskLevel: 'deadly' }),
    ],
  }),
];
