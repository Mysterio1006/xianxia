// src/events/beast-route.ts
// 妖兽路线事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const BEAST_ROUTE_EVENTS: GameEvent[] = [
  // === 妖兽降生 ===
  makeEvent({
    id: 'br-birth',
    title: '妖兽降生',
    description: '你以妖兽之身降生于世。选择你的妖兽形态。',
    category: 'beast-route',
    oneShot: true,
    triggerConditions: [cond.isBeastRoute(), cond.lacksFlag('beastSpeciesSelected')],
    results: [
      makeResult({ id: 'br-rabbit', text: '灵兔 - 速度极快，但战力弱', wheelLabel: '灵兔', weight: 100, effects: [fx.setBeastSpecies({ speciesId: 'spirit-rabbit' }), fx.setFlag('beastSpeciesSelected', true)] }),
      makeResult({ id: 'br-fox', text: '灵狐 - 擅长幻术，机智敏捷', wheelLabel: '灵狐', weight: 100, effects: [fx.setBeastSpecies({ speciesId: 'spirit-fox' }), fx.setFlag('beastSpeciesSelected', true)] }),
      makeResult({ id: 'br-wolf', text: '灵狼 - 速度与战力均衡', wheelLabel: '灵狼', weight: 100, effects: [fx.setBeastSpecies({ speciesId: 'spirit-wolf' }), fx.setFlag('beastSpeciesSelected', true)] }),
      makeResult({ id: 'br-snake', text: '灵蛇 - 剧毒难防', wheelLabel: '灵蛇', weight: 80, effects: [fx.setBeastSpecies({ speciesId: 'spirit-snake' }), fx.setFlag('beastSpeciesSelected', true)] }),
      makeResult({ id: 'br-bear', text: '灵熊 - 肉身强度极高', wheelLabel: '灵熊', weight: 80, effects: [fx.setBeastSpecies({ speciesId: 'spirit-bear' }), fx.setFlag('beastSpeciesSelected', true)] }),
      makeResult({ id: 'br-tiger', text: '灵虎 - 百兽之王', wheelLabel: '灵虎', weight: 50, effects: [fx.setBeastSpecies({ speciesId: 'spirit-tiger' }), fx.setFlag('beastSpeciesSelected', true)] }),
      makeResult({ id: 'br-eagle', text: '灵鹰 - 翱翔天际', wheelLabel: '灵鹰', weight: 50, effects: [fx.setBeastSpecies({ speciesId: 'spirit-eagle' }), fx.setFlag('beastSpeciesSelected', true)] }),
      makeResult({ id: 'br-turtle', text: '灵龟 - 防御无双', wheelLabel: '灵龟', weight: 50, effects: [fx.setBeastSpecies({ speciesId: 'spirit-turtle' }), fx.setFlag('beastSpeciesSelected', true)] }),
    ],
  }),

  // === 妖兽修炼 ===
  makeEvent({
    id: 'br-cultivate',
    title: '妖兽吐纳',
    description: '你盘踞巢穴，吐纳天地灵气，壮大妖力。',
    category: 'beast-route',
    realmRange: [0, 7],
    routes: ['beast'],
    results: [
      makeResult({ id: 'br-cultivate-good', text: '妖力大涨', wheelLabel: '妖力大涨', weight: 100, effects: [fx.changeBeastYears(50), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'br-cultivate-normal', text: '修炼平稳', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeBeastYears(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'br-cultivate-stuck', text: '遇到瓶颈', wheelLabel: '遇到瓶颈', weight: 40, effects: [fx.changeBeastYears(5), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 妖兽进化 ===
  makeEvent({
    id: 'br-evolve',
    title: '妖兽进化',
    description: '你的妖力达到瓶颈，可以尝试进化为更强的妖兽形态。',
    category: 'beast-evolution',
    oneShot: false,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(100), cond.lacksFlag('beastEvolved100')],
    results: [
      makeResult({ id: 'br-evolve-100', text: '进化为百年妖兽', wheelLabel: '百年进化', weight: 80, effects: [fx.changeBeastYears(100), fx.setFlag('beastEvolved100', true)] }),
      makeResult({ id: 'br-evolve-fail', text: '进化失败，妖力倒退', wheelLabel: '进化失败', weight: 30, effects: [fx.changeBeastYears(-30), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'br-evolve-1000',
    title: '千年进化',
    description: '百年妖兽之上，可进化为千年妖兽。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(1000), cond.lacksFlag('beastEvolved1000')],
    results: [
      makeResult({ id: 'br-evolve-1000-success', text: '进化为千年妖兽', wheelLabel: '千年进化', weight: 60, effects: [fx.changeBeastYears(1000), fx.setFlag('beastEvolved1000', true), fx.beastEvolve({ speciesId: 'thunder-eagle' })] }),
      makeResult({ id: 'br-evolve-1000-dragon', text: '血脉觉醒，进化为龙族', wheelLabel: '龙族觉醒', weight: 20, effects: [fx.changeBeastYears(5000), fx.setFlag('beastEvolved1000', true), fx.beastEvolve({ speciesId: 'azure-dragon-beast' }), fx.addBloodline('azure-dragon-blood')] }),
      makeResult({ id: 'br-evolve-1000-fail', text: '进化失败，重伤', wheelLabel: '进化失败', weight: 30, effects: [fx.changeBeastYears(-200), fx.advanceHumanTime(2), fx.setFlag('severelyInjured', true)], riskLevel: 'risky' }),
      makeResult({ id: 'br-evolve-1000-death', text: '进化失败，陨落', wheelLabel: '陨落', weight: 10, effects: [fx.death('妖兽进化失败身死')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'br-evolve-10000',
    title: '万年进化',
    description: '千年妖兽之上，可进化为万年妖兽，距离化形仅一步之遥。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(10000), cond.lacksFlag('beastEvolved10000')],
    results: [
      makeResult({ id: 'br-evolve-10000-success', text: '进化为万年妖兽', wheelLabel: '万年进化', weight: 50, effects: [fx.changeBeastYears(10000), fx.setFlag('beastEvolved10000', true)] }),
      makeResult({ id: 'br-evolve-10000-true-dragon', text: '进化为真龙', wheelLabel: '真龙', weight: 15, effects: [fx.beastEvolve({ speciesId: 'true-dragon' }), fx.changeBeastYears(100000), fx.setFlag('beastEvolved10000', true), fx.addBloodline('true-dragon-blood')] }),
      makeResult({ id: 'br-evolve-10000-phoenix', text: '进化为真凤', wheelLabel: '真凤', weight: 15, effects: [fx.beastEvolve({ speciesId: 'true-phoenix' }), fx.changeBeastYears(100000), fx.setFlag('beastEvolved10000', true), fx.addBloodline('true-phoenix-blood')] }),
      makeResult({ id: 'br-evolve-10000-fail', text: '进化失败，重伤', wheelLabel: '进化失败', weight: 30, effects: [fx.changeBeastYears(-2000), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'br-evolve-10000-death', text: '陨落于进化', wheelLabel: '陨落', weight: 15, effects: [fx.death('万年进化失败身死')], riskLevel: 'deadly' }),
    ],
  }),

  // === 化形为人 ===
  makeEvent({
    id: 'br-transform',
    title: '化形天劫',
    description: '万年妖兽可渡化形天劫，化为人形，从此踏入修仙界。',
    category: 'beast-evolution',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(100000), cond.lacksFlag('beastTransformed')],
    results: [
      makeResult({ id: 'br-transform-success', text: '渡劫成功，化形为人', wheelLabel: '化形成人', weight: 50, effects: [fx.beastTransform({}), fx.setFlag('beastTransformed', true), fx.setRealm(4), fx.addTitle('beast-transformed'), fx.addTalent({ talentId: 'bloodline-awakening' })] }),
      makeResult({ id: 'br-transform-fail', text: '渡劫失败，魂飞魄散', wheelLabel: '渡劫失败', weight: 30, effects: [fx.death('化形天劫失败')], riskLevel: 'deadly' }),
      makeResult({ id: 'br-transform-keep', text: '放弃化形，继续妖兽之身', wheelLabel: '保持妖兽', weight: 30, effects: [fx.setFlag('beastTransformed', true), fx.changeBeastYears(50000)] }),
    ],
  }),

  // === 妖兽间冲突 ===
  makeEvent({
    id: 'br-beast-fight',
    title: '妖兽争斗',
    description: '一只同类妖兽闯入你的领地，企图抢夺你的修炼之地。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({ id: 'br-fight-win', text: '击杀入侵者，吞噬其妖力', wheelLabel: '击杀入侵', weight: 80, effects: [fx.changeBeastYears(50), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'br-fight-flee', text: '不敌逃走，失去领地', wheelLabel: '不敌逃走', weight: 30, effects: [fx.advanceHumanTime(1), fx.setFlag('injured', true)] }),
      makeResult({ id: 'br-fight-death', text: '被入侵者击杀', wheelLabel: '陨落', weight: 10, effects: [fx.death('被同类妖兽击杀')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'br-human-hunter',
    title: '修士捕杀',
    description: '一名修士发现你，企图猎杀你获取妖丹。',
    category: 'beast-route',
    routes: ['beast'],
    results: [
      makeResult({ id: 'br-hunter-win', text: '反杀修士，吞噬其灵力', wheelLabel: '反杀修士', weight: 60, effects: [fx.changeBeastYears(100), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'br-hunter-flee', text: '不敌逃走', wheelLabel: '不敌逃走', weight: 50, effects: [fx.advanceHumanTime(1), fx.setFlag('injured', true)] }),
      makeResult({ id: 'br-hunter-death', text: '被修士猎杀', wheelLabel: '陨落', weight: 20, effects: [fx.death('被修士猎杀')], riskLevel: 'deadly' }),
    ],
  }),

  // === 妖兽奇遇 ===
  makeEvent({
    id: 'br-spirit-fruit',
    title: '灵果现世',
    description: '你发现一株灵果，灵气盎然，可以增加妖力。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    results: [
      makeResult({ id: 'br-fruit-eat', text: '吞食灵果，妖力大涨', wheelLabel: '吞食灵果', weight: 100, effects: [fx.changeBeastYears(500), fx.addTrait('spirit-fruit')] }),
      makeResult({ id: 'br-fruit-guard', text: '守护灵果，等待成熟', wheelLabel: '守护灵果', weight: 50, effects: [fx.changeBeastYears(1000), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'br-bloodline-awaken',
    title: '血脉觉醒',
    description: '在修炼中，你体内的远古血脉开始觉醒。',
    category: 'bloodline',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(1000), cond.lacksFlag('beastBloodlineAwakened')],
    results: [
      makeResult({ id: 'br-blood-dragon', text: '觉醒龙族血脉', wheelLabel: '龙族血脉', weight: 30, effects: [fx.addBloodline('azure-dragon-blood'), fx.setFlag('beastBloodlineAwakened', true)] }),
      makeResult({ id: 'br-blood-phoenix', text: '觉醒凤凰血脉', wheelLabel: '凤凰血脉', weight: 20, effects: [fx.addBloodline('vermillion-bird-blood'), fx.setFlag('beastBloodlineAwakened', true)] }),
      makeResult({ id: 'br-blood-qilin', text: '觉醒麒麟血脉', wheelLabel: '麒麟血脉', weight: 15, effects: [fx.addBloodline('qilin-blood'), fx.setFlag('beastBloodlineAwakened', true)] }),
      makeResult({ id: 'br-blood-none', text: '未能觉醒', wheelLabel: '未能觉醒', weight: 100, effects: [fx.setFlag('beastBloodlineAwakened', true)] }),
    ],
  }),

  // === 妖兽结局 ===
  makeEvent({
    id: 'br-ascension',
    title: '妖兽飞升',
    description: '万年妖兽可渡飞升天劫，飞升仙界。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(1000000), cond.lacksFlag('beastAscended')],
    results: [
      makeResult({ id: 'br-ascend-success', text: '渡劫成功，飞升仙界', wheelLabel: '飞升仙界', weight: 50, effects: [fx.setFlag('beastAscended', true), fx.ending('beast-ascension', '妖兽飞升', 'ascension')] }),
      makeResult({ id: 'br-ascend-fail', text: '渡劫失败，魂飞魄散', wheelLabel: '渡劫失败', weight: 40, effects: [fx.death('妖兽飞升失败')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'br-beast-emperor',
    title: '兽帝之位',
    description: '妖兽至尊可挑战兽帝考核，统御万兽。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.beastYearsAtLeast(500000), cond.lacksFlag('beastEmperorTrial')],
    results: [
      makeResult({ id: 'br-emperor-start', text: '开启兽帝考核', wheelLabel: '兽帝考核', weight: 50, effects: [fx.startImmortalTrial(4, 9, {}), fx.setFlag('beastEmperorTrial', true), fx.setImmortalTrialDeity('beast-emperor', '兽帝', {})] }),
      makeResult({ id: 'br-emperor-skip', text: '暂时放弃', weight: 80, effects: [fx.changeBeastYears(100000), fx.setFlag('beastEmperorTrial', true)] }),
    ],
  }),

  makeEvent({
    id: 'br-dragon-emperor',
    title: '龙帝之位',
    description: '龙族至尊可挑战龙帝考核，统御万龙。',
    category: 'beast-route',
    oneShot: true,
    routes: ['beast'],
    triggerConditions: [cond.hasBloodline('true-dragon-blood'), cond.lacksFlag('dragonEmperorTrial')],
    results: [
      makeResult({ id: 'br-dragon-start', text: '开启龙帝考核', wheelLabel: '龙帝考核', weight: 50, effects: [fx.startImmortalTrial(4, 9, {}), fx.setFlag('dragonEmperorTrial', true), fx.setImmortalTrialDeity('dragon-emperor', '龙帝', {})] }),
      makeResult({ id: 'br-dragon-skip', text: '暂时放弃', weight: 80, effects: [fx.changeBeastYears(200000), fx.setFlag('dragonEmperorTrial', true)] }),
    ],
  }),
];
