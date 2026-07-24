// src/events/demonic.ts
// 魔道专属事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const DEMONIC_EVENTS: GameEvent[] = [
  makeEvent({
    id: 'dm-blood-sacrifice',
    title: '血祭大法',
    description: '你尝试修炼血祭大法，需要献祭生灵换取修为。',
    category: 'demonic',
    realmRange: [2, 8],
    requiredBranch: 2,
    results: [
      makeResult({ id: 'dm-blood-success', text: '血祭成功，修为大进', wheelLabel: '血祭成功', weight: 80, effects: [fx.changeCultivationProgress(50), fx.addTrait('evil-act')] }),
      makeResult({ id: 'dm-blood-backfire', text: '血祭反噬，重伤', wheelLabel: '血祭反噬', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'dm-blood-discovered', text: '被正道发现，遭到追杀', wheelLabel: '被正道追杀', weight: 30, effects: [fx.setFlag('hasEnemy', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'dm-soul-refine',
    title: '炼魂之术',
    description: '你尝试炼制魂魄，将其化为魂器。',
    category: 'demonic',
    realmRange: [3, 8],
    requiredBranch: 2,
    results: [
      makeResult({ id: 'dm-soul-success', text: '炼魂成功，获得魂器', wheelLabel: '炼魂成功', weight: 60, effects: [fx.addArtifact({ artifact: { id: 'soul-art', name: '魂器', grade: 'treasure', years: 3000, skills: ['魂力'] } }), fx.addTrait('evil-act')] }),
      makeResult({ id: 'dm-soul-fail', text: '炼魂失败，魂魄反噬', wheelLabel: '炼魂失败', weight: 30, effects: [fx.setFlag('heart-demon-risk', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dm-poison-cultivate',
    title: '毒功修炼',
    description: '你尝试修炼万毒真经，需要以身试毒。',
    category: 'demonic',
    realmRange: [2, 7],
    requiredBranch: 2,
    results: [
      makeResult({ id: 'dm-poison-success', text: '毒功大成，万毒不侵', wheelLabel: '毒功大成', weight: 60, effects: [fx.addTalent({ talentId: 'beast-tamer' }), fx.setDaoBody({ id: 'ten-thousand-poison-body' }), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'dm-poison-fail', text: '中毒重伤', wheelLabel: '中毒重伤', weight: 40, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'dm-poison-death', text: '中毒身亡', wheelLabel: '陨落', weight: 10, effects: [fx.death('修炼毒功失败')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dm-demon-invasion-join',
    title: '魔道远征',
    description: '魔道宗门组织远征，讨伐正道宗门。',
    category: 'demonic',
    oneShot: true,
    realmRange: [3, 8],
    requiredBranch: 2,
    results: [
      makeResult({ id: 'dm-invasion-hero', text: '在远征中立下大功', wheelLabel: '远征立功', weight: 60, effects: [fx.addTitle('demon-war-hero'), fx.changeCultivationProgress(40), fx.addSpiritStones(500)] }),
      makeResult({ id: 'dm-invasion-loot', text: '抢掠大量资源', wheelLabel: '抢掠资源', weight: 50, effects: [fx.addSpiritStones(800), fx.addArtifact({ artifact: { id: 'loot-art', name: '战利品', grade: 'treasure', years: 3000, skills: ['灵力'] } })] }),
      makeResult({ id: 'dm-invasion-injured', text: '远征中受伤', wheelLabel: '远征受伤', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dm-invasion-death', text: '陨落于远征', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于魔道远征')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dm-heart-demon-cultivate',
    title: '天魔大法',
    description: '你尝试修炼天魔大法，以心魔入道。',
    category: 'demonic',
    oneShot: true,
    realmRange: [4, 8],
    requiredBranch: 2,
    triggerConditions: [cond.lacksFlag('tianmoCultivated')],
    results: [
      makeResult({ id: 'dm-tianmo-success', text: '天魔大法大成', wheelLabel: '天魔大成', weight: 50, effects: [fx.addTechnique('tianmo-dafa'), fx.setFlag('tianmoCultivated', true), fx.changeCultivationProgress(60), fx.addTalent({ talentId: 'prophecy' })] }),
      makeResult({ id: 'dm-tianmo-fail', text: '心魔反噬，神智受损', wheelLabel: '心魔反噬', weight: 30, effects: [fx.setFlag('heart-demon-risk', true), fx.setFlag('tianmoCultivated', true)], riskLevel: 'risky' }),
      makeResult({ id: 'dm-tianmo-death', text: '心魔彻底控制，自爆而亡', wheelLabel: '陨落', weight: 15, effects: [fx.death('天魔大法反噬')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dm-blood-pool',
    title: '血海修炼',
    description: '在血河宗的血海中修炼，可以快速提升修为，但有反噬风险。',
    category: 'demonic',
    oneShot: true,
    realmRange: [3, 7],
    requiredBranch: 2,
    results: [
      makeResult({ id: 'dm-pool-success', text: '血海修炼，修为大进', wheelLabel: '血海修炼', weight: 60, effects: [fx.changeCultivationProgress(60), fx.addBloodline('spirit-fox-blood')] }),
      makeResult({ id: 'dm-pool-backfire', text: '血海反噬，心性大变', wheelLabel: '血海反噬', weight: 30, effects: [fx.setFlag('heart-demon-risk', true), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'dm-pool-death', text: '被血海吞噬', wheelLabel: '陨落', weight: 10, effects: [fx.death('被血海吞噬')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dm-soul-devour',
    title: '吞噬元神',
    description: '击杀修士后，可吞噬其元神增加修为，但会沾染业力。',
    category: 'demonic',
    realmRange: [4, 8],
    requiredBranch: 2,
    results: [
      makeResult({ id: 'dm-devour-success', text: '吞噬元神，修为暴涨', wheelLabel: '吞噬元神', weight: 50, effects: [fx.changeCultivationProgress(60), fx.addTrait('evil-act')] }),
      makeResult({ id: 'dm-devour-conflict', text: '元神冲突，重伤', wheelLabel: '元神冲突', weight: 30, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dm-devour-corruption', text: '沾染业力，堕入魔道', wheelLabel: '堕入魔道', weight: 20, effects: [fx.setFlag('heart-demon-risk', true), fx.changeCultivationProgress(40)] }),
    ],
  }),

  makeEvent({
    id: 'dm-immortal-trial-demon',
    title: '魔帝考核',
    description: '魔修至尊可挑战魔帝考核，统御万魔。',
    category: 'demonic',
    oneShot: true,
    realmRange: [7, 9],
    requiredBranch: 2,
    triggerConditions: [cond.factionIs('demonic'), cond.lacksFlag('demonEmperorTrial')],
    results: [
      makeResult({ id: 'dm-emperor-start', text: '开启魔帝考核', wheelLabel: '魔帝考核', weight: 50, effects: [fx.startImmortalTrial(4, 9, {}), fx.setFlag('demonEmperorTrial', true), fx.setImmortalTrialDeity('demon-emperor', '魔帝', {})] }),
      makeResult({ id: 'dm-emperor-skip', text: '暂时放弃', weight: 80, effects: [fx.setFlag('demonEmperorTrial', true), fx.changeCultivationProgress(30)] }),
    ],
  }),
];
