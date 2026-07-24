// src/events/routine.ts
// 日常修炼事件 - 推动时间流逝

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const ROUTINE_EVENTS: GameEvent[] = [
    // 核心修复：通用大境界突破事件（当进度达到100%强制触发）
  makeEvent({
    id: 'rt-universal-breakthrough',
    title: '境界瓶颈',
    description: '你的修为已达当前境界的大圆满，根基扎实，随时可以尝试引动天地之力，突破至下一个大境界。',
    category: 'special',
    realmRange: [0, 10],
    weight: 2000, // 极高权重，一旦满级必定刷出
    triggerConditions: [cond.hasFlag('cultivationStarted'), cond.progressAtLeast(100)],
    results: [
      makeResult({ id: 'rt-ub-success', text: '水到渠成，突破境界', wheelLabel: '突破境界', weight: 60, effects: [fx.changeRealm(1)] }),
      makeResult({ id: 'rt-ub-fail', text: '底蕴不足，突破失败，修为震荡', wheelLabel: '突破失败', weight: 30, effects: [fx.changeCultivationProgress(-20), fx.setFlag('minorDeviation', true)] }),
      makeResult({ id: 'rt-ub-wait', text: '压制修为，继续打磨底蕴', wheelLabel: '压制修为', weight: 10, effects: [] }),
    ],
  }),
  
  // 日常修炼 - 高权重
  makeEvent({
    id: 'rt-cultivate',
    title: '日常修炼',
    description: '你回到洞府，按照惯例进行修炼。',
    category: 'special',
    realmRange: [1, 11],
    triggerConditions: [cond.hasFlag('cultivationStarted')],
    results: [
      makeResult({ id: 'rt-cultivate-good', text: '修炼顺利，时光荏苒', wheelLabel: '修炼顺利', weight: 100, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rt-cultivate-normal', text: '修炼平稳，时光流逝', wheelLabel: '修炼平稳', weight: 80, effects: [fx.changeCultivationProgress(8), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rt-cultivate-stuck', text: '遇到瓶颈，但时光仍逝', wheelLabel: '遇到瓶颈', weight: 40, effects: [fx.changeCultivationProgress(2), fx.advanceHumanTime(2)] }),
    ],
  }),

  // 闭关修炼
  makeEvent({
    id: 'rt-seclusion-cultivate',
    title: '闭关修炼',
    description: '你决定闭关一段时间，专心修炼。',
    category: 'special',
    realmRange: [2, 11],
    triggerConditions: [cond.hasFlag('cultivationStarted')],
    results: [
      makeResult({ id: 'rt-seclusion-good', text: '闭关圆满，修为大进', wheelLabel: '闭关圆满', weight: 80, effects: [fx.changeCultivationProgress(35), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rt-seclusion-normal', text: '闭关有得', wheelLabel: '闭关有得', weight: 100, effects: [fx.changeCultivationProgress(20), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'rt-seclusion-stuck', text: '闭关无果', wheelLabel: '闭关无果', weight: 30, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(5)] }),
    ],
  }),

  // 历练红尘
  makeEvent({
    id: 'rt-experience',
    title: '历练红尘',
    description: '你下山历练，体验红尘百态。',
    category: 'special',
    realmRange: [2, 8],
    triggerConditions: [cond.hasFlag('cultivationStarted')],
    results: [
      makeResult({ id: 'rt-exp-insight', text: '红尘历练，心境提升', wheelLabel: '心境提升', weight: 80, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(3), fx.addTalent({ talentId: 'sharp-mind' })] }),
      makeResult({ id: 'rt-exp-treasure', text: '历险得宝', wheelLabel: '历险得宝', weight: 30, effects: [fx.addArtifact({ artifact: { id: 'exp-art', name: '历练所得', grade: 'spirit', years: 500, skills: ['灵力'] } }), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rt-exp-conflict', text: '历险受伤', wheelLabel: '历险受伤', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(3)] }),
    ],
  }),

  // 寻访名师
  makeEvent({
    id: 'rt-seek-master',
    title: '寻访名师',
    description: '你寻访名师，希望得到指点。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.hasFlag('cultivationStarted'), cond.lacksFlag('soughtMaster')],
    results: [
      makeResult({ id: 'rt-master-found', text: '得名师指点', wheelLabel: '名师指点', weight: 50, effects: [fx.addTalent({ talentId: 'prodigy' }), fx.setFlag('soughtMaster', true), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'rt-master-not-found', text: '未能寻得名师', wheelLabel: '未寻得', weight: 80, effects: [fx.setFlag('soughtMaster', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // 疗伤静养 - 清除负面标记
  makeEvent({
    id: 'rt-recover',
    title: '闭关疗伤',
    description: '你身上的暗伤与隐疾需要静养调理，方才能继续修炼。',
    category: 'special',
    realmRange: [1, 11],
    weight: 60,
    triggerConditions: [cond.anyOf(cond.hasFlag('injured'), cond.hasFlag('severelyInjured'), cond.hasFlag('poisoned'), cond.hasFlag('minorDeviation'), cond.hasFlag('deviation'))],
    results: [
      makeResult({ id: 'rt-recover-full', text: '闭关圆满，诸恙皆除', wheelLabel: '诸恙皆除', weight: 80, effects: [fx.restoreHealth(), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rt-recover-partial', text: '略有起色，重伤未消', wheelLabel: '略有起色', weight: 50, effects: [fx.restoreHealth({ clearSevere: false }), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'rt-recover-fail', text: '静养无果，反生心魔', wheelLabel: '静养无果', weight: 15, effects: [fx.setFlag('heart-demon-risk', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // 化丹为气 - 清除 recentPill 标记
  makeEvent({
    id: 'rt-pill-dissolve',
    title: '丹力化散',
    description: '先前所服丹药之力尚积于经脉，需以时日化散，方能再服新丹。',
    category: 'alchemy',
    realmRange: [1, 11],
    weight: 40,
    triggerConditions: [cond.hasFlag('recentPill')],
    results: [
      makeResult({ id: 'rt-dissolve-success', text: '丹力化尽，经脉畅通', wheelLabel: '丹力化尽', weight: 100, effects: [fx.clearRecentPill(), fx.advanceHumanTime(2), fx.changeCultivationProgress(5)] }),
      makeResult({ id: 'rt-dissolve-slow', text: '丹力徐徐化散', wheelLabel: '徐徐化散', weight: 60, effects: [fx.clearRecentPill(), fx.advanceHumanTime(3)] }),
    ],
  }),

  // 化解突破阴影 - 清除 breakthrough-fail 标记
  makeEvent({
    id: 'rt-breakthrough-shadow',
    title: '突破阴影',
    description: '上次突破失败留下了心境阴影，需要梳理方能再战境界。',
    category: 'special',
    realmRange: [1, 11],
    weight: 50,
    triggerConditions: [cond.hasFlag('breakthrough-fail')],
    results: [
      makeResult({ id: 'rt-shadow-clear', text: '阴影消散，重拾信心', wheelLabel: '阴影消散', weight: 100, effects: [fx.clearBreakthroughFail(), fx.advanceHumanTime(2), fx.changeCultivationProgress(5)] }),
      makeResult({ id: 'rt-shadow-linger', text: '阴影尚存，仍需静心', wheelLabel: '阴影尚存', weight: 40, effects: [fx.clearBreakthroughFail(), fx.advanceHumanTime(3)] }),
    ],
  }),
];
