// src/types/event.ts
// 事件与效果系统类型定义

import type {
  TransmigrationMode,
  WorldType,
  Gender,
  CultivationRoute,
  Faction,
  Realm,
  SpiritElement,
  StoryBranch,
  GodhoodId,
  TraitId,
  TalentId,
  TitleId,
  DomainId,
  BloodlineId,
  ArtifactGrade,
} from './core';
import type { WheelOption, CharacterState } from './state';

// ===== 事件结构 =====

/** 事件结果（轮盘选项对应的内容） */
export interface EventResult {
  id: string;
  text: string;
  /** 转盘上显示的标签 */
  wheelLabel: string;
  /** 权重 */
  weight: number;
  /** 是否默认启用 */
  enabled: boolean;
  /** 触发该结果需要满足的条件 */
  conditions?: EventCondition[];
  /** 触发后的效果列表 */
  effects?: EventEffect[];
  /** 自定义处理器ID（用于复杂逻辑） */
  customHandler?: string;
  /** 风险等级（用于UI提示） */
  riskLevel?: 'safe' | 'normal' | 'risky' | 'deadly';
  /** 该结果被选中后的提示 */
  resultDescription?: string;
}

/** 完整事件 */
export interface GameEvent {
  id: string;
  /** 事件标题 */
  title?: string;
  /** 事件描述 */
  description?: string;
  /** 事件类别 */
  category: EventCategory;
  /** 该事件可被触发的条件 */
  triggerConditions?: EventCondition[];
  /** 该事件的所有可能结果 */
  results: EventResult[];
  /** 事件是否一次性（触发后从池中移除） */
  oneShot?: boolean;
  /** 事件标签 */
  tags?: string[];
  /** 该事件适用的路线 */
  routes?: CultivationRoute[];
  /** 该事件适用的世界类型 */
  worldTypes?: WorldType[];
  /** 该事件适用的境界范围 */
  realmRange?: [number, number];
  /** 该事件的最低年龄 */
  minAge?: number;
  /** 该事件的最高年龄 */
  maxAge?: number;
  /** 该事件所需的剧情分支 */
  requiredBranch?: StoryBranch;
  /** 该事件所需的标记 */
  requiredFlags?: string[];
  /** 该事件排斥的标记 */
  excludedFlags?: string[];
}

/** 事件类别 */
export type EventCategory =
  | 'birth'           // 出生
  | 'transmigration'  // 穿越设定
  | 'awakening'       // 觉醒灵根
  | 'childhood'       // 童年
  | 'qi-condensation' // 练气期
  | 'foundation'      // 筑基期
  | 'core-formation'  // 金丹期
  | 'nascent-soul'    // 元婴期
  | 'deity-transform' // 化神期
  | 'integration'     // 合体期
  | 'mahayana'        // 大乘期
  | 'tribulation'     // 渡劫期
  | 'true-immortal'   // 真仙期
  | 'beast-route'     // 妖兽路线
  | 'beast-evolution' // 妖兽进化
  | 'sect'            // 宗门事件
  | 'righteous'       // 正道事件
  | 'demonic'         // 魔道事件
  | 'wild'            // 散修事件
  | 'adventure'       // 奇遇秘境
  | 'combat'          // 战斗事件
  | 'romance'         // 情缘
  | 'karma'           // 因果劫难
  | 'artifact'        // 法宝相关
  | 'alchemy'         // 炼丹
  | 'formation'       // 阵法
  | 'talent'          // 天赋觉醒
  | 'bloodline'       // 血脉觉醒
  | 'ending'          // 结局
  | 'special';        // 特殊事件

// ===== 条件系统 =====

