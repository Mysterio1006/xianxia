// src/types/state.ts
// 游戏状态类型定义

import type {
  TransmigrationMode,
  WorldType,
  Gender,
  CultivationRoute,
  Faction,
  SpiritualRootGrade,
  SpiritElement,
  Realm,
  DaoBodyCategory,
  StoryBranch,
  TraitId,
  TalentId,
  TitleId,
  BloodlineId,
  DomainId,
  DaoBodyId,
  GodhoodId,
  FlagKey,
  ArtifactGrade,
  ArtifactSlot,
} from './core';
import type { GameEvent, EventResult } from './event';

/** 灵根 */
export interface SpiritualRoot {
  grade: SpiritualRootGrade;
  elements: SpiritElement[];
  /** 灵根纯度 0-100 */
  purity: number;
  /** 是否变异 */
  mutated: boolean;
}

/** 先天道基（参考原版的先天魂力） */
export interface InnateDaoFoundation {
  /** 0-20 级（参考原版的先天魂力等级） */
  level: number;
  /** 是否满级（先天道体） */
  perfect: boolean;
  /** 是否无道基 */
  none: boolean;
}

/** 法宝（参考原版的魂环） */
export interface Artifact {
  id: string;
  name: string;
  grade: ArtifactGrade;
  /** 法器年限（参考原版的魂环年限） */
  years: number;
  /** 元素亲和 */
  element?: SpiritElement;
  /** 法宝技能 */
  skills: string[];
  /** 来源描述 */
  origin?: string;
}

/** 灵骨/经脉（参考原版的魂骨） */
export interface SpiritBone {
  id: string;
  name: string;
  slot: ArtifactSlot;
  years: number;
  /** 灵骨技能 */
  skill: string;
  /** 元素亲和 */
  element?: SpiritElement;
}

/** 道体 */
export interface DaoBody {
  id: DaoBodyId;
  name: string;
  category: DaoBodyCategory;
  /** 道体品阶 1-10 */
  rank: number;
  tags: string[];
}

/** 妖兽形态（参考原版的魂兽路线） */
export interface BeastForm {
  species: string;
  speciesName: string;
  /** 妖兽血脉 */
  bloodline: string;
  /** 当前年限 */
  years: number;
  /** 元素亲和 */
  elements: SpiritElement[];
  /** 妖兽阶段 */
  evolutionStage: number;
  /** 已掌握法则 */
  laws: string[];
  /** 法则原型 */
  lawPrototypes: string[];
}

/** 仙位考核（参考原版的神考） */
export interface ImmortalTrial {
  tier: 1 | 2 | 3 | 4; // 三级、二级、一级、神王
  trialId?: string;
  deityId: string | null;
  deityName: string | null;
  currentStage: number;
  totalStages: number;
  completedStages: number[];
  claimedRewardStages: number[];
  status: 'active' | 'completed' | 'failed';
}

/** 仙位（参考原版的神位） */
export interface ImmortalPosition {
  id: GodhoodId;
  name: string;
  tier: 1 | 2 | 3 | 4;
  category: string;
}

/** 道域/领域 */
export interface DaoDomain {
  id: DomainId;
  name: string;
  /** 域内效果 */
  effect: string;
  rank: number;
}

/** 外貌/容貌 */
export interface Appearance {
  /** 容貌描述 */
  description: string;
  /** 容貌品阶 0-7 */
  rank: number;
}

/** 前世记忆（穿越者特有） */
export interface PastLifeMemory {
  mode: TransmigrationMode;
  /** 前世世界（穿越者可能来自现代世界 'modern'） */
  originWorld: WorldType | 'modern';
  /** 前世身份描述 */
  identity: string;
  /** 前世记忆碎片 */
  memories: string[];
  /** 穿越获得的特殊能力 */
  abilities: string[];
}

/** 妖兽路线的物种回归步骤 */
export interface BeastReturnPlan {
  step: 'beastPlan' | 'beastTransform' | 'beastFinishEvolution' | null;
  triggered: boolean;
}

