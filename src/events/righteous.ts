// src/events/righteous.ts
// 正道专属事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const RIGHTEOUS_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'rg-save-mortal',
    title: '救死扶伤',
    description: '路遇凡人遭遇危难，你出手相救。',
    category: 'righteous',
    realmRange: [2, 8],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'rg-save-success', text: '救下凡人，获得善报', wheelLabel: '救下凡人', weight: 80, effects: [fx.addTrait('righteous-act'), fx.changeCultivationProgress(15), fx.addTalent({ talentId: 'lucky-star' })] }),
      makeResult({ id: 'rg-save-reward', text: '凡人感恩，献上家传宝物', wheelLabel: '获得宝物', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'mortal-treasure', name: '家传宝物', grade: 'spirit', years: 200, skills: ['凡人之福'] } })] }),
      makeResult({ id: 'rg-save-fail', text: '未能救下，但已尽力', wheelLabel: '未能救下', weight: 30, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'rg-subdue-demon',
    title: '降妖除魔',
    description: '听闻有魔修为祸一方，你前去降妖除魔。',
    category: 'righteous',
    oneShot: false,
    realmRange: [3, 8],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'rg-subdue-win', text: '击杀魔修，为民除害', wheelLabel: '为民除害', weight: 70, effects: [fx.addTitle('demon-slayer'), fx.changeCultivationProgress(30), fx.addSpiritStones(200)] }),
      makeResult({ id: 'rg-subdue-capture', text: '生擒魔修，移交宗门', wheelLabel: '生擒魔修', weight: 50, effects: [fx.addTitle('demon-slayer'), fx.changeCultivationProgress(40), fx.addSpiritStones(300)] }),
      makeResult({ id: 'rg-subdue-fail', text: '不敌魔修，重伤逃走', wheelLabel: '不敌逃走', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rg-subdue-death', text: '陨落于魔修之手', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于降妖除魔')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'rg-sword-discuss',
    title: '论剑大会',
    description: '正道举办论剑大会，各派剑修齐聚一堂。',
    category: 'righteous',
    oneShot: true,
    realmRange: [3, 7],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'rg-sword-win', text: '论剑夺魁，剑道大进', wheelLabel: '论剑夺魁', weight: 40, effects: [fx.addTitle('sword-champion'), fx.changeCultivationProgress(50), fx.addTalent({ talentId: 'sword-genius' })] }),
      makeResult({ id: 'rg-sword-top3', text: '进入前三', wheelLabel: '前三', weight: 60, effects: [fx.changeCultivationProgress(30), fx.addSpiritStones(200)] }),
      makeResult({ id: 'rg-sword-normal', text: '表现平平', wheelLabel: '表现平平', weight: 80, effects: [fx.changeCultivationProgress(10), fx.addSpiritStones(50)] }),
    ],
  }),

  makeEvent({
    id: 'rg-protect-sect',
    title: '护宗大阵',
    description: '宗门遭遇强敌入侵，需要启动护宗大阵。',
    category: 'righteous',
    oneShot: true,
    realmRange: [3, 7],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'rg-protect-success', text: '成功抵御入侵', wheelLabel: '抵御入侵', weight: 70, effects: [fx.addTitle('sect-guardian'), fx.changeCultivationProgress(40), fx.addSpiritStones(300)] }),
      makeResult({ id: 'rg-protect-fail', text: '大阵被破，宗门受损', wheelLabel: '大阵被破', weight: 30, effects: [fx.setFlag('sect-declined', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'rg-immortal-trial-sword-emperor',
    title: '剑帝考核',
    description: '剑修至尊可挑战剑帝考核。',
    category: 'righteous',
    oneShot: true,
    realmRange: [7, 9],
    requiredBranch: 1,
    triggerConditions: [cond.hasTalent('sword-genius'), cond.lacksFlag('swordEmperorTrial')],
    results: [
      makeResult({ id: 'rg-sword-emperor-start', text: '开启剑帝考核', wheelLabel: '剑帝考核', weight: 50, effects: [fx.startImmortalTrial(3, 9, {}), fx.setFlag('swordEmperorTrial', true), fx.setImmortalTrialDeity('sword-emperor', '剑帝', {})] }),
      makeResult({ id: 'rg-sword-emperor-skip', text: '暂时放弃', weight: 80, effects: [fx.setFlag('swordEmperorTrial', true), fx.changeCultivationProgress(30)] }),
    ],
  }),

  makeEvent({
    id: 'rg-sword-ancestor',
    title: '剑祖考核',
    description: '剑道巅峰可挑战剑祖考核，万剑之祖。',
    category: 'righteous',
    oneShot: true,
    realmRange: [8, 11],
    requiredBranch: 1,
    triggerConditions: [cond.hasTalent('sword-genius'), cond.lacksFlag('swordAncestorTrial')],
    results: [
      makeResult({ id: 'rg-sword-ancestor-start', text: '开启剑祖考核', wheelLabel: '剑祖考核', weight: 30, effects: [fx.startImmortalTrial(4, 9, {}), fx.setFlag('swordAncestorTrial', true), fx.setImmortalTrialDeity('sword-ancestor', '剑祖', {})] }),
      makeResult({ id: 'rg-sword-ancestor-skip', text: '暂时放弃', weight: 80, effects: [fx.setFlag('swordAncestorTrial', true), fx.changeCultivationProgress(40)] }),
    ],
  }),

  makeEvent({
    id: 'rg-disciple-recruit',
    title: '招收弟子',
    description: '宗门举办收徒大会，你负责选拔新弟子。',
    category: 'righteous',
    oneShot: true,
    realmRange: [4, 8],
    requiredBranch: 1,
    triggerConditions: [cond.hasFlag('becameElder')],
    results: [
      makeResult({ id: 'rg-recruit-talent', text: '发现一名绝世天才', wheelLabel: '绝世天才', weight: 20, effects: [fx.addTitle('master-of-genius'), fx.addTalent({ talentId: 'sharp-mind' }), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'rg-recruit-normal', text: '招收数名普通弟子', wheelLabel: '普通弟子', weight: 80, effects: [fx.changeCultivationProgress(15), fx.addSpiritStones(100)] }),
    ],
  }),

  makeEvent({
    id: 'rg-scripture-study',
    title: '参悟典籍',
    description: '宗门藏经阁中有一本上古典籍，你尝试参悟。',
    category: 'righteous',
    oneShot: true,
    realmRange: [3, 8],
    requiredBranch: 1,
    triggerConditions: [cond.lacksFlag('scriptureStudied')],
    results: [
      makeResult({ id: 'rg-scripture-insight', text: '参悟有得，修为大进', wheelLabel: '参悟有得', weight: 60, effects: [fx.addTechnique('ancient-scripture'), fx.changeCultivationProgress(50), fx.setFlag('scriptureStudied', true)] }),
      makeResult({ id: 'rg-scripture-fail', text: '参悟失败', wheelLabel: '参悟失败', weight: 60, effects: [fx.setFlag('scriptureStudied', true), fx.changeCultivationProgress(10)] }),
    ],
  }),
];