export type EventCondition =
  | { type: 'progressAtLeast'; value: number }
  | { type: 'progressBelow'; value: number }
  | { type: 'allOf'; conditions: EventCondition[] }
  | { type: 'anyOf'; conditions: EventCondition[] }
  | { type: 'not'; condition: EventCondition }
  | { type: 'hasFlag'; key: string }
  | { type: 'lacksFlag'; key: string }
  | { type: 'flagIs'; key: string; value: string | number | boolean }
  | { type: 'routeIs'; route: CultivationRoute }
  | { type: 'routeIsNot'; route: CultivationRoute }
  | { type: 'transmigrationIs'; mode: TransmigrationMode }
  | { type: 'worldTypeIs'; worldType: WorldType }
  | { type: 'genderIs'; gender: Gender }
  | { type: 'factionIs'; faction: Faction }
  | { type: 'factionIsNot'; faction: Faction }
  | { type: 'ageAtLeast'; value: number }
  | { type: 'ageBelow'; value: number }
  | { type: 'ageIs'; value: number }
  | { type: 'realmAtLeast'; value: number }
  | { type: 'realmBelow'; value: number }
  | { type: 'realmIs'; value: number }
  | { type: 'spinCountAtLeast'; value: number }
  | { type: 'spiritStonesAtLeast'; value: number }
  | { type: 'spiritStonesBelow'; value: number }
  | { type: 'hasArtifactCount'; value: number }
  | { type: 'hasSpiritBoneCount'; value: number }
  | { type: 'hasTechniqueCount'; value: number }
  | { type: 'hasPillCount'; value: number }
  | { type: 'hasHerbCount'; value: number }
  | { type: 'hasBloodlineCount'; value: number }
  | { type: 'hasTalent'; talentId: TalentId }
  | { type: 'lacksTalent'; talentId: TraitId }
  | { type: 'hasTrait'; traitId: TraitId }
  | { type: 'lacksTrait'; traitId: TraitId }
  | { type: 'hasTitle'; titleId: TitleId }
  | { type: 'lacksTitle'; titleId: TitleId }
  | { type: 'hasBloodline'; bloodlineId: BloodlineId }
  | { type: 'hasDomain'; domainId: DomainId }
  | { type: 'lacksDomain'; domainId: DomainId }
  | { type: 'hasAnyDomain' }
  | { type: 'hasDaoBody'; category: string }
  | { type: 'hasSpiritualRoot'; element: SpiritElement }
  | { type: 'spiritualRootGradeIs'; grade: string }
  | { type: 'spiritualRootGradeAtLeast'; grade: string }
  | { type: 'hasImmortalPosition' }
  | { type: 'lacksImmortalPosition' }
  | { type: 'hasImmortalTrial' }
  | { type: 'lacksImmortalTrial' }
  | { type: 'immortalTrialStatusIs'; value: string }
  | { type: 'immortalTrialStageIs'; value: number }
  | { type: 'immortalTrialTierIs'; value: number }
  | { type: 'storyBranchIs'; branch: StoryBranch }
  | { type: 'hasArtifact'; slot?: string; minGrade?: ArtifactGrade }
  | { type: 'lacksArtifactSlot'; slot: string }
  | { type: 'beastYearsAtLeast'; value: number }
  | { type: 'beastYearsBelow'; value: number }
  | { type: 'isBeastRoute' }
  | { type: 'isHumanRoute' }
  | { type: 'hasPastLife' }
  | { type: 'lacksPastLife' }
  | { type: 'hasGodhood' }
  | { type: 'lacksGodhood' }
  | { type: 'godhoodTierAtLeast'; value: number }
  | { type: 'custom'; handler: string };

// ===== 效果系统 =====

