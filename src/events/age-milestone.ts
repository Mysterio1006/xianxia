// src/events/age-milestone.ts
// 年龄/境界限定事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const AGE_MILESTONE_EVENTS: GameEvent[] = [
  // === 年龄里程碑事件（12 个）===

  // 18 岁成年
  makeEvent({
    id: 'am-age-18',
    title: '十八岁成年礼',
    description: '转眼间你已满十八岁。族中长辈为你举办成年礼，问你可愿从此自立门户、踏上属于自己的路。',
    category: 'special',
    oneShot: true,
    triggerConditions: [cond.ageIs(18), cond.lacksFlag('amAge18Done')],
    results: [
      makeResult({ id: 'am-age-18-reflect', text: '焚香立志，誓要踏足仙途', wheelLabel: '焚香立志', weight: 70, effects: [fx.changeCultivationProgress(30), fx.addKarma(5), fx.setFlag('amAge18Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-age-18-feast', text: '与族人共饮，享受人间烟火', wheelLabel: '共饮同乐', weight: 50, effects: [fx.addReputation(10), fx.addLifespan(5), fx.setFlag('amAge18Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-age-18-leave', text: '离开家族，独自闯荡江湖', wheelLabel: '独自闯荡', weight: 40, effects: [fx.addSpiritStones(100), fx.addTrait('wanderer'), fx.setFlag('amAge18Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // 30 岁而立
  makeEvent({
    id: 'am-age-30',
    title: '三十而立',
    description: '孔圣云三十而立。回首半生，你已是族中长者口中的壮年修士，是该立下一份根基的时候了。',
    category: 'special',
    oneShot: true,
    triggerConditions: [cond.ageIs(30), cond.lacksFlag('amAge30Done')],
    results: [
      makeResult({ id: 'am-age-30-establish', text: '立誓建宗，奠定一世根基', wheelLabel: '立誓建宗', weight: 60, effects: [fx.addReputation(20), fx.addKarma(8), fx.addLifespan(10), fx.setFlag('amAge30Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-age-30-seclusion', text: '闭关苦修，不问世事', wheelLabel: '闭关苦修', weight: 50, effects: [fx.changeCultivationProgress(50), fx.setFlag('amAge30Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'am-age-30-marry', text: '成家立业，娶妻延嗣', wheelLabel: '成家立业', weight: 35, effects: [fx.setFlag('hasCompanion', true), fx.addLifespan(15), fx.setFlag('amAge30Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // 50 岁知天命
  makeEvent({
    id: 'am-age-50',
    title: '五十知天命',
    description: '五十之年，半生已过。你已隐约感知到寿元有限，天命所归何方，须得此际想个明白。',
    category: 'karma',
    oneShot: true,
    triggerConditions: [cond.ageIs(50), cond.lacksFlag('amAge50Done')],
    results: [
      makeResult({ id: 'am-age-50-insight', text: '顿悟天命，道心澄明', wheelLabel: '顿悟天命', weight: 55, effects: [fx.changeCultivationProgress(60), fx.addKarma(15), fx.addLifespan(20), fx.setFlag('amAge50Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-age-50-worry', text: '深感寿元紧迫，焦虑不安', wheelLabel: '焦虑不安', weight: 30, effects: [fx.changeCultivationProgress(20), fx.setFlag('heartDemonStirring', true), fx.setFlag('amAge50Done', true), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'am-age-50-accept', text: '顺其自然，听天由命', wheelLabel: '顺其自然', weight: 40, effects: [fx.addLifespan(10), fx.addReputation(5), fx.setFlag('amAge50Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // 60 岁花甲
  makeEvent({
    id: 'am-age-60',
    title: '六十花甲大寿',
    description: '甲子一周，六十华诞。门下弟子欲为你操办花甲大寿，广邀同道前来庆贺。',
    category: 'special',
    oneShot: true,
    triggerConditions: [cond.ageIs(60), cond.lacksFlag('amAge60Done')],
    results: [
      makeResult({ id: 'am-age-60-grand', text: '广邀同道，大办寿宴', wheelLabel: '广邀同道', weight: 60, effects: [fx.addReputation(40), fx.addSpiritStones(500), fx.addKarma(10), fx.setFlag('amAge60Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-age-60-quiet', text: '婉拒寿宴，闭关清修', wheelLabel: '闭关清修', weight: 50, effects: [fx.changeCultivationProgress(40), fx.addLifespan(15), fx.setFlag('amAge60Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'am-age-60-teach', text: '趁寿宴之机，向晚辈传道', wheelLabel: '寿宴传道', weight: 35, effects: [fx.addReputation(25), fx.addKarma(20), fx.setFlag('hasDisciple', true), fx.setFlag('amAge60Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // 100 岁百岁寿（修仙/玄幻/高武：低武世界寿命上限约 100，由 death-old-age-low-martial 处理）
  makeEvent({
    id: 'am-age-100',
    title: '百岁寿辰',
    description: '凡人难越百岁之寿，而你已踏入长生门槛。百岁寿辰之日，天地间似有冥冥感念，让你对长生之道有更深体悟。',
    category: 'special',
    oneShot: true,
    worldTypes: ['high-martial', 'xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(100), cond.lacksFlag('amAge100Done')],
    results: [
      makeResult({ id: 'am-age-100-longevity', text: '百岁已逾，感悟长生真意', wheelLabel: '感悟长生', weight: 65, effects: [fx.changeCultivationProgress(80), fx.addLifespan(50), fx.addKarma(20), fx.setFlag('amAge100Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-age-100-banquet', text: '举办百岁寿宴，名震一方', wheelLabel: '名震一方', weight: 45, effects: [fx.addReputation(60), fx.addSpiritStones(1000), fx.addTitle('centenarian'), fx.setFlag('amAge100Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-age-100-recall', text: '回望百年，感叹时光如梭', wheelLabel: '感叹时光', weight: 30, effects: [fx.addKarma(15), fx.addLifespan(20), fx.setFlag('amAge100Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // 200 岁双百（修仙/玄幻/高武专属）
  makeEvent({
    id: 'am-age-200',
    title: '双百寿辰',
    description: '两百载光阴，凡间王朝更替数代。你立于寿台之上，俯瞰满门晚辈，恍若隔世。',
    category: 'special',
    oneShot: true,
    worldTypes: ['high-martial', 'xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(200), cond.lacksFlag('amAge200Done')],
    results: [
      makeResult({ id: 'am-age-200-preach', text: '开坛讲道，普度后辈', wheelLabel: '开坛讲道', weight: 60, effects: [fx.addReputation(50), fx.addKarma(30), fx.addLifespan(40), fx.setFlag('amAge200Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'am-age-200-meditate', text: '闭关参悟，体察天道流转', wheelLabel: '参悟天道', weight: 50, effects: [fx.changeCultivationProgress(70), fx.addLifespan(30), fx.setFlag('amAge200Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'am-age-200-successor', text: '选定衣钵传人，传承延续', wheelLabel: '选衣钵传人', weight: 35, effects: [fx.addKarma(25), fx.setFlag('hasDisciple', true), fx.addTitle('lineage-master'), fx.setFlag('amAge200Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // 300 岁三百寿（修仙/玄幻专属）
  makeEvent({
    id: 'am-age-300',
    title: '三百岁寿辰',
    description: '三百载寿元，已非凡人能及。这一日，你登高远眺，见山川依旧而故人不在，胸中涌起无尽感慨。',
    category: 'special',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(300), cond.lacksFlag('amAge300Done')],
    results: [
      makeResult({ id: 'am-age-300-transcend', text: '看破红尘，心境超脱', wheelLabel: '看破红尘', weight: 55, effects: [fx.changeCultivationProgress(80), fx.addKarma(30), fx.addLifespan(50), fx.setFlag('amAge300Done', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'am-age-300-recall', text: '追忆故人，泪洒长襟', wheelLabel: '追忆故人', weight: 35, effects: [fx.addKarma(10), fx.setFlag('heartDemonStirring', true), fx.setFlag('amAge300Done', true), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'am-age-300-legacy', text: '立下传承碑，留待后世', wheelLabel: '立传承碑', weight: 40, effects: [fx.addReputation(40), fx.addKarma(25), fx.setFlag('amAge300Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // 500 岁五百寿（修仙/玄幻专属）
  makeEvent({
    id: 'am-age-500',
    title: '五百岁大寿',
    description: '五百载修行，你已是当世少有的老怪。寿宴之上，连远在千里之外的修士亦慕名而来，求一线指点。',
    category: 'special',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(500), cond.lacksFlag('amAge500Done')],
    results: [
      makeResult({ id: 'am-age-500-enlighten', text: '指点群修，传道解惑', wheelLabel: '指点群修', weight: 60, effects: [fx.addReputation(80), fx.addKarma(40), fx.addLifespan(60), fx.setFlag('amAge500Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'am-age-500-comprehend', text: '闭关参悟，突破瓶颈', wheelLabel: '参悟瓶颈', weight: 45, effects: [fx.changeCultivationProgress(100), fx.setFlag('amAge500Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'am-age-500-receive', text: '接受贺礼，财源广进', wheelLabel: '广纳贺礼', weight: 35, effects: [fx.addSpiritStones(3000), fx.addArtifact({ artifact: { id: 'am-age-500-gift', name: '贺寿灵宝', grade: 'treasure', years: 8000, skills: ['寿元加持'] } }), fx.setFlag('amAge500Done', true), fx.advanceHumanTime(2)] }),
    ],
  }),

  // 1000 岁千岁寿（修仙/玄幻专属）
  makeEvent({
    id: 'am-age-1000',
    title: '千岁寿辰',
    description: '千岁之寿，已证长生大道。你立于峰巅，俯瞰云海翻涌，自觉与天地同寿、与日月同辉。',
    category: 'special',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(1000), cond.lacksFlag('amAge1000Done')],
    results: [
      makeResult({ id: 'am-age-1000-immortal-fate', text: '天降异象，证长生道果', wheelLabel: '证长生道果', weight: 50, effects: [fx.changeCultivationProgress(120), fx.addLifespan(100), fx.addKarma(50), fx.addTitle('millennial-sage'), fx.setFlag('amAge1000Done', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'am-age-1000-preach', text: '开讲大道，三界震动', wheelLabel: '三界震动', weight: 45, effects: [fx.addReputation(120), fx.addKarma(60), fx.addLifespan(80), fx.setFlag('amAge1000Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'am-age-1000-recluse', text: '厌倦俗务，归隐深山', wheelLabel: '归隐深山', weight: 30, effects: [fx.changeCultivationProgress(80), fx.addTrait('hermit'), fx.setFlag('amAge1000Done', true), fx.advanceHumanTime(5)] }),
    ],
  }),

  // 2000 岁两千寿（修仙/玄幻专属）
  makeEvent({
    id: 'am-age-2000',
    title: '两千岁寿辰',
    description: '两千载岁月，凡间已是沧海桑田。你端坐洞府之中，神识一扫，方圆万里之灵气尽归己用。',
    category: 'special',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(2000), cond.lacksFlag('amAge2000Done')],
    results: [
      makeResult({ id: 'am-age-2000-domain', text: '凝聚道域，掌控一方', wheelLabel: '凝聚道域', weight: 50, effects: [fx.addDomain({ domain: { id: 'am-domain-millennial', name: '千载道域' } }), fx.changeCultivationProgress(100), fx.addLifespan(150), fx.setFlag('amAge2000Done', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'am-age-2000-law', text: '参悟法则，触及天道', wheelLabel: '参悟法则', weight: 45, effects: [fx.changeCultivationProgress(150), fx.addKarma(60), fx.addLifespan(120), fx.setFlag('amAge2000Done', true), fx.advanceHumanTime(8)] }),
      makeResult({ id: 'am-age-2000-decline', text: '寿元渐衰，强撑道基', wheelLabel: '强撑道基', weight: 25, effects: [fx.changeCultivationProgress(40), fx.setFlag('lifespanWorried', true), fx.setFlag('amAge2000Done', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  // 5000 岁五千寿（修仙/玄幻专属）
  makeEvent({
    id: 'am-age-5000',
    title: '五千岁大寿',
    description: '五千载光阴，你已见证数个纪元的兴衰。神念所至，竟可窥见时间的一丝本源。',
    category: 'special',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(5000), cond.lacksFlag('amAge5000Done')],
    results: [
      makeResult({ id: 'am-age-5000-time', text: '窥见时间法则，道行精进', wheelLabel: '窥见时间', weight: 45, effects: [fx.changeCultivationProgress(180), fx.addLifespan(300), fx.addTrait('time-insight'), fx.setFlag('amAge5000Done', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'am-age-5000-reincarnation', text: '感悟轮回，超脱生死', wheelLabel: '超脱生死', weight: 35, effects: [fx.addKarma(100), fx.addLifespan(500), fx.addTitle('reincarnation-sage'), fx.setFlag('amAge5000Done', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'am-age-5000-burden', text: '寿元沉重，道心渐疲', wheelLabel: '道心渐疲', weight: 20, effects: [fx.changeCultivationProgress(50), fx.setFlag('heartDemonStirring', true), fx.setFlag('amAge5000Done', true), fx.advanceHumanTime(10)], riskLevel: 'normal' }),
    ],
  }),

  // 10000 岁万岁寿（修仙/玄幻专属）
  makeEvent({
    id: 'am-age-10000',
    title: '万岁寿辰',
    description: '一万载岁月，已是凡间传说中的老怪物。你立于九天之上，俯瞰众生，自觉已接近仙凡之隔的最后一步。',
    category: 'special',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.ageIs(10000), cond.lacksFlag('amAge10000Done')],
    results: [
      makeResult({ id: 'am-age-10000-dao', text: '体悟大道本源，准备飞升', wheelLabel: '体悟大道', weight: 45, effects: [fx.changeCultivationProgress(200), fx.addKarma(150), fx.addLifespan(500), fx.addTitle('ten-millennium-ancestor'), fx.setFlag('amAge10000Done', true), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'am-age-10000-mahayana', text: '法力通天，威震三界', wheelLabel: '威震三界', weight: 40, effects: [fx.addReputation(300), fx.addKarma(120), fx.addLifespan(400), fx.setFlag('amAge10000Done', true), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'am-age-10000-fatigue', text: '万年孤寂，道心崩溃', wheelLabel: '道心崩溃', weight: 15, effects: [fx.changeCultivationProgress(-80), fx.setFlag('heartDemonStirring', true), fx.setFlag('amAge10000Done', true), fx.advanceHumanTime(20)], riskLevel: 'risky' }),
    ],
  }),

  // === 境界里程碑事件（10 个）===

  // 练气期满（修仙/玄幻专属）
  makeEvent({
    id: 'am-realm-qi',
    title: '练气期满',
    description: '引气入体已数十载，灵气在经脉中运转如一。你感到丹田气海已满，到了筑基的关键时刻。',
    category: 'qi-condensation',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(1), cond.progressAtLeast(80), cond.lacksFlag('amRealmQiDone')],
    results: [
      makeResult({ id: 'am-realm-qi-prepare', text: '闭关准备，巩固根基', wheelLabel: '巩固根基', weight: 70, effects: [fx.changeCultivationProgress(30), fx.addLifespan(20), fx.setFlag('amRealmQiDone', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'am-realm-qi-seek', text: '外出寻找筑基灵物', wheelLabel: '寻筑基灵物', weight: 50, effects: [fx.addPill('foundation-pill'), fx.addSpiritStones(-200), fx.setFlag('amRealmQiDone', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'am-realm-qi-rush', text: '强行冲击筑基关', wheelLabel: '强行冲击', weight: 25, effects: [fx.changeCultivationProgress(50), fx.setFlag('amRealmQiDone', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // 筑基期满（修仙/玄幻专属）
  makeEvent({
    id: 'am-realm-foundation',
    title: '筑基期满',
    description: '道基稳固，灵台清明。你已能感受到天地间更精纯的灵气，结丹之机已在眼前。',
    category: 'foundation',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(2), cond.progressAtLeast(80), cond.lacksFlag('amRealmFoundationDone')],
    results: [
      makeResult({ id: 'am-realm-foundation-stable', text: '稳固道基，蓄势结丹', wheelLabel: '稳固道基', weight: 65, effects: [fx.changeCultivationProgress(40), fx.addLifespan(50), fx.setFlag('amRealmFoundationDone', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'am-realm-foundation-pill', text: '炼制结金丹助道', wheelLabel: '炼制结金丹', weight: 50, effects: [fx.addPill('core-formation-pill'), fx.addSpiritStones(-500), fx.setFlag('amRealmFoundationDone', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'am-realm-foundation-insight', text: '顿悟金丹大道', wheelLabel: '顿悟金丹', weight: 30, effects: [fx.changeCultivationProgress(80), fx.addTrait('core-formation-talent'), fx.setFlag('amRealmFoundationDone', true), fx.advanceHumanTime(5)] }),
    ],
  }),

  // 金丹期满（修仙/玄幻专属）
  makeEvent({
    id: 'am-realm-core',
    title: '金丹期满',
    description: '金丹已成，紫府生光。你感到丹中蕴含的无穷灵力已达到极限，是时候孕育元婴了。',
    category: 'core-formation',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(3), cond.progressAtLeast(80), cond.lacksFlag('amRealmCoreDone')],
    results: [
      makeResult({ id: 'am-realm-core-nurture', text: '温养金丹，孕育元婴', wheelLabel: '温养金丹', weight: 60, effects: [fx.changeCultivationProgress(50), fx.addLifespan(80), fx.setFlag('amRealmCoreDone', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'am-realm-core-tribulation', text: '准备元婴雷劫', wheelLabel: '准备雷劫', weight: 45, effects: [fx.addArtifact({ artifact: { id: 'am-realm-core-tribulation-talisman', name: '雷劫符', grade: 'treasure', years: 3000, skills: ['御雷'] } }), fx.addSpiritStones(-1000), fx.setFlag('amRealmCoreDone', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'am-realm-core-comprehend', text: '闭关参悟元婴之道', wheelLabel: '参悟元婴', weight: 35, effects: [fx.changeCultivationProgress(90), fx.setFlag('amRealmCoreDone', true), fx.advanceHumanTime(10)] }),
    ],
  }),

  // 元婴期满（修仙/玄幻专属）
  makeEvent({
    id: 'am-realm-nascent',
    title: '元婴期满',
    description: '元婴已成，神识大增。你能感受到天地法则的脉络，化神之机已现端倪。',
    category: 'nascent-soul',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(4), cond.progressAtLeast(80), cond.lacksFlag('amRealmNascentDone')],
    results: [
      makeResult({ id: 'am-realm-nascent-law', text: '参悟天地法则', wheelLabel: '参悟法则', weight: 55, effects: [fx.changeCultivationProgress(60), fx.addLifespan(100), fx.setFlag('amRealmNascentDone', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'am-realm-nascent-domain', text: '尝试凝聚神识领域', wheelLabel: '凝聚领域', weight: 40, effects: [fx.addDomain({ domain: { id: 'am-domain-nascent-soul', name: '元婴领域' } }), fx.setFlag('amRealmNascentDone', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'am-realm-nascent-rush', text: '强行冲击化神关', wheelLabel: '强行化神', weight: 20, effects: [fx.changeCultivationProgress(100), fx.setFlag('amRealmNascentDone', true), fx.setFlag('heartDemonStirring', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
    ],
  }),

  // 化神期满（修仙/玄幻专属）
  makeEvent({
    id: 'am-realm-deity',
    title: '化神期满',
    description: '神识已与天地相通，法则之力随手可引。合体之境，已在向你招手。',
    category: 'deity-transform',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(5), cond.progressAtLeast(80), cond.lacksFlag('amRealmDeityDone')],
    results: [
      makeResult({ id: 'am-realm-deity-merge', text: '元神与肉身渐趋合一', wheelLabel: '元神合一', weight: 55, effects: [fx.changeCultivationProgress(70), fx.addLifespan(200), fx.setFlag('amRealmDeityDone', true), fx.advanceHumanTime(15)] }),
      makeResult({ id: 'am-realm-deity-bloodline', text: '觉醒深层血脉之力', wheelLabel: '觉醒血脉', weight: 35, effects: [fx.addBloodline('ancient-immortal-blood'), fx.changeCultivationProgress(50), fx.setFlag('amRealmDeityDone', true), fx.advanceHumanTime(15)] }),
      makeResult({ id: 'am-realm-deity-deep', text: '深入参悟合体之道', wheelLabel: '参悟合体', weight: 40, effects: [fx.changeCultivationProgress(100), fx.setFlag('amRealmDeityDone', true), fx.advanceHumanTime(20)] }),
    ],
  }),

  // 合体期满（修仙/玄幻专属）
  makeEvent({
    id: 'am-realm-integration',
    title: '合体期满',
    description: '元神与肉身已合为一体，法力通天彻地。大乘之境，已是咫尺之遥。',
    category: 'integration',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(6), cond.progressAtLeast(80), cond.lacksFlag('amRealmIntegrationDone')],
    results: [
      makeResult({ id: 'am-realm-integration-mahayana', text: '蓄势冲击大乘关', wheelLabel: '冲击大乘', weight: 50, effects: [fx.changeCultivationProgress(80), fx.addLifespan(300), fx.setFlag('amRealmIntegrationDone', true), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'am-realm-integration-lair', text: '开辟专属洞府，凝聚天地', wheelLabel: '开辟洞府', weight: 45, effects: [fx.addArtifact({ artifact: { id: 'am-realm-integration-lair-token', name: '洞府令牌', grade: 'immortal', years: 20000, skills: ['洞天福地'] } }), fx.addSpiritStones(5000), fx.setFlag('amRealmIntegrationDone', true), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'am-realm-integration-law', text: '参悟高阶法则', wheelLabel: '参悟法则', weight: 35, effects: [fx.addDomain({ domain: { id: 'am-realm-integration-law-domain', name: '合体法则域' } }), fx.changeCultivationProgress(60), fx.setFlag('amRealmIntegrationDone', true), fx.advanceHumanTime(25)] }),
    ],
  }),

  // 大乘期满（修仙专属）
  makeEvent({
    id: 'am-realm-mahayana',
    title: '大乘期满',
    description: '法力通天，已是大乘圆满。九重天劫之云，已在天际凝聚，飞升之机就在眼前。',
    category: 'mahayana',
    oneShot: true,
    worldTypes: ['cultivation'],
    triggerConditions: [cond.realmIs(7), cond.progressAtLeast(80), cond.lacksFlag('amRealmMahayanaDone')],
    results: [
      makeResult({ id: 'am-realm-mahayana-prepare', text: '准备渡劫法宝与丹药', wheelLabel: '准备渡劫', weight: 60, effects: [fx.addPill('tribulation-pill'), fx.addArtifact({ artifact: { id: 'am-realm-mahayana-tribulation-armor', name: '渡劫宝甲', grade: 'immortal', years: 50000, skills: ['御劫'] } }), fx.setFlag('amRealmMahayanaDone', true), fx.advanceHumanTime(20)] }),
      makeResult({ id: 'am-realm-mahayana-comprehend', text: '闭关参悟天劫之理', wheelLabel: '参悟天劫', weight: 45, effects: [fx.changeCultivationProgress(100), fx.addLifespan(500), fx.setFlag('amRealmMahayanaDone', true), fx.advanceHumanTime(30)] }),
      makeResult({ id: 'am-realm-mahayana-rush', text: '强行引动天劫', wheelLabel: '强行引劫', weight: 25, effects: [fx.changeCultivationProgress(120), fx.setFlag('amRealmMahayanaDone', true), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(10)], riskLevel: 'risky' }),
    ],
  }),

  // 渡劫期满（修仙专属）
  makeEvent({
    id: 'am-realm-tribulation',
    title: '渡劫期满',
    description: '九重天劫已渡过数重，最后一劫在即。你感到自身已与天道相合，只差最后一步便可飞升仙界。',
    category: 'tribulation',
    oneShot: true,
    worldTypes: ['cultivation'],
    triggerConditions: [cond.realmIs(8), cond.progressAtLeast(80), cond.lacksFlag('amRealmTribulationDone')],
    results: [
      makeResult({ id: 'am-realm-tribulation-final', text: '蓄势以待最后一劫', wheelLabel: '蓄势待劫', weight: 50, effects: [fx.changeCultivationProgress(100), fx.addLifespan(1000), fx.addArtifact({ artifact: { id: 'am-realm-tribulation-immortal-token', name: '飞升仙符', grade: 'immortal', years: 100000, skills: ['飞升护身'] } }), fx.setFlag('amRealmTribulationDone', true), fx.advanceHumanTime(30)] }),
      makeResult({ id: 'am-realm-tribulation-comprehend', text: '参悟仙凡之隔', wheelLabel: '参悟仙凡', weight: 40, effects: [fx.changeCultivationProgress(150), fx.addKarma(80), fx.setFlag('amRealmTribulationDone', true), fx.advanceHumanTime(50)] }),
      makeResult({ id: 'am-realm-tribulation-rush', text: '强行渡最后一劫', wheelLabel: '强行渡劫', weight: 20, effects: [fx.changeCultivationProgress(200), fx.setFlag('amRealmTribulationDone', true), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(20)], riskLevel: 'risky' }),
    ],
  }),

  // 真仙期满（修仙专属）
  makeEvent({
    id: 'am-realm-true-immortal',
    title: '真仙期满',
    description: '飞升仙界已有数百年，仙界法则已基本掌握。你感到自身仙力已臻圆满，金仙之机已现。',
    category: 'true-immortal',
    oneShot: true,
    worldTypes: ['cultivation'],
    triggerConditions: [cond.realmIs(9), cond.progressAtLeast(80), cond.lacksFlag('amRealmTrueImmortalDone')],
    results: [
      makeResult({ id: 'am-realm-true-immortal-consolidate', text: '巩固仙基，蓄势金仙', wheelLabel: '巩固仙基', weight: 55, effects: [fx.changeCultivationProgress(80), fx.addKarma(100), fx.setFlag('amRealmTrueImmortalDone', true), fx.advanceHumanTime(100)] }),
      makeResult({ id: 'am-realm-true-immortal-world', text: '尝试开辟小千世界', wheelLabel: '开辟世界', weight: 30, effects: [fx.addDomain({ domain: { id: 'am-realm-true-immortal-small-world', name: '小千世界雏形' } }), fx.changeCultivationProgress(60), fx.setFlag('amRealmTrueImmortalDone', true), fx.advanceHumanTime(100)] }),
      makeResult({ id: 'am-realm-true-immortal-immortal-position', text: '尝试争夺仙界仙位', wheelLabel: '争夺仙位', weight: 35, effects: [fx.addTitle('immortal-official'), fx.addReputation(200), fx.setFlag('amRealmTrueImmortalDone', true), fx.advanceHumanTime(100)] }),
    ],
  }),

  // 金仙期满（修仙专属）
  makeEvent({
    id: 'am-realm-golden-immortal',
    title: '金仙期满',
    description: '金仙已臻圆满，你的存在已超越一般仙人的认知。大罗之境，已是传说之巅，向你低声召唤。',
    category: 'true-immortal',
    oneShot: true,
    worldTypes: ['cultivation'],
    triggerConditions: [cond.realmIs(10), cond.progressAtLeast(80), cond.lacksFlag('amRealmGoldenImmortalDone')],
    results: [
      makeResult({ id: 'am-realm-golden-immortal-dao', text: '参悟大罗大道', wheelLabel: '参悟大罗', weight: 45, effects: [fx.changeCultivationProgress(150), fx.addKarma(200), fx.addLifespan(10000), fx.setFlag('amRealmGoldenImmortalDone', true), fx.advanceHumanTime(500)] }),
      makeResult({ id: 'am-realm-golden-immortal-creation', text: '创世演道，开辟大千', wheelLabel: '开辟大千', weight: 35, effects: [fx.addDomain({ domain: { id: 'am-realm-golden-immortal-great-world', name: '大千世界' } }), fx.changeDomainRank(2), fx.setFlag('amRealmGoldenImmortalDone', true), fx.advanceHumanTime(500)] }),
      makeResult({ id: 'am-realm-golden-immortal-mandate', text: '受天道敕封，承仙界职', wheelLabel: '受天道敕封', weight: 30, effects: [fx.addTitle('golden-immortal-official'), fx.addReputation(500), fx.addKarma(150), fx.setFlag('amRealmGoldenImmortalDone', true), fx.advanceHumanTime(500)] }),
    ],
  }),

  // === 寿元将尽事件（5 个）===

  // 练气寿元将尽（修仙/玄幻专属）
  makeEvent({
    id: 'am-lifespan-qi',
    title: '练气寿元将尽',
    description: '你已至练气期寿元之末，气血衰败，灵气渐难凝聚。再不筑基，恐将化为尘土。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(1), cond.ageAtLeast(140), cond.lacksFlag('amLifespanQiDone')],
    results: [
      makeResult({ id: 'am-lifespan-qi-breakthrough', text: '拼死一搏，强行筑基', wheelLabel: '强行筑基', weight: 35, effects: [fx.changeCultivationProgress(80), fx.setFlag('amLifespanQiDone', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'am-lifespan-qi-pill', text: '服下延寿丹药，再续一程', wheelLabel: '续命丹药', weight: 50, effects: [fx.addLifespan(30), fx.addPill('longevity-pill'), fx.setFlag('amLifespanQiDone', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'am-lifespan-qi-death', text: '寿元耗尽，端坐而化', wheelLabel: '端坐而化', weight: 20, effects: [fx.death('寿元耗尽于练气期')], riskLevel: 'deadly' }),
    ],
  }),

  // 筑基寿元将尽（修仙/玄幻专属）
  makeEvent({
    id: 'am-lifespan-foundation',
    title: '筑基寿元将尽',
    description: '筑基三百载已过，道基虽固，肉身渐衰。结丹之事，再不可拖延。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(2), cond.ageAtLeast(280), cond.lacksFlag('amLifespanFoundationDone')],
    results: [
      makeResult({ id: 'am-lifespan-foundation-breakthrough', text: '强行结丹，背水一战', wheelLabel: '强行结丹', weight: 40, effects: [fx.changeCultivationProgress(100), fx.setFlag('amLifespanFoundationDone', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'am-lifespan-foundation-pill', text: '寻延寿古丹，再图后计', wheelLabel: '寻延寿丹', weight: 50, effects: [fx.addLifespan(50), fx.addPill('longevity-pill'), fx.addSpiritStones(-1000), fx.setFlag('amLifespanFoundationDone', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'am-lifespan-foundation-death', text: '寿元耗尽，道基崩散', wheelLabel: '道基崩散', weight: 25, effects: [fx.death('寿元耗尽于筑基期')], riskLevel: 'deadly' }),
    ],
  }),

  // 金丹寿元将尽（修仙/玄幻专属）
  makeEvent({
    id: 'am-lifespan-core',
    title: '金丹寿元将尽',
    description: '金丹五百载已至极限，丹光渐暗，元神渐虚。元婴之事，刻不容缓。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(3), cond.ageAtLeast(480), cond.lacksFlag('amLifespanCoreDone')],
    results: [
      makeResult({ id: 'am-lifespan-core-breakthrough', text: '强渡元婴雷劫，背水一战', wheelLabel: '强渡雷劫', weight: 35, effects: [fx.changeCultivationProgress(120), fx.setFlag('amLifespanCoreDone', true), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'am-lifespan-core-ancient', text: '寻上古延寿秘法', wheelLabel: '寻延寿秘法', weight: 45, effects: [fx.addLifespan(80), fx.addTechnique('ancient-longevity-art'), fx.setFlag('amLifespanCoreDone', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'am-lifespan-core-death', text: '金丹崩碎，陨落于寿尽', wheelLabel: '金丹崩碎', weight: 25, effects: [fx.death('寿元耗尽于金丹期')], riskLevel: 'deadly' }),
    ],
  }),

  // 元婴寿元将尽（修仙/玄幻专属）
  makeEvent({
    id: 'am-lifespan-nascent',
    title: '元婴寿元将尽',
    description: '元婴千载已至极限，元婴渐呈虚影，神识大不如前。化神之事，再不可拖。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(4), cond.ageAtLeast(950), cond.lacksFlag('amLifespanNascentDone')],
    results: [
      makeResult({ id: 'am-lifespan-nascent-breakthrough', text: '强行化神，元神合一', wheelLabel: '强行化神', weight: 35, effects: [fx.changeCultivationProgress(150), fx.setFlag('amLifespanNascentDone', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(10)], riskLevel: 'risky' }),
      makeResult({ id: 'am-lifespan-nascent-spirit', text: '寻上古灵物延寿', wheelLabel: '寻灵物延寿', weight: 45, effects: [fx.addLifespan(150), fx.addHerb('longevity-grass'), fx.addSpiritStones(-3000), fx.setFlag('amLifespanNascentDone', true), fx.advanceHumanTime(10)] }),
      makeResult({ id: 'am-lifespan-nascent-death', text: '元婴消散，魂归天地', wheelLabel: '元婴消散', weight: 25, effects: [fx.death('寿元耗尽于元婴期')], riskLevel: 'deadly' }),
    ],
  }),

  // 化神寿元将尽（修仙/玄幻专属）
  makeEvent({
    id: 'am-lifespan-deity',
    title: '化神寿元将尽',
    description: '化神两千载已至极限，神识渐呈疲态，法则之力不再纯熟。合体之事，已到最后关头。',
    category: 'karma',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.realmIs(5), cond.ageAtLeast(1900), cond.lacksFlag('amLifespanDeityDone')],
    results: [
      makeResult({ id: 'am-lifespan-deity-breakthrough', text: '强行合体，生死一搏', wheelLabel: '强行合体', weight: 30, effects: [fx.changeCultivationProgress(180), fx.setFlag('amLifespanDeityDone', true), fx.setFlag('severelyInjured', true), fx.setFlag('heartDemonStirring', true), fx.advanceHumanTime(15)], riskLevel: 'risky' }),
      makeResult({ id: 'am-lifespan-deity-immortal', text: '寻仙人遗宝续命', wheelLabel: '遗宝续命', weight: 40, effects: [fx.addLifespan(300), fx.addArtifact({ artifact: { id: 'am-lifespan-deity-immortal-relic', name: '仙人遗宝', grade: 'immortal', years: 30000, skills: ['续命'] } }), fx.setFlag('amLifespanDeityDone', true), fx.advanceHumanTime(15)] }),
      makeResult({ id: 'am-lifespan-deity-death', text: '神识崩溃，化神陨落', wheelLabel: '化神陨落', weight: 30, effects: [fx.death('寿元耗尽于化神期')], riskLevel: 'deadly' }),
    ],
  }),

  // === 结局事件（3 个）===

  // 寿元耗尽而亡（修仙/玄幻专属；武侠/高武世界由 death-old-age-low/high-martial 处理）
  makeEvent({
    id: 'am-ending-old-age',
    title: '寿元耗尽',
    description: '天命已尽，灵气散尽，肉身渐僵。你盘坐于洞府之中，回望一生修行，终究未能踏破那最后一道门槛。',
    category: 'ending',
    oneShot: true,
    worldTypes: ['xuanhuan', 'cultivation'],
    triggerConditions: [cond.allOf(cond.realmBelow(9), cond.ageAtLeast(150), cond.lacksFlag('amEndingOldAgeDone'))],
    results: [
      makeResult({ id: 'am-ending-old-age-pass', text: '寿终正寝，化为尘土', wheelLabel: '寿终正寝', weight: 60, effects: [fx.ending('death-old-age', '寿元耗尽', 'death'), fx.setFlag('amEndingOldAgeDone', true)] }),
      makeResult({ id: 'am-ending-old-age-legacy', text: '临终传道，留待后人', wheelLabel: '临终传道', weight: 30, effects: [fx.addKarma(50), fx.addReputation(100), fx.ending('death-old-age', '寿元耗尽', 'death'), fx.setFlag('amEndingOldAgeDone', true)] }),
      makeResult({ id: 'am-ending-old-age-regret', text: '抱憾而终，未能超脱', wheelLabel: '抱憾而终', weight: 20, effects: [fx.ending('death-old-age', '寿元耗尽', 'death'), fx.setFlag('amEndingOldAgeDone', true)] }),
    ],
  }),

  // 飞升真仙结局（修仙专属）
  makeEvent({
    id: 'am-ending-ascension',
    title: '飞升真仙',
    description: '九重天劫尽数渡过，仙界大门为你而开。金光接引之下，你踏上飞升之路，从此超脱轮回，长生不老。',
    category: 'ending',
    oneShot: true,
    worldTypes: ['cultivation'],
    triggerConditions: [cond.realmIs(9), cond.lacksFlag('amEndingAscensionDone'), cond.lacksFlag('ascended')],
    results: [
      makeResult({ id: 'am-ending-ascension-immortal', text: '飞升仙界，成就真仙', wheelLabel: '飞升真仙', weight: 70, effects: [fx.ending('ascension-true-immortal', '飞升真仙', 'ascension'), fx.setFlag('ascended', true), fx.setFlag('amEndingAscensionDone', true), fx.addTitle('true-immortal')] }),
      makeResult({ id: 'am-ending-ascension-preach', text: '飞升前留下传承，泽被后世', wheelLabel: '留传承飞升', weight: 30, effects: [fx.addKarma(100), fx.addReputation(300), fx.ending('ascension-true-immortal', '飞升真仙', 'ascension'), fx.setFlag('ascended', true), fx.setFlag('amEndingAscensionDone', true)] }),
    ],
  }),

  // 大罗金仙超脱结局（修仙专属）
  makeEvent({
    id: 'am-ending-dao-ancestor',
    title: '大罗金仙',
    description: '金仙之上，已是大罗。你与道同在，无处不在，无时不有。三界六道，皆在你的道域之中。',
    category: 'ending',
    oneShot: true,
    worldTypes: ['cultivation'],
    triggerConditions: [cond.realmIs(11), cond.lacksFlag('amEndingDaoAncestorDone')],
    results: [
      makeResult({ id: 'am-ending-dao-ancestor-transcend', text: '超脱大道，与道同在', wheelLabel: '超脱大道', weight: 60, effects: [fx.ending('ascension-daluo', '大罗金仙', 'ascension'), fx.setFlag('amEndingDaoAncestorDone', true), fx.addTitle('dao-ancestor')] }),
      makeResult({ id: 'am-ending-dao-ancestor-create', text: '开天辟地，造化万物', wheelLabel: '开天辟地', weight: 30, effects: [fx.addDomain({ domain: { id: 'am-ending-dao-ancestor-creation-world', name: '造化之界' } }), fx.ending('ascension-daluo', '大罗金仙', 'ascension'), fx.setFlag('amEndingDaoAncestorDone', true)] }),
      makeResult({ id: 'am-ending-dao-ancestor-witness', text: '化为天道，见证万物', wheelLabel: '化为天道', weight: 20, effects: [fx.ending('transcend-dao', '超脱大道', 'transcend'), fx.setFlag('amEndingDaoAncestorDone', true), fx.addTitle('dao-witness')] }),
    ],
  }),
];
