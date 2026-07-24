// src/events/helpers.ts
// 事件构造辅助函数

import type { GameEvent, EventResult, EventCondition, EventEffect } from '../types/event';
import type { CharacterState } from '../types/state';
import type { CultivationRoute, WorldType, StoryBranch } from '../types/core';

let nextId = 0;

/** 生成唯一 ID */
export function genId(prefix: string): string {
  nextId++;
  return `${prefix}-${nextId.toString(36).padStart(4, '0')}`;
}

/** 创建事件 */
export function makeEvent(opts: {
  id?: string;
  title?: string;
  description?: string;
  category: GameEvent['category'];
  results: EventResult[];
  triggerConditions?: EventCondition[];
  oneShot?: boolean;
  tags?: string[];
  routes?: CultivationRoute[];
  worldTypes?: WorldType[];
  realmRange?: [number, number];
  minAge?: number;
  maxAge?: number;
  requiredBranch?: StoryBranch;
  requiredFlags?: string[];
  excludedFlags?: string[];
  weight?: number;
}): GameEvent {
  return {
    id: opts.id ?? genId('evt'),
    title: opts.title,
    description: opts.description,
    category: opts.category,
    results: opts.results,
    triggerConditions: opts.triggerConditions,
    oneShot: opts.oneShot,
    tags: opts.tags,
    routes: opts.routes,
    worldTypes: opts.worldTypes,
    realmRange: opts.realmRange,
    minAge: opts.minAge,
    maxAge: opts.maxAge,
    requiredBranch: opts.requiredBranch,
    requiredFlags: opts.requiredFlags,
    excludedFlags: opts.excludedFlags,
  } as GameEvent;
}

/** 创建事件结果 */
export function makeResult(opts: {
  id?: string;
  text: string;
  wheelLabel?: string;
  weight: number;
  enabled?: boolean;
  conditions?: EventCondition[];
  effects?: EventEffect[];
  customHandler?: string;
  riskLevel?: 'safe' | 'normal' | 'risky' | 'deadly';
  resultDescription?: string;
}): EventResult {
  return {
    id: opts.id ?? genId('res'),
    text: opts.text,
    wheelLabel: opts.wheelLabel ?? (opts.text.length > 8 ? opts.text.slice(0, 8) + '...' : opts.text),
    weight: opts.weight,
    enabled: opts.enabled ?? true,
    conditions: opts.conditions,
    effects: opts.effects,
    customHandler: opts.customHandler,
    riskLevel: opts.riskLevel,
    resultDescription: opts.resultDescription,
  };
}

/** 简单条件构造器 */
export const cond = {
  hasFlag: (key: string): EventCondition => ({ type: 'hasFlag', key }),
  lacksFlag: (key: string): EventCondition => ({ type: 'lacksFlag', key }),
  flagIs: (key: string, value: any): EventCondition => ({ type: 'flagIs', key, value }),
  routeIs: (route: CultivationRoute): EventCondition => ({ type: 'routeIs', route }),
  routeIsNot: (route: CultivationRoute): EventCondition => ({ type: 'routeIsNot', route }),
  transmigrationIs: (mode: any): EventCondition => ({ type: 'transmigrationIs', mode }),
  worldTypeIs: (wt: WorldType): EventCondition => ({ type: 'worldTypeIs', worldType: wt }),
  genderIs: (g: any): EventCondition => ({ type: 'genderIs', gender: g }),
  factionIs: (f: any): EventCondition => ({ type: 'factionIs', faction: f }),
  factionIsNot: (f: any): EventCondition => ({ type: 'factionIsNot', faction: f }),
  ageAtLeast: (v: number): EventCondition => ({ type: 'ageAtLeast', value: v }),
  ageBelow: (v: number): EventCondition => ({ type: 'ageBelow', value: v }),
  ageIs: (v: number): EventCondition => ({ type: 'ageIs', value: v }),
  realmAtLeast: (v: number): EventCondition => ({ type: 'realmAtLeast', value: v }),
  realmBelow: (v: number): EventCondition => ({ type: 'realmBelow', value: v }),
  realmIs: (v: number): EventCondition => ({ type: 'realmIs', value: v }),
  spinCountAtLeast: (v: number): EventCondition => ({ type: 'spinCountAtLeast', value: v }),
  spiritStonesAtLeast: (v: number): EventCondition => ({ type: 'spiritStonesAtLeast', value: v }),
  spiritStonesBelow: (v: number): EventCondition => ({ type: 'spiritStonesBelow', value: v }),
  hasArtifactCount: (v: number): EventCondition => ({ type: 'hasArtifactCount', value: v }),
  hasSpiritBoneCount: (v: number): EventCondition => ({ type: 'hasSpiritBoneCount', value: v }),
  hasTechniqueCount: (v: number): EventCondition => ({ type: 'hasTechniqueCount', value: v }),
  hasPillCount: (v: number): EventCondition => ({ type: 'hasPillCount', value: v }),
  hasHerbCount: (v: number): EventCondition => ({ type: 'hasHerbCount', value: v }),
  hasBloodlineCount: (v: number): EventCondition => ({ type: 'hasBloodlineCount', value: v }),
  hasTalent: (id: string): EventCondition => ({ type: 'hasTalent', talentId: id }),
  lacksTalent: (id: string): EventCondition => ({ type: 'lacksTalent', talentId: id }),
  hasTrait: (id: string): EventCondition => ({ type: 'hasTrait', traitId: id }),
  lacksTrait: (id: string): EventCondition => ({ type: 'lacksTrait', traitId: id }),
  hasTitle: (id: string): EventCondition => ({ type: 'hasTitle', titleId: id }),
  hasBloodline: (id: string): EventCondition => ({ type: 'hasBloodline', bloodlineId: id }),
  hasDomain: (id: string): EventCondition => ({ type: 'hasDomain', domainId: id }),
  hasAnyDomain: (): EventCondition => ({ type: 'hasAnyDomain' }),
  hasDaoBody: (cat: string): EventCondition => ({ type: 'hasDaoBody', category: cat }),
  hasSpiritualRoot: (el: any): EventCondition => ({ type: 'hasSpiritualRoot', element: el }),
  spiritualRootGradeAtLeast: (g: string): EventCondition => ({ type: 'spiritualRootGradeAtLeast', grade: g }),
  hasImmortalPosition: (): EventCondition => ({ type: 'hasImmortalPosition' }),
  lacksImmortalPosition: (): EventCondition => ({ type: 'lacksImmortalPosition' }),
  hasImmortalTrial: (): EventCondition => ({ type: 'hasImmortalTrial' }),
  lacksImmortalTrial: (): EventCondition => ({ type: 'lacksImmortalTrial' }),
  immortalTrialStatusIs: (v: string): EventCondition => ({ type: 'immortalTrialStatusIs', value: v }),
  storyBranchIs: (b: StoryBranch): EventCondition => ({ type: 'storyBranchIs', branch: b }),
  beastYearsAtLeast: (v: number): EventCondition => ({ type: 'beastYearsAtLeast', value: v }),
  isBeastRoute: (): EventCondition => ({ type: 'isBeastRoute' }),
  isHumanRoute: (): EventCondition => ({ type: 'isHumanRoute' }),
  hasPastLife: (): EventCondition => ({ type: 'hasPastLife' }),
  lacksPastLife: (): EventCondition => ({ type: 'lacksPastLife' }),
  hasGodhood: (): EventCondition => ({ type: 'hasGodhood' }),
  lacksGodhood: (): EventCondition => ({ type: 'lacksGodhood' }),
  allOf: (...cs: EventCondition[]): EventCondition => ({ type: 'allOf', conditions: cs }),
  anyOf: (...cs: EventCondition[]): EventCondition => ({ type: 'anyOf', conditions: cs }),
  not: (c: EventCondition): EventCondition => ({ type: 'not', condition: c }),
  progressAtLeast: (val: number): EventCondition => ({ type: 'progressAtLeast', value: val }),
  progressBelow: (val: number): EventCondition => ({ type: 'progressBelow', value: val }),
};