export type EventEffect =
  // === 基础设定 ===
  | { type: 'setName'; name: string }
  | { type: 'setGender'; selection: any }
  | { type: 'setRoute'; route: CultivationRoute }
  | { type: 'setFaction'; selection: any }
  | { type: 'setWorldType'; worldType: WorldType }
  | { type: 'setTransmigration'; mode: TransmigrationMode }
  | { type: 'setPastLife'; pastLife: any }
  | { type: 'setSpiritualRoot'; selection: any }
  | { type: 'setInnateFoundation'; selection: any; value: number }
  | { type: 'setDaoBody'; selection: any; rank?: number }
  | { type: 'setAppearance'; selection: any; rank: number }
  | { type: 'changeAppearanceRank'; amount: number }
  | { type: 'setAge'; value: number }
  | { type: 'advanceHumanTime'; years: number }
  | { type: 'setTimelineEra'; selection: any }
  | { type: 'setStoryTime'; value: any }
  | { type: 'setStoryBranch'; branch: StoryBranch }

  // === 境界与修为 ===
  | { type: 'changeRealm'; amount: number }
  | { type: 'changeRealmUnlessTraits'; amount: number; traitIds: TraitId[] }
  | { type: 'changeRealmWithFloor'; amount: number; floor: number; unlessTraitIds?: TraitId[] }
  | { type: 'setRealm'; value: number }
  | { type: 'changeCultivationProgress'; amount: number }
  | { type: 'setCultivationProgress'; value: number }
  | { type: 'breakthrough'; realm: Realm }

  // === 妖兽路线 ===
  | { type: 'changeBeastYears'; amount: number }
  | { type: 'setBeastYears'; value: number }
  | { type: 'setBeastSpecies'; selection: any }
  | { type: 'beastEvolve'; selection: any }
  | { type: 'beastTransform'; selection: any }

  // === 法宝/灵骨 ===
  | { type: 'addArtifact'; selection: any }
  | { type: 'addArtifactToSlot'; slot: string; selection: any }
  | { type: 'addSpiritBone'; spiritBone: any }
  | { type: 'changeAllArtifactYears'; amount: number }
  | { type: 'changeAllSpiritBoneYears'; amount: number }
  | { type: 'refineArtifact'; slot: string; gradeUp: boolean }

  // === 特质 ===
  | { type: 'addTalent'; selection: any }
  | { type: 'addTrait'; traitId: TraitId }
  | { type: 'addTitle'; titleId: TitleId }
  | { type: 'removeTitle'; titleId: TitleId }
  | { type: 'addBloodline'; bloodlineId: BloodlineId }
  | { type: 'addAttribute'; attributeId: string }
  | { type: 'addDomain'; selection: any }
  | { type: 'changeDomainRank'; amount: number }

  // === 资源 ===
  | { type: 'addSpiritStones'; amount: number }
  | { type: 'addHerb'; herbId: string }
  | { type: 'addPill'; pillId: string }
  | { type: 'addTechnique'; techniqueId: string }

  // === 标记 ===
  | { type: 'setFlag'; key: string; value: boolean | string | number }
  | { type: 'clearFlag'; key: string }

  // === 仙位考核 ===
  | { type: 'startImmortalTrial'; tier: number; total: number; selection: any }
  | { type: 'setImmortalTrialDeity'; deityId: GodhoodId; deityName: string; selection: any }
  | { type: 'advanceImmortalTrialStage'; selection: any }
  | { type: 'claimImmortalTrialReward'; stage: number; selection: any }
  | { type: 'grantImmortalPosition'; godhoodId: GodhoodId; selection?: any }
  | { type: 'startProfoundTrial'; tier: number; total: number; selection: any }
  | { type: 'setProfoundTrialDeity'; deityId: string; deityName: string; selection: any }

  // === 时间/纪年 ===
  | { type: 'advanceTimeline'; years: number }

  // === 死亡/结局 ===
  | { type: 'death'; reason: string }
  | { type: 'ending'; endingId: string; title: string; category: string }

  // === 自定义 ===
  | { type: 'custom'; handler: string; data?: any }

  // === 扩展效果（伪随机与便利） ===
  | { type: 'spendSpiritStones'; amount: number }
  | { type: 'restoreHealth'; clearSevere?: boolean; clearPoison?: boolean }
  | { type: 'clearNegativeFlags' }
  | { type: 'clearBreakthroughFail' }
  | { type: 'clearRecentPill' }
  | { type: 'addKarma'; amount: number }
  | { type: 'addLifespan'; years: number }
  | { type: 'addReputation'; amount: number }
  | { type: 'changeAllArtifactGrades'; delta: number }
  | { type: 'setFlagIfLacks'; key: string; value: boolean | string | number };

// ===== 事件处理器接口 =====

export type ConditionEvaluator = (state: CharacterState, condition: EventCondition) => boolean;
export type EffectHandler = (state: CharacterState, effect: EventEffect) => void;
export type CustomHandler = (state: CharacterState, data?: any) => { state: CharacterState; result?: string };

// ===== 轮盘相关 =====

export interface SpinContext {
  state: CharacterState;
  /** 该次转动可用的所有事件 */
  availableEvents: GameEvent[];
  /** 该次转动是否强制选择某个事件 */
  forcedEventId?: string;
  /** 该次转动是否禁用某些事件 */
  excludedEventIds?: string[];
}

export interface SpinResult {
  event: GameEvent;
  result: EventResult;
  newState: CharacterState;
  /** 应用的效果列表（人类可读） */
  appliedEffects: string[];
  /** 是否触发结局 */
  triggeredEnding: string | null;
  /** 是否死亡 */
  causedDeath: boolean;
  /** 死亡原因 */
  deathReason: string | null;
}

// ===== 选择上下文（用于带选择的result） =====

export interface SelectionContext {
  /** 选择ID */
  selectionId: string;
  /** 选择项列表 */
  options: SelectionOption[];
  /** 选择后回调的处理器ID */
  handler: string;
}

export interface SelectionOption {
  id: string;
  label: string;
  description?: string;
  /** 该选项的权重（如果需要随机） */
  weight?: number;
  /** 该选项的额外效果 */
  effects?: EventEffect[];
}

export type WheelResult = WheelOption;
