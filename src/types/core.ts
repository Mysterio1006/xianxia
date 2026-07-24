// src/types/core.ts
// 核心类型定义 - 修仙界·天道轮盘

// ===== 基础枚举 =====

/** 穿越方式 */
export type TransmigrationMode =
  | 'native'      // 原住民 (无穿越)
  | 'soul'        // 魂穿 - 灵魂附身
  | 'body'        // 肉体穿越
  | 'rebirth';    // 重生 - 时光倒流

/** 世界类型 */
export type WorldType =
  | 'low-martial'   // 低武
  | 'high-martial'  // 高武
  | 'xuanhuan'      // 玄幻
  | 'cultivation';  // 修仙

/** 性别 */
export type Gender = 'male' | 'female' | 'unknown';

/** 修道路线 */
export type CultivationRoute = 'human' | 'beast';

/** 阵营 */
export type Faction =
  | 'righteous'  // 正道
  | 'demonic'    // 魔道
  | 'neutral'    // 中立
  | 'wild'       // 散修
  | 'beast';     // 妖族

/** 灵根等级（参考凡人修仙传） */
export type SpiritualRootGrade =
  | 'heaven'    // 天灵根 - 单一属性，最佳
  | 'true'      // 真灵根 - 2-3种属性
  | 'false'     // 假灵根 - 4-5种属性
  | 'mixed'     // 杂灵根 - 五行俱全，最差
  | 'mutant'    // 变异灵根 - 异灵根组合
  | 'special'   // 特殊灵根 - 混沌/鸿蒙等
  | 'none';     // 无灵根

/** 五行元素 */
export type WuXingElement = 'metal' | 'wood' | 'water' | 'fire' | 'earth';

/** 异元素 */
export type VariantElement = 'thunder' | 'wind' | 'ice' | 'dark' | 'light';

/** 灵根元素 */
export type SpiritElement = WuXingElement | VariantElement;

/** 境界 */
export type Realm =
  | 'mortal'        // 凡人
  | 'qi-condensation' // 练气
  | 'foundation'    // 筑基
  | 'core-formation' // 金丹
  | 'nascent-soul'  // 元婴
  | 'deity-transform' // 化神
  | 'integration'   // 合体
  | 'mahayana'      // 大乘
  | 'tribulation'   // 渡劫
  | 'true-immortal' // 真仙
  | 'golden-immortal' // 金仙
  | 'daluo';        // 大罗金仙

/** 道体/特殊体质类别 */
export type DaoBodyCategory =
  | 'sword'       // 剑体
  | 'flame'       // 火体
  | 'ice'         // 冰体
  | 'thunder'     // 雷体
  | 'wood'        // 木体
  | 'water'       // 水体
  | 'poison'      // 毒体
  | 'chaos'       // 混沌
  | 'void'        // 虚空
  | 'beast'       // 兽体
  | 'spirit'      // 灵体
  | 'mortal';     // 凡体

/** 法宝品阶 */
export type ArtifactGrade =
  | 'mortal'    // 凡器
  | 'spirit'    // 灵器
  | 'treasure'  // 宝器
  | 'immortal'  // 仙器
  | 'divine'    // 神器
  | 'chaos';    // 混沌灵宝

/** 法宝部位（参考原版魂骨） */
export type ArtifactSlot =
  | 'weapon'    // 本命法宝
  | 'armor'     // 防御法器
  | 'accessory' // 饰品
  | 'talisman'  // 符箓
  | 'mount'     // 坐骑
  | 'soul';     // 元神寄托之物

/** 妖兽年限档次 */
export type BeastYearsTier = 'ten' | 'hundred' | 'thousand' | 'ten-thousand' | 'hundred-thousand' | 'million';

/** 仙位等级 */
export type ImmortalPositionTier = 'earth' | 'heaven' | 'golden' | 'daluo' | 'ancestor';

/** 结局类别 */
export type EndingCategory =
  | 'ascension'   // 飞升成仙
  | 'immortal'    // 仙位成就
  | 'death'       // 死亡
  | 'transcend'   // 超脱
  | 'seclusion'   // 隐居
  | 'corruption'  // 堕落
  | 'reincarnation' // 转世
  | 'legendary';  // 传说

/** 剧情分支（参考原版的史莱克/武魂殿分支） */
export type StoryBranch = 1 | 2 | 3 | null; // 1=正道大宗门, 2=魔道大宗门, 3=散修

// ===== ID 类型 =====
export type TraitId = string;
export type TalentId = string;
export type TitleId = string;
export type BloodlineId = string;
export type DomainId = string;
export type DaoBodyId = string;
export type GodhoodId = string;
export type FlagKey = string;