/** 简单效果构造器 */
export const fx = {
  setName: (name: string): EventEffect => ({ type: 'setName', name }),
  setGender: (selection: any): EventEffect => ({ type: 'setGender', selection }),
  setRoute: (route: CultivationRoute): EventEffect => ({ type: 'setRoute', route }),
  setFaction: (selection: any): EventEffect => ({ type: 'setFaction', selection }),
  setWorldType: (wt: WorldType): EventEffect => ({ type: 'setWorldType', worldType: wt }),
  setTransmigration: (mode: any): EventEffect => ({ type: 'setTransmigration', mode }),
  setPastLife: (pastLife: any): EventEffect => ({ type: 'setPastLife', pastLife }),
  setSpiritualRoot: (selection: any): EventEffect => ({ type: 'setSpiritualRoot', selection }),
  setInnateFoundation: (selection: any, value: number): EventEffect => ({ type: 'setInnateFoundation', selection, value }),
  setDaoBody: (selection: any, rank?: number): EventEffect => ({ type: 'setDaoBody', selection, rank }),
  setAppearance: (selection: any, rank: number): EventEffect => ({ type: 'setAppearance', selection, rank }),
  changeAppearanceRank: (amount: number): EventEffect => ({ type: 'changeAppearanceRank', amount }),
  setAge: (value: number): EventEffect => ({ type: 'setAge', value }),
  advanceHumanTime: (years: number): EventEffect => ({ type: 'advanceHumanTime', years }),
  setTimelineEra: (selection: any): EventEffect => ({ type: 'setTimelineEra', selection }),
  setStoryBranch: (branch: StoryBranch): EventEffect => ({ type: 'setStoryBranch', branch }),
  changeRealm: (amount: number): EventEffect => ({ type: 'changeRealm', amount }),
  changeRealmUnlessTraits: (amount: number, traitIds: string[]): EventEffect => ({ type: 'changeRealmUnlessTraits', amount, traitIds }),
  changeRealmWithFloor: (amount: number, floor: number, unlessTraitIds?: string[]): EventEffect => ({ type: 'changeRealmWithFloor', amount, floor, unlessTraitIds }),
  setRealm: (value: number): EventEffect => ({ type: 'setRealm', value }),
  changeCultivationProgress: (amount: number): EventEffect => ({ type: 'changeCultivationProgress', amount }),
  setCultivationProgress: (value: number): EventEffect => ({ type: 'setCultivationProgress', value }),
  breakthrough: (realm: any): EventEffect => ({ type: 'breakthrough', realm }),
  changeBeastYears: (amount: number): EventEffect => ({ type: 'changeBeastYears', amount }),
  setBeastYears: (value: number): EventEffect => ({ type: 'setBeastYears', value }),
  setBeastSpecies: (selection: any): EventEffect => ({ type: 'setBeastSpecies', selection }),
  beastEvolve: (selection: any): EventEffect => ({ type: 'beastEvolve', selection }),
  beastTransform: (selection: any): EventEffect => ({ type: 'beastTransform', selection }),
  addArtifact: (selection: any): EventEffect => ({ type: 'addArtifact', selection }),
  addArtifactToSlot: (slot: string, selection: any): EventEffect => ({ type: 'addArtifactToSlot', slot, selection }),
  addSpiritBone: (spiritBone: any): EventEffect => ({ type: 'addSpiritBone', spiritBone }),
  changeAllArtifactYears: (amount: number): EventEffect => ({ type: 'changeAllArtifactYears', amount }),
  changeAllSpiritBoneYears: (amount: number): EventEffect => ({ type: 'changeAllSpiritBoneYears', amount }),
  refineArtifact: (slot: string, gradeUp: boolean): EventEffect => ({ type: 'refineArtifact', slot, gradeUp }),
  addTalent: (selection: any): EventEffect => ({ type: 'addTalent', selection }),
  addTrait: (traitId: string): EventEffect => ({ type: 'addTrait', traitId }),
  addTitle: (titleId: string): EventEffect => ({ type: 'addTitle', titleId }),
  removeTitle: (titleId: string): EventEffect => ({ type: 'removeTitle', titleId }),
  addBloodline: (bloodlineId: string): EventEffect => ({ type: 'addBloodline', bloodlineId }),
  addAttribute: (attributeId: string): EventEffect => ({ type: 'addAttribute', attributeId }),
  addDomain: (selection: any): EventEffect => ({ type: 'addDomain', selection }),
  changeDomainRank: (amount: number): EventEffect => ({ type: 'changeDomainRank', amount }),
  addSpiritStones: (amount: number): EventEffect => ({ type: 'addSpiritStones', amount }),
  addHerb: (herbId: string): EventEffect => ({ type: 'addHerb', herbId }),
  addPill: (pillId: string): EventEffect => ({ type: 'addPill', pillId }),
  addTechnique: (techniqueId: string): EventEffect => ({ type: 'addTechnique', techniqueId }),
  setFlag: (key: string, value: any): EventEffect => ({ type: 'setFlag', key, value }),
  clearFlag: (key: string): EventEffect => ({ type: 'clearFlag', key }),
  startImmortalTrial: (tier: number, total: number, selection: any): EventEffect => ({ type: 'startImmortalTrial', tier, total, selection }),
  setImmortalTrialDeity: (deityId: string, deityName: string, selection: any): EventEffect => ({ type: 'setImmortalTrialDeity', deityId, deityName, selection }),
  advanceImmortalTrialStage: (selection: any): EventEffect => ({ type: 'advanceImmortalTrialStage', selection }),
  claimImmortalTrialReward: (stage: number, selection: any): EventEffect => ({ type: 'claimImmortalTrialReward', stage, selection }),
  grantImmortalPosition: (godhoodId: string, selection?: any): EventEffect => ({ type: 'grantImmortalPosition', godhoodId, selection }),
  startProfoundTrial: (tier: number, total: number, selection: any): EventEffect => ({ type: 'startProfoundTrial', tier, total, selection }),
  setProfoundTrialDeity: (deityId: string, deityName: string, selection: any): EventEffect => ({ type: 'setProfoundTrialDeity', deityId, deityName, selection }),
  advanceTimeline: (years: number): EventEffect => ({ type: 'advanceTimeline', years }),
  death: (reason: string): EventEffect => ({ type: 'death', reason }),
  ending: (endingId: string, title: string, category: string): EventEffect => ({ type: 'ending', endingId, title, category }),
  custom: (handler: string, data?: any): EventEffect => ({ type: 'custom', handler, data }),
  spendSpiritStones: (amount: number): EventEffect => ({ type: 'spendSpiritStones', amount }),
  restoreHealth: (opts?: { clearSevere?: boolean; clearPoison?: boolean }): EventEffect => ({ type: 'restoreHealth', ...opts }),
  clearNegativeFlags: (): EventEffect => ({ type: 'clearNegativeFlags' }),
  clearBreakthroughFail: (): EventEffect => ({ type: 'clearBreakthroughFail' }),
  clearRecentPill: (): EventEffect => ({ type: 'clearRecentPill' }),
  addKarma: (amount: number): EventEffect => ({ type: 'addKarma', amount }),
  addLifespan: (years: number): EventEffect => ({ type: 'addLifespan', years }),
  addReputation: (amount: number): EventEffect => ({ type: 'addReputation', amount }),
  changeAllArtifactGrades: (delta: number): EventEffect => ({ type: 'changeAllArtifactGrades', delta }),
  setFlagIfLacks: (key: string, value: any): EventEffect => ({ type: 'setFlagIfLacks', key, value }),
};

/** 容貌等级描述 */
export function appearanceRankText(rank: number): string {
  if (rank >= 7) return '倾国倾城，沉鱼落雁';
  if (rank >= 6) return '绝代风华';
  if (rank >= 5) return '国色天香';
  if (rank >= 4) return '清丽脱俗';
  if (rank >= 3) return '秀美可人';
  if (rank >= 2) return '端正清秀';
  if (rank >= 1) return '相貌平平';
  return '貌不惊人';
}
