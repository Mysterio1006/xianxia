// src/engine/random.ts
// 加权随机选择

import type { EventResult, GameEvent } from '../types/event';
import type { CharacterState } from '../types/state';
import { canResultTrigger, canEventTrigger, getAvailableResults } from './conditions';

/** 加权随机选择一个项目 */
export function weightedPick<T extends { weight: number }>(items: T[]): T | null {
  if (items.length === 0) return null;
  const totalWeight = items.reduce((sum, item) => sum + Math.max(0, item.weight), 0);
  if (totalWeight <= 0) return items[Math.floor(Math.random() * items.length)];
  let roll = Math.random() * totalWeight;
  for (const item of items) {
    roll -= Math.max(0, item.weight);
    if (roll <= 0) return item;
  }
  return items[items.length - 1];
}

/** 从事件中选取一个可用结果 */
export function pickResult(state: CharacterState, event: GameEvent): EventResult | null {
  const availableResults = getAvailableResults(state, event);
  if (availableResults.length === 0) return null;
  // 启用且有权重
  const candidates = availableResults.filter((r: any) => r.enabled !== false && (r.weight ?? 0) > 0);
  if (candidates.length === 0) return availableResults[0];
  return weightedPick(candidates as any) as EventResult | null;
}

/** 重新随机（如果该结果不可用） */
export function pickResultWithReroll(state: CharacterState, event: GameEvent, maxAttempts = 10): EventResult | null {
  for (let i = 0; i < maxAttempts; i++) {
    const result = pickResult(state, event);
    if (result && canResultTrigger(state, result)) {
      return result;
    }
  }
  return null;
}

/** 简单随机整数 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** 简单随机浮点数 */
export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/** 概率检查 */
export function chance(probability: number): boolean {
  return Math.random() < probability;
}

/** 从数组中随机选取一个 */
export function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** 从数组中随机选取N个（不重复） */
export function randomPicks<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const result: T[] = [];
  for (let i = 0; i < n && copy.length > 0; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(idx, 1)[0]);
  }
  return result;
}
