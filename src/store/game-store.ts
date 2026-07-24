// src/store/game-store.ts
// 游戏状态管理 - 使用 Zustand

import { createStore } from 'zustand/vanilla';
import type { CharacterState, HistoryEntry } from '../types/state';
import type { GameEvent, EventResult, SpinResult } from '../types/event';
import { applyEffects, applyEffect } from '../engine/effects';
import { getAvailableEvents, getAvailableResults } from '../engine/conditions';
import { pickResult } from '../engine/random';
import { saveSave, loadSave, clearSave } from '../engine/persistence';
import { ALL_EVENTS } from '../events/index';

/** 初始状态 */
export function createInitialState(): CharacterState {
  return {
    name: null,
    gender: 'unknown',
    route: null,
    faction: null,
    realmIndex: 0,
    cultivationProgress: 0,
    age: 0,
    timelineAge: 0,
    elapsedYears: 0,
    timelineEra: null,
    storyBranch: null,
    branchStartTimelineAge: null,
    transmigration: 'native',
    worldType: 'cultivation',
    pastLife: null,
    spiritualRoot: null,
    innateFoundation: { level: 0, perfect: false, none: true },
    daoBody: null,
    spiritStones: 0,
    herbs: [],
    pills: [],
    techniques: [],
    artifacts: [],
    spiritBones: [],
    talents: [],
    traits: [],
    titles: [],
    bloodlines: [],
    domains: [],
    attributes: [],
    appearance: null,
    beast: null,
    beastOrigin: null,
    beastReturnPlan: { step: null, triggered: false },
    immortalTrial: null,
    immortalPosition: null,
    profoundTrial: null,
    flags: {},
    endings: [],
    dead: false,
    deathReason: null,
    currentWheelOptions: null,
    currentEvent: null,
    currentResult: null,
    history: [],
    consumedEvents: [],
    spinCount: 0,
  };
}

export interface GameUIState {
  phase: 'start' | 'setup' | 'playing' | 'ending';
  selectedTransmigration?: string;
  selectedWorldType?: string;
  spinning: boolean;
  wheelRotation: number;
  wheelOptions: any[] | null;
  spinResult: SpinResult | null;
  pendingEvent: GameEvent | null;
  toast: string | null;
  showHistory: boolean;
  showCharacter: boolean;
  showSettings: boolean;
}

export interface GameStore {
  state: CharacterState;
  ui: GameUIState;
  setState: (updater: (s: CharacterState) => CharacterState) => void;
  resetState: () => void;
  loadFromSave: () => boolean;
  save: () => void;
  clearAll: () => void;
  setPhase: (phase: GameUIState['phase']) => void;
  setUI: (updater: (u: GameUIState) => Partial<GameUIState>) => void;
  setToast: (msg: string | null) => void;
  setupCharacter: (config: {
    transmigration: string;
    worldType: string;
    gender: string;
    name?: string;
  }) => void;
  spin: () => SpinResult | null;
  applySpinResult: (result: SpinResult) => void;
  reroll: () => SpinResult | null;
  getAvailableEventsForCurrentState: () => GameEvent[];
}