/** 完整的角色状态 */
export interface CharacterState {
  // ===== 基础信息 =====
  name: string | null;
  gender: Gender;
  route: CultivationRoute | null;
  faction: Faction | null;
  /** 当前境界索引（对应 realms 数组的下标） */
  realmIndex: number;
  /** 修为进度 0-100 (当前境界内的进度) */
  cultivationProgress: number;
  /** 年龄 */
  age: number;
  /** 经过的修仙纪年 */
  timelineAge: number;
  /** 已逝去年数 */
  elapsedYears: number;
  /** 当前时间线（参考原版的时间线） */
  timelineEra: string | null;
  /** 剧情时间快照（setStoryTime 效果使用） */
  storyTime?: any;
  /** 剧情分支 */
  storyBranch: StoryBranch;
  /** 分支开始时的纪年 */
  branchStartTimelineAge: number | null;

  // ===== 穿越与世界设定 =====
  transmigration: TransmigrationMode;
  worldType: WorldType;
  pastLife: PastLifeMemory | null;

  // ===== 灵根与道基 =====
  spiritualRoot: SpiritualRoot | null;
  innateFoundation: InnateDaoFoundation;
  daoBody: DaoBody | null;

  // ===== 修炼资源 =====
  /** 灵石 */
  spiritStones: number;
  /** 灵药 */
  herbs: string[];
  /** 丹药 */
  pills: string[];
  /** 功法 */
  techniques: string[];
  /** 法宝列表 */
  artifacts: Artifact[];
  /** 灵骨列表 */
  spiritBones: SpiritBone[];

  // ===== 特质 =====
  talents: TalentId[];
  traits: TraitId[];
  titles: TitleId[];
  bloodlines: BloodlineId[];
  domains: DomainId[];
  attributes: string[];

  // ===== 外貌 =====
  appearance: Appearance | null;

  // ===== 妖兽路线 =====
  beast: BeastForm | null;
  beastOrigin: string | null;
  beastReturnPlan: BeastReturnPlan;

  // ===== 仙位 =====
  immortalTrial: ImmortalTrial | null;
  immortalPosition: ImmortalPosition | null;
  /** 玄黄大道考核（参考原版的海神考核） */
  profoundTrial: ImmortalTrial | null;

  // ===== 标记与状态 =====
  flags: Record<FlagKey, boolean | string | number>;
  /** 已触发过的结局ID */
  endings: string[];
  /** 已死亡标志 */
  dead: boolean;
  /** 死亡原因 */
  deathReason: string | null;
  /** 业力值（正为善业，负为恶业） */
  karma?: number;
  /** 额外寿命（年） */
  bonusLifespan?: number;
  /** 声望值 */
  reputation?: number;

  // ===== 命运转盘状态 =====
  /** 当前轮盘可选项 */
  currentWheelOptions: WheelOption[] | null;
  /** 当前事件 */
  currentEvent: GameEvent | null;
  /** 当前事件结果 */
  currentResult: EventResult | null;
  /** 历史记录 */
  history: HistoryEntry[];
  /** 已使用事件ID（防止重复） */
  consumedEvents: string[];
  /** 转盘次数 */
  spinCount: number;
}

/** 轮盘选项 */
export interface WheelOption {
  id: string;
  text: string;
  /** 简短标签（转盘上显示） */
  wheelLabel: string;
  /** 权重 */
  weight: number;
  /** 是否启用 */
  enabled: boolean;
  /** 该结果的风险等级 */
  riskLevel?: 'safe' | 'normal' | 'risky' | 'deadly';
}

/** 历史记录条目 */
export interface HistoryEntry {
  spinId: number;
  age: number;
  realmIndex: number;
  eventText: string;
  resultText: string;
  resultId: string;
  timestamp: number;
  effects: string[];
}

/** 存档元数据 */
export interface SaveMetadata {
  version: string;
  createdAt: number;
  updatedAt: number;
  characterName: string | null;
  realmIndex: number;
  age: number;
  spinCount: number;
  ending: string | null;
}
