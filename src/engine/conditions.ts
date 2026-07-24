// src/engine/conditions.ts
// 条件求值器与事件过滤器

import type { EventCondition } from '../types/event';
import type { CharacterState } from '../types/state';
import type { SpiritualRootGrade } from '../types/core';
import { GRADE_ORDER } from '../data/spiritual-roots';
import { REALMS } from '../data/realms';

/** 灵根品阶等级比较 */
function gradeAtLeast(actual: SpiritualRootGrade | undefined, required: SpiritualRootGrade): boolean {
  if (!actual) return false;
  return GRADE_ORDER[actual] >= GRADE_ORDER[required];
}

/** 主条件求值器 */
export function evaluateCondition(state: CharacterState, condition: EventCondition): boolean {
  if (!state) return false;
  switch (condition.type) {
    case 'allOf':
      return condition.conditions.every((c) => evaluateCondition(state, c));
    case 'anyOf':
      return condition.conditions.some((c) => evaluateCondition(state, c));
    case 'not':
      return !evaluateCondition(state, condition.condition);

    case 'hasFlag':
      return !!state.flags?.[condition.key];
    case 'lacksFlag':
      return !state.flags?.[condition.key];
    case 'flagIs':
      return state.flags?.[condition.key] === condition.value;

    case 'routeIs':
      return state.route === condition.route;
    case 'routeIsNot':
      return state.route !== condition.route;
      
    case 'progressAtLeast':
      return state.cultivationProgress >= condition.value;
    case 'progressBelow':
      return state.cultivationProgress < condition.value;

    case 'transmigrationIs':
      return state.transmigration === condition.mode;
    case 'worldTypeIs':
      return state.worldType === condition.worldType;

    case 'genderIs':
      return state.gender === condition.gender;
    case 'factionIs':
      return state.faction === condition.faction;
    case 'factionIsNot':
      return state.faction !== condition.faction;

    case 'ageAtLeast':
      return state.age >= condition.value;
    case 'ageBelow':
      return state.age < condition.value;
    case 'ageIs':
      // 核心修复：防止因闭关时间跨度大而跳过具体的年龄节点，转为包含判定
      return state.age >= condition.value;

    case 'realmAtLeast':
      return state.realmIndex >= condition.value;
    case 'realmBelow':
      return state.realmIndex < condition.value;
    case 'realmIs':
      return state.realmIndex === condition.value;

    case 'spinCountAtLeast':
      return (state.spinCount ?? 0) >= condition.value;

    case 'spiritStonesAtLeast':
      return (state.spiritStones ?? 0) >= condition.value;
    case 'spiritStonesBelow':
      return (state.spiritStones ?? 0) < condition.value;

    case 'hasArtifactCount':
      return (state.artifacts?.length ?? 0) >= condition.value;
    case 'hasSpiritBoneCount':
      return (state.spiritBones?.length ?? 0) >= condition.value;
    case 'hasTechniqueCount':
      return (state.techniques?.length ?? 0) >= condition.value;
    case 'hasPillCount':
      return (state.pills?.length ?? 0) >= condition.value;
    case 'hasHerbCount':
      return (state.herbs?.length ?? 0) >= condition.value;
    case 'hasBloodlineCount':
      return (state.bloodlines?.length ?? 0) >= condition.value;

    case 'hasTalent':
      return state.talents?.includes(condition.talentId) ?? false;
    case 'lacksTalent':
      return !(state.talents?.includes(condition.talentId) ?? false);

    case 'hasTrait':
      return state.traits?.includes(condition.traitId) ?? false;
    case 'lacksTrait':
      return !(state.traits?.includes(condition.traitId) ?? false);

    case 'hasTitle':
      return state.titles?.includes(condition.titleId) ?? false;
    case 'lacksTitle':
      return !(state.titles?.includes(condition.titleId) ?? false);

    case 'hasBloodline':
      return state.bloodlines?.includes(condition.bloodlineId) ?? false;

    case 'hasDomain':
      return state.domains?.includes(condition.domainId) ?? false;
    case 'lacksDomain':
      return !(state.domains?.includes(condition.domainId) ?? false);
    case 'hasAnyDomain':
      return (state.domains?.length ?? 0) > 0;

    case 'hasDaoBody':
      return state.daoBody?.category === condition.category;

    case 'hasSpiritualRoot':
      return state.spiritualRoot?.elements?.includes(condition.element) ?? false;

    case 'spiritualRootGradeIs':
      return state.spiritualRoot?.grade === condition.grade;
    case 'spiritualRootGradeAtLeast':
      return gradeAtLeast(state.spiritualRoot?.grade, condition.grade as SpiritualRootGrade);

    case 'hasImmortalPosition':
      return state.immortalPosition !== null;
    case 'lacksImmortalPosition':
      return state.immortalPosition === null;

    case 'hasImmortalTrial':
      return state.immortalTrial !== null;
    case 'lacksImmortalTrial':
      return state.immortalTrial === null;
    case 'immortalTrialStatusIs':
      return state.immortalTrial?.status === condition.value;
    case 'immortalTrialStageIs':
      return state.immortalTrial?.currentStage === condition.value;
    case 'immortalTrialTierIs':
      return state.immortalTrial?.tier === condition.value;

    case 'storyBranchIs':
      return state.storyBranch === condition.branch;

    case 'hasArtifact': {
      if (!state.artifacts?.length) return false;
      if (condition.slot && !state.artifacts.some((a) => (a as any).slot === condition.slot)) return false;
      return true;
    }
    case 'lacksArtifactSlot':
      return !state.artifacts?.some((a) => (a as any).slot === condition.slot);

    case 'beastYearsAtLeast':
      return (state.beast?.years ?? 0) >= condition.value;
    case 'beastYearsBelow':
      return (state.beast?.years ?? 0) < condition.value;

    case 'isBeastRoute':
      return state.route === 'beast';
    case 'isHumanRoute':
      return state.route === 'human';

    case 'hasPastLife':
      return state.pastLife !== null;
    case 'lacksPastLife':
      return state.pastLife === null;

    case 'hasGodhood':
      return state.immortalPosition !== null;
    case 'lacksGodhood':
      return state.immortalPosition === null;
    case 'godhoodTierAtLeast':
      return (state.immortalPosition?.tier ?? 0) >= condition.value;

    case 'custom':
      return true;

    default:
      return true;
  }
}

