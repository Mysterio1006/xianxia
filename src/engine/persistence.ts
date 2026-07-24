// src/engine/persistence.ts
// 持久化层 - 优先使用 AppNative kv，降级到 localStorage

const SAVE_KEY = 'xianxia_save_v1';
const SETTINGS_KEY = 'xianxia_settings_v1';

/** 是否在 AppNative 引擎中 */
export function isAppNative(): boolean {
  return typeof window !== 'undefined' && !!window.AppNative;
}

/** 读取存档 */
export function loadSave(): any | null {
  try {
    if (isAppNative() && window.AppNative?.kv) {
      const raw = window.AppNative.kv.get(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    }
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('读取存档失败', e);
  }
  return null;
}

/** 保存存档 */
export function saveSave(state: any): boolean {
  try {
    const json = JSON.stringify(state);
    if (isAppNative() && window.AppNative?.kv) {
      window.AppNative.kv.set(SAVE_KEY, json);
      return true;
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SAVE_KEY, json);
      return true;
    }
  } catch (e) {
    console.error('保存存档失败', e);
  }
  return false;
}

/** 清除存档 */
export function clearSave(): void {
  try {
    if (isAppNative() && window.AppNative?.kv) {
      window.AppNative.kv.set(SAVE_KEY, '');
      return;
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(SAVE_KEY);
    }
  } catch (e) {
    console.error('清除存档失败', e);
  }
}

/** 读取设置 */
export function loadSettings(): Record<string, any> {
  try {
    if (isAppNative() && window.AppNative?.kv) {
      const raw = window.AppNative.kv.get(SETTINGS_KEY, '{}');
      return JSON.parse(raw);
    }
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(SETTINGS_KEY) ?? '{}';
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('读取设置失败', e);
  }
  return {};
}

/** 保存设置 */
export function saveSettings(settings: Record<string, any>): void {
  try {
    const json = JSON.stringify(settings);
    if (isAppNative() && window.AppNative?.kv) {
      window.AppNative.kv.set(SETTINGS_KEY, json);
      return;
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SETTINGS_KEY, json);
    }
  } catch (e) {
    console.error('保存设置失败', e);
  }
}

/** 显示 Toast */
export function showToast(msg: string, isLong = false): void {
  if (isAppNative() && window.AppNative?.sys) {
    window.AppNative.sys.showToast(msg, isLong);
  } else {
    console.log('[Toast]', msg);
  }
}

/** 震动 */
export function vibrate(ms: number): void {
  if (isAppNative() && window.AppNative?.sys) {
    window.AppNative.sys.vibrate(ms);
  } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(ms);
  }
}
