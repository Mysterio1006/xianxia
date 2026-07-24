// src/types/data.ts
// 数据定义类型

import type {
  TransmigrationMode,
  WorldType,
  SpiritualRootGrade,
  SpiritElement,
  Realm,
  DaoBodyCategory,
  GodhoodId,
  BeastYearsTier,
  ImmortalPositionTier,
  EndingCategory,
  ArtifactGrade,
} from './core';

/** 世界类型定义 */
export interface WorldTypeDef {
  id: WorldType;
  name: string;
  description: string;
  /** 修炼上限境界索引 */
  maxRealmIndex: number;
  /** 灵气浓度 0-1 */
  spiritDensity: number;
  /** 该世界中各事件的权重修正 */
  eventWeightModifier?: Record<string, number>;
  /** 该世界的特色描述 */
  features: string[];
}

/** 穿越方式定义 */
export interface TransmigrationDef {
  id: TransmigrationMode;
  name: string;
  description: string;
  /** 该方式的优势 */
  advantages: string[];
  /** 该方式的劣势 */
  disadvantages: string[];
  /** 初始加成效果 */
  initialEffects?: string[];
}

/** 灵根定义 */
export interface SpiritualRootDef {
  grade: SpiritualRootGrade;
  name: string;
  description: string;
  /** 该灵根对应的元素组合 */
  elements: SpiritElement[];
  /** 修炼速度修正 */
  cultivationSpeedModifier: number;
  /** 突破成功率修正 */
  breakthroughModifier: number;
  /** 该灵根的初始境界索引 */
  startingRealmIndex?: number;
}

/** 境界定义 */
export interface RealmDef {
  id: Realm;
  index: number;
  name: string;
  /** 别名（如练气期也称炼气期） */
  alias?: string;
  description: string;
  /** 该境界的寿命上限 */
  maxLifespan: number;
  /** 该境界需要的修为进度（百分比） */
  requiredProgress: number;
  /** 突破到该境界的成功率修正 */
  breakthroughDifficulty: number;
  /** 该境界可掌握的能力 */
  abilities: string[];
  /** 该境界的特征 */
  features: string[];
}

/** 道体定义 */
export interface DaoBodyDef {
  id: string;
  name: string;
  category: DaoBodyCategory;
  description: string;
  /** 道体品阶 1-10 */
  rank: number;
  /** 加成效果 */
  bonuses: string[];
  /** 该道体需要的灵根元素 */
  requiredElements?: SpiritElement[];
  /** 该道体的标签 */
  tags: string[];
}

/** 天赋定义 */
export interface TalentDef {
  id: string;
  name: string;
  description: string;
  /** 天赋品阶 */
  tier: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  /** 加成效果 */
  bonuses: string[];
  /** 该天赋是否可叠加 */
  stackable: boolean;
  /** 该天赋的标签 */
  tags: string[];
}

/** 血脉定义 */
export interface BloodlineDef {
  id: string;
  name: string;
  description: string;
  /** 血脉品阶 */
  tier: 'mortal' | 'spirit' | 'earth' | 'heaven' | 'divine' | 'chaos';
  /** 加成效果 */
  bonuses: string[];
  /** 该血脉的觉醒条件 */
  awakeningCondition?: string;
}

/** 称号定义 */
export interface TitleDef {
  id: string;
  name: string;
  description: string;
  /** 称号获取条件描述 */
  acquisition: string;
  /** 该称号的标签 */
  tags: string[];
}

/** 道域定义 */
export interface DomainDef {
  id: string;
  name: string;
  description: string;
  /** 道域效果 */
  effect: string;
  /** 该道域的最大品阶 */
  maxRank: number;
  /** 该道域对应的元素 */
  element?: SpiritElement;
}

/** 仙位定义 */
export interface ImmortalPositionDef {
  id: GodhoodId;
  name: string;
  description: string;
  /** 仙位等级 */
  tier: ImmortalPositionTier;
  /** 该仙位的核心能力 */
  corePower: string;
  /** 该仙位的获取条件 */
  acquisitionCondition: string;
  /** 该仙位的同位 */
  compatible?: string[];
}

/** 妖兽种类定义 */
export interface BeastSpeciesDef {
  id: string;
  name: string;
  description: string;
  /** 妖兽血脉 */
  bloodline: string;
  /** 元素亲和 */
  elements: SpiritElement[];
  /** 是否为龙族 */
  isDragon?: boolean;
  /** 是否为纯血龙族 */
  isPureDragon?: boolean;
  /** 进化路径 */
  evolutionPath?: string[];
  /** 该妖兽的初始年限 */
  startingYears: number;
}

/** 法宝定义 */
export interface ArtifactDef {
  id: string;
  name: string;
  grade: ArtifactGrade;
  description: string;
  /** 法宝技能 */
  skills: string[];
  /** 元素亲和 */
  element?: SpiritElement;
  /** 法宝部位 */
  slot?: string;
  /** 来源 */
  origin?: string;
}

/** 宗门定义 */
export interface SectDef {
  id: string;
  name: string;
  description: string;
  /** 阵营 */
  faction: 'righteous' | 'demonic' | 'neutral';
  /** 该宗门的特色 */
  specialties: string[];
  /** 该宗门的入场要求 */
  entryRequirement: string;
  /** 该宗门的强大弟子 */
  famousMembers?: string[];
}

/** 结局定义 */
export interface EndingDef {
  id: string;
  title: string;
  description: string;
  category: EndingCategory;
  /** 该结局的达成条件描述 */
  achievement: string;
  /** 该结局的稀有度 */
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
}

/** 妖兽年限档次定义 */
export interface BeastYearsTierDef {
  id: BeastYearsTier;
  name: string;
  /** 该档次的最小年限 */
  minYears: number;
  /** 该档次的最大年限 */
  maxYears: number;
  /** 该档次的妖兽强度描述 */
  strengthDescription: string;
}

/** 功法定义 */
export interface TechniqueDef {
  id: string;
  name: string;
  description: string;
  /** 功法品阶 */
  tier: 'mortal' | 'spirit' | 'earth' | 'heaven' | 'immortal' | 'chaos';
  /** 该功法的元素亲和 */
  element?: SpiritElement;
  /** 该功法的修炼要求 */
  requirement?: string;
  /** 加成效果 */
  bonuses: string[];
}

/** 灵药定义 */
export interface HerbDef {
  id: string;
  name: string;
  description: string;
  /** 灵药年限 */
  years: number;
  /** 主要功效 */
  effect: string;
  /** 该灵药的稀有度 */
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

/** 丹药定义 */
export interface PillDef {
  id: string;
  name: string;
  description: string;
  /** 丹药品阶 */
  tier: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  /** 主要功效 */
  effect: string;
  /** 副作用 */
  sideEffect?: string;
}