export const gameStore = createStore<GameStore>((set, get) => ({
  state: createInitialState(),
  ui: {
    phase: 'start',
    spinning: false,
    wheelRotation: 0,
    wheelOptions: null,
    spinResult: null,
    pendingEvent: null,
    toast: null,
    showHistory: false,
    showCharacter: false,
    showSettings: false,
  },

  setState: (updater) => {
    set((s) => ({ state: updater(s.state) }));
    get().save();
  },

  resetState: () => {
    set({ state: createInitialState() });
    clearSave();
  },

  loadFromSave: () => {
    const saved = loadSave();
    if (saved && saved.state) {
      set((s) => ({
        state: { ...createInitialState(), ...saved.state },
        ui: { ...s.ui, phase: saved.state.dead || saved.state.endings?.length > 0 ? 'ending' : 'playing' },
      }));
      return true;
    }
    return false;
  },

  save: () => {
    saveSave({ state: get().state, savedAt: Date.now() });
  },

  clearAll: () => {
    clearSave();
    set({ state: createInitialState(), ui: { ...get().ui, phase: 'start' } });
  },

  setPhase: (phase) => {
    set((s) => ({ ui: { ...s.ui, phase } }));
  },

  setUI: (updater) => {
    set((s) => ({ ui: { ...s.ui, ...updater(s.ui) } as GameUIState }));
  },

  setToast: (msg) => {
    set((s) => ({ ui: { ...s.ui, toast: msg } }));
  },

  setupCharacter: (config) => {
    const s = get().state;
    const newState: CharacterState = {
      ...s,
      transmigration: config.transmigration as any,
      worldType: config.worldType as any,
      gender: config.gender as any,
      name: config.name ?? null,
      route: 'human',
      realmIndex: 1,
      age: 6,
      timelineAge: 0,
      innateFoundation: { level: 9, perfect: false, none: false },
      flags: {
        ...s.flags,
        characterSetupComplete: true,
        routeSelected: true,
        transmigrationSelected: true,
        worldSelected: true,
        genderSelected: true,
        innateFoundationSet: true,
        childhoodBegan: true,
        cultivationStarted: true,
      },
    };
    if (config.transmigration === 'soul') {
      newState.pastLife = {
        mode: 'soul',
        originWorld: 'modern',
        identity: '现代人灵魂',
        memories: ['前世为现代人，知晓一些修仙小说套路'],
        abilities: ['神识较强', '心智成熟'],
      };
    } else if (config.transmigration === 'body') {
      newState.pastLife = {
        mode: 'body',
        originWorld: 'modern',
        identity: '穿越者',
        memories: ['前世为现代人，肉身穿越而来'],
        abilities: ['肉身强度高', '心智成熟'],
      };
    } else if (config.transmigration === 'rebirth') {
      newState.pastLife = {
        mode: 'rebirth',
        originWorld: 'cultivation',
        identity: '重生者',
        memories: ['前世修炼至金丹期，被同门背叛陨落'],
        abilities: ['预知未来', '修炼感悟深'],
      };
    }
    set({ state: newState, ui: { ...get().ui, phase: 'playing' } });
    get().save();
  },

  getAvailableEventsForCurrentState: () => {
    return getAvailableEvents(get().state, ALL_EVENTS);
  },

  spin: () => {
    const state = get().state;
    if (state.dead) return null;
    const available = getAvailableEvents(state, ALL_EVENTS);
    if (available.length === 0) return null;

    // 核心拦截与分级调度：彻底消灭事件跳过和满级无法突破的Bug
    let pool: any[] = [];
    
    // 1. 初始化最高优先级（建角觉醒等）
    const initEvents = available.filter((e) => e.id.startsWith('init-'));
    
    // 2. 强制突破截断（防止被日常事件海洋稀释）
    const mustBreakthrough = available.filter((e) => e.id === 'rt-universal-breakthrough' && state.cultivationProgress >= 100);
    
    // 3. 里程碑保驾护航（例如固定年龄寿尽、大事件，一旦符合条件，赋予极高概率捕获）
    const milestoneEvents = available.filter((e) => e.id.startsWith('am-') || e.id.startsWith('ed-death-old-age'));

    if (initEvents.length > 0) {
      pool = initEvents;
    } else if (mustBreakthrough.length > 0) {
      pool = mustBreakthrough; // 满级无条件插队强制突破
    } else if (milestoneEvents.length > 0) {
      pool = milestoneEvents;  // 优先处理关键人生节点
    } else {
      // 95% 概率排除大结局事件（使其不那么容易因为随机权重撞车提前大结局）
      const nonEndingEvents = available.filter((e) => e.category !== 'ending');
      if (nonEndingEvents.length > 0 && Math.random() < 0.95) {
        pool = nonEndingEvents;
      } else {
        pool = available;
      }
    }

    if (pool.length === 0) pool = available;

    // 加权选择事件
    const totalWeight = pool.reduce((sum, e) => sum + (e.weight ?? 100), 0);
    let roll = Math.random() * totalWeight;
    let selectedEvent = pool[0];
    for (const ev of pool) {
      roll -= (ev.weight ?? 100);
      if (roll <= 0) {
        selectedEvent = ev;
        break;
      }
    }

    // 选择结果（我们在 canEventTrigger 已经保证其必定存在至少一个合法 Result，因此不会为空报错）
    const result = pickResult(state, selectedEvent);
    if (!result) return null;

    // 应用效果
    const { state: newState, descriptions } = applyEffects(state, result.effects);

    // 检查死亡/结局
    const causedDeath = newState.dead;
    const triggeredEnding = newState.endings?.find((e) => !state.endings?.includes(e)) ?? null;

    // 添加历史记录
    const historyEntry: HistoryEntry = {
      spinId: state.spinCount + 1,
      age: state.age,
      realmIndex: state.realmIndex,
      eventText: selectedEvent.title ?? selectedEvent.description ?? '',
      resultText: result.text,
      resultId: result.id,
      timestamp: Date.now(),
      effects: descriptions,
    };

    newState.history = [...(state.history ?? []), historyEntry];
    newState.spinCount = state.spinCount + 1;
    newState.currentEvent = selectedEvent;
    newState.currentResult = result;

    if (selectedEvent.oneShot) {
      newState.consumedEvents = [...(state.consumedEvents ?? []), selectedEvent.id];
    }

    const spinResult: SpinResult = {
      event: selectedEvent,
      result,
      newState,
      appliedEffects: descriptions,
      triggeredEnding,
      causedDeath,
      deathReason: newState.deathReason,
    };

    set({ state: newState });

    if (triggeredEnding || causedDeath) {
      set((s) => ({ ui: { ...s.ui, phase: 'ending' } }));
    }

    get().save();
    return spinResult;
  },

  applySpinResult: (result) => {
    set({ state: result.newState, ui: { ...get().ui, spinResult: result } });
    get().save();
  },

  reroll: () => {
    return get().spin();
  },
}));