// src/events/index.ts
// 事件池汇总

import type { GameEvent } from '../types/event';
import { BIRTH_EVENTS } from './birth';
import { QI_CONDENSATION_EVENTS } from './qi-condensation';
import { FOUNDATION_EVENTS } from './foundation';
import {
  CORE_FORMATION_EVENTS,
  NASCENT_SOUL_EVENTS,
  DEITY_TRANSFORM_EVENTS,
  INTEGRATION_EVENTS,
  MAHAYANA_EVENTS,
  TRIBULATION_EVENTS,
  TRUE_IMMORTAL_EVENTS,
} from './mid-high-realms';
import { BEAST_ROUTE_EVENTS } from './beast-route';
import { SPECIAL_EVENTS } from './special';
import { ENDING_EVENTS } from './endings';
import { DEMONIC_EVENTS } from './demonic';
import { RIGHTEOUS_EVENTS } from './righteous';
import { ADVENTURE_EVENTS } from './adventure';
import { ADDITIONAL_EVENTS } from './additional';
import { ROUTINE_EVENTS } from './routine';
import { INITIAL_AWAKENING_EVENTS } from './initial-awakening';
import { MORE_EVENTS } from './more-events';

// === 新增事件模块（扩展包） ===
import { MORTAL_EVENTS } from './mortals';
import { MARKETPLACE_EVENTS } from './marketplace';
import { ALCHEMY_EVENTS } from './alchemy-events';
import { FORMATION_EVENTS } from './formation-events';
import { ROMANCE_EVENTS } from './romance-events';
import { DISCIPLE_EVENTS } from './disciple-events';
import { KARMA_EVENTS } from './karma-events';
import { SECRET_REALM_EVENTS } from './secret-realm';
import { SECT_LIFE_EVENTS } from './sect-life';
import { BEAST_EVENTS } from './beast-events';
import { AGE_MILESTONE_EVENTS } from './age-milestone';
import { PSEUDO_RANDOM_EVENTS } from './pseudo-random';
import { WORLD_EVENTS } from './world-events';
import { ENDING_PATHS_EVENTS } from './ending-paths';
import { DEATH_EVENTS } from './death-events';

export const ALL_EVENTS: GameEvent[] = [
  // === 原有事件 ===
  ...BIRTH_EVENTS,
  ...INITIAL_AWAKENING_EVENTS,
  ...ROUTINE_EVENTS,
  ...QI_CONDENSATION_EVENTS,
  ...FOUNDATION_EVENTS,
  ...CORE_FORMATION_EVENTS,
  ...NASCENT_SOUL_EVENTS,
  ...DEITY_TRANSFORM_EVENTS,
  ...INTEGRATION_EVENTS,
  ...MAHAYANA_EVENTS,
  ...TRIBULATION_EVENTS,
  ...TRUE_IMMORTAL_EVENTS,
  ...BEAST_ROUTE_EVENTS,
  ...SPECIAL_EVENTS,
  ...ENDING_EVENTS,
  ...DEMONIC_EVENTS,
  ...RIGHTEOUS_EVENTS,
  ...ADVENTURE_EVENTS,
  ...ADDITIONAL_EVENTS,
  ...MORE_EVENTS,

  // === 新增事件（500 个扩展包） ===
  ...MORTAL_EVENTS,           // 50 个凡间事件
  ...MARKETPLACE_EVENTS,      // 40 个集市/拍卖事件（含灵石伪随机）
  ...ALCHEMY_EVENTS,          // 35 个炼丹/炼器事件
  ...FORMATION_EVENTS,        // 30 个阵法事件
  ...ROMANCE_EVENTS,          // 40 个情缘事件
  ...DISCIPLE_EVENTS,         // 30 个师徒事件
  ...KARMA_EVENTS,            // 40 个因果劫难事件
  ...SECRET_REALM_EVENTS,     // 40 个秘境/奇遇事件
  ...SECT_LIFE_EVENTS,        // 40 个宗门日常事件
  ...BEAST_EVENTS,            // 30 个妖兽路线补充事件
  ...AGE_MILESTONE_EVENTS,    // 30 个年龄/境界限定事件
  ...PSEUDO_RANDOM_EVENTS,    // 45 个伪随机判定事件
  ...WORLD_EVENTS,            // 30 个世界大事件
  ...ENDING_PATHS_EVENTS,     // 20 个新结局路径事件
  ...DEATH_EVENTS,            // 死亡事件池（世界隔离 + 兜底逃生）
];

export function getEventsByCategory(category: string): GameEvent[] {
  return ALL_EVENTS.filter((e) => e.category === category);
}

export function getEventsByRealm(realmIndex: number): GameEvent[] {
  return ALL_EVENTS.filter((e) => {
    if (!e.realmRange) return true;
    const [min, max] = e.realmRange;
    return realmIndex >= min && realmIndex <= max;
  });
}

export function getEventById(id: string): GameEvent | undefined {
  return ALL_EVENTS.find((e) => e.id === id);
}

export function getEventCount(): number {
  return ALL_EVENTS.length;
}