/** 批量求值 */
export function evaluateAll(state: CharacterState, conditions?: EventCondition[]): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((c) => evaluateCondition(state, c));
}

/** 检查事件结果是否可用 */
export function canResultTrigger(state: CharacterState, result: any): boolean {
  if (result.enabled === false) return false;
  if (!result.conditions || result.conditions.length === 0) return true;
  return evaluateAll(state, result.conditions);
}

/** 获取事件中可用的结果 */
export function getAvailableResults(state: CharacterState, event: any): any[] {
  return (event.results || []).filter((r: any) => canResultTrigger(state, r));
}

/** 检查事件是否可触发 */
export function canEventTrigger(state: CharacterState, event: any): boolean {
  // 世界观物理隔离修正
  // low-martial(武侠) 绝对禁绝：灵根/炼丹/法宝/阵法/修仙宗门/飞升，及一切修仙境界专属类别
  if (state.worldType === 'low-martial') {
    const blocked = ['alchemy', 'artifact', 'formation', 'tribulation', 'true-immortal', 'core-formation', 'nascent-soul', 'deity-transform', 'integration', 'mahayana', 'bloodline'];
    if (blocked.includes(event.category)) return false;
    // 修仙境界专属类别（qi-condensation/foundation 描述灵气筑基），仅当事件显式允许武侠世界时才放行
    const cultivationRealms = ['qi-condensation', 'foundation'];
    if (cultivationRealms.includes(event.category) && !(event.worldTypes && event.worldTypes.includes('low-martial'))) {
      return false;
    }
    // 强制截断跨界事件
    if (event.realmRange && event.realmRange[0] > 5) return false;
  } else if (state.worldType === 'high-martial') {
    const blocked = ['tribulation', 'true-immortal', 'integration', 'mahayana'];
    if (blocked.includes(event.category)) return false;
    if (event.realmRange && event.realmRange[0] > 8) return false;
  } else if (state.worldType === 'xuanhuan') {
    const blocked = ['tribulation', 'true-immortal'];
    if (blocked.includes(event.category)) return false;
  }

  if (event.routes && event.routes.length > 0 && !event.routes.includes(state.route)) return false;
  if (event.worldTypes && event.worldTypes.length > 0 && !event.worldTypes.includes(state.worldType)) return false;

  if (event.realmRange) {
    const [min, max] = event.realmRange;
    if (state.realmIndex < min || state.realmIndex > max) return false;
  }

  if (event.minAge !== undefined && state.age < event.minAge) return false;
  if (event.maxAge !== undefined && state.age > event.maxAge) return false;
  if (event.requiredBranch !== undefined && event.requiredBranch !== null && state.storyBranch !== event.requiredBranch) return false;

  if (event.requiredFlags) {
    for (const flag of event.requiredFlags) if (!state.flags?.[flag]) return false;
  }
  if (event.excludedFlags) {
    for (const flag of event.excludedFlags) if (state.flags?.[flag]) return false;
  }

  if (!evaluateAll(state, event.triggerConditions)) return false;
  if (event.oneShot && state.consumedEvents?.includes(event.id)) return false;

  // 核心防御：如果一个事件没有任何有效的结果（例如穷得连保底选项都选不了），则该事件对当前状态作废
  const validResults = getAvailableResults(state, event);
  if (validResults.length === 0) return false;

  return true;
}

/** 获取该次转动可用的事件 */
export function getAvailableEvents(state: CharacterState, allEvents: any[]): any[] {
  return allEvents.filter((e) => canEventTrigger(state, e));
}

export function getResultRiskLevel(result: any): 'safe' | 'normal' | 'risky' | 'deadly' {
  if (result.riskLevel) return result.riskLevel;
  const effects = result.effects || [];
  if (effects.some((e: any) => e.type === 'death')) return 'deadly';
  if (effects.some((e: any) => e.type === 'ending')) return 'risky';
  return 'normal';
}

export { REALMS };