// src/events/disciple-events.ts
// 师徒事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const DISCIPLE_EVENTS: GameEvent[] = [
  // === 收徒机缘 / 收徒考验 (6 个) ===
  makeEvent({
    id: 'dc-accept-1',
    title: '收徒机缘·灾厄救孤',
    description: '路经一村落，正值妖兽袭村，断壁残垣间一稚童怀抱幼妹，紧握断剑护于身前。妖兽扑至，你出手相救，稚童叩首泣拜，恳求收他为徒。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 8],
    triggerConditions: [cond.lacksFlag('hasDisciple')],
    results: [
      makeResult({ id: 'dc-accept-1-take', text: '收为开山大弟子，倾囊相授', wheelLabel: '收为大弟子', weight: 70, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'saved-orphan'), fx.setFlag('discipleRealm', 1), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addKarma(15), fx.addReputation(10), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-accept-1-trial', text: '设三关考验其心性再定', wheelLabel: '设关考验', weight: 50, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'saved-orphan'), fx.setFlag('discipleRealm', 1), fx.setFlag('discipleTested', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addKarma(5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-accept-1-decline', text: '赠丹药灵石，婉拒而去', wheelLabel: '婉拒而去', weight: 35, effects: [fx.addKarma(8), fx.addReputation(5), fx.spendSpiritStones(50), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-accept-1-late', text: '迟疑间妖兽回扑，稚童殒命', wheelLabel: '迟疑误事', weight: 15, effects: [fx.addKarma(-15), fx.addTrait('grief'), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dc-accept-2',
    title: '收徒考验·宗门择徒',
    description: '宗门十年一度的收徒大典，你奉命主持测试。数十名童子排队等候测灵根、试心性，其中数人颇具慧根，你可择一收入门下。',
    category: 'sect',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('hasDisciple'), cond.factionIsNot('wild')],
    results: [
      makeResult({ id: 'dc-accept-2-tianling', text: '选天灵根童子，悉心栽培', wheelLabel: '天灵根', weight: 45, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'sect-selected'), fx.setFlag('discipleTalent', 'heaven-spirit-root'), fx.setFlag('discipleRealm', 1), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addReputation(15), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-accept-2-sword', text: '选剑骨童子，传剑道衣钵', wheelLabel: '剑骨童子', weight: 40, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'sect-selected'), fx.setFlag('discipleTalent', 'sword-bone'), fx.setFlag('discipleRealm', 1), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addReputation(10), fx.changeCultivationProgress(18), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-accept-2-ordinary', text: '选资质平平但心性坚韧者', wheelLabel: '心性坚韧', weight: 35, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'sect-selected'), fx.setFlag('discipleTalent', 'iron-will'), fx.setFlag('discipleRealm', 1), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addKarma(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-accept-2-none', text: '皆不堪造就，空手而归', wheelLabel: '空手而归', weight: 25, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'dc-accept-3',
    title: '收徒机缘·宿命相逢',
    description: '夜观星象，见一颗文曲星划过洞府上空，落向百里外的一处山野。循星而至，见一襁褓婴孩卧于古松之下，周身灵光隐隐，竟与你前尘有宿命之缘。',
    category: 'karma',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.lacksFlag('hasDisciple')],
    results: [
      makeResult({ id: 'dc-accept-3-raise', text: '抱回收徒，了却宿世之缘', wheelLabel: '了却宿缘', weight: 60, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'karmic-bond'), fx.setFlag('discipleTalent', 'prophecy'), fx.setFlag('discipleRealm', 0), fx.setFlag('discipleKarmicBond', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addTrait('past-life-bond'), fx.addKarma(25), fx.addLifespan(20), fx.changeCultivationProgress(30), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'dc-accept-3-sect', text: '送入宗门由长老抚养', wheelLabel: '送入宗门', weight: 40, effects: [fx.setFlag('dcAccept3SentSect', true), fx.addKarma(10), fx.addReputation(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-accept-3-leave', text: '恐逆天机，速速离去', wheelLabel: '恐逆天机', weight: 20, effects: [fx.addKarma(-8), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'dc-accept-4',
    title: '收徒考验·斗法台上',
    description: '仙城斗法大会设童子组比试，你受邀观礼。台上一名童子虽灵根平平，却以巧思智胜数名强敌，台下啧啧称奇。会后童子跪于你洞府门前求拜师。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.lacksFlag('hasDisciple')],
    results: [
      makeResult({ id: 'dc-accept-4-smart', text: '赏其机智，破格收为弟子', wheelLabel: '破格收徒', weight: 55, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'tournament-found'), fx.setFlag('discipleTalent', 'sharp-mind'), fx.setFlag('discipleRealm', 1), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addReputation(12), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-accept-4-test', text: '设三道难题考其悟性', wheelLabel: '三道难题', weight: 50, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'tournament-found'), fx.setFlag('discipleTalent', 'sharp-mind'), fx.setFlag('discipleRealm', 1), fx.setFlag('discipleTested', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-accept-4-wait', text: '令其三年后再来，磨其心性', wheelLabel: '磨其心性', weight: 30, effects: [fx.setFlag('dcAccept4Pending', true), fx.addKarma(5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-accept-4-refuse', text: '不堪造就，当面回绝', wheelLabel: '当面回绝', weight: 15, effects: [fx.addKarma(-5), fx.addReputation(-3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'dc-accept-5',
    title: '收徒机缘·血脉后嗣',
    description: '一封家书辗转送到你手中，乃是凡间家族旁支所寄。信中言道，族中一孩童身怀与你同源血脉，灵根天赋异禀，恳请长辈收之为徒，承继血脉修途。',
    category: 'bloodline',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.lacksFlag('hasDisciple'), cond.hasBloodlineCount(1)],
    results: [
      makeResult({ id: 'dc-accept-5-inherit', text: '收为血脉衣钵传人', wheelLabel: '血脉传人', weight: 60, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'bloodline-inherit'), fx.setFlag('discipleTalent', 'bloodline-awakening'), fx.setFlag('discipleRealm', 1), fx.setFlag('discipleBloodlineHeir', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addKarma(15), fx.addLifespan(15), fx.changeCultivationProgress(25), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-accept-5-train', text: '收徒并传授血脉秘法', wheelLabel: '传血脉秘法', weight: 45, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'bloodline-inherit'), fx.setFlag('discipleTalent', 'bloodline-awakening'), fx.setFlag('discipleRealm', 1), fx.setFlag('discipleBloodlineHeir', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addTechnique('bloodline-inheritance'), fx.addKarma(20), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-accept-5-decline', text: '令其自入宗门，不破族规', wheelLabel: '令其自入宗门', weight: 25, effects: [fx.addKarma(5), fx.addReputation(3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'dc-accept-6',
    title: '收徒机缘·晚年收徒',
    description: '修途漫漫，你已寿元无多，膝下却无传人承继衣钵。游历途中遇一卖身葬父的少年，眉宇间有几分当年自己的影子，心生不忍与惺惺相惜。',
    category: 'special',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.lacksFlag('hasDisciple'), cond.ageAtLeast(800)],
    results: [
      makeResult({ id: 'dc-accept-6-final', text: '收为关门弟子，传毕生所学', wheelLabel: '关门弟子', weight: 65, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'late-life'), fx.setFlag('discipleRealm', 1), fx.setFlag('discipleFinalDisciple', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addKarma(20), fx.addReputation(15), fx.changeCultivationProgress(40), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'dc-accept-6-partial', text: '仅传基础功法，留底牌不授', wheelLabel: '留底不授', weight: 35, effects: [fx.setFlag('hasDisciple', true), fx.setFlag('discipleOrigin', 'late-life'), fx.setFlag('discipleRealm', 1), fx.setFlag('discipleFinalDisciple', true), fx.addTitle('master'), fx.addTrait('has-disciple'), fx.addKarma(8), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-accept-6-fund', text: '赠灵石助其安葬，不收为徒', wheelLabel: '赠银助葬', weight: 25, effects: [fx.spendSpiritStones(200), fx.addKarma(15), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 弟子修炼日常 (5 个) ===
  makeEvent({
    id: 'dc-daily-1',
    title: '弟子日常·晨昏课业',
    description: '弟子入道门已数载，每日晨昏勤修不辍。今日你于洞府中观其打坐，气海中灵气运转渐入佳境，却也显出功法中几处滞碍之处。',
    category: 'special',
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasDisciple')],
    results: [
      makeResult({ id: 'dc-daily-1-guide', text: '亲自指点迷津，化滞为通', wheelLabel: '亲自指点', weight: 70, effects: [fx.setFlag('discipleRealm', 1), fx.changeCultivationProgress(15), fx.addReputation(3), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-daily-1-lect', text: '召集众弟子开讲道法', wheelLabel: '开讲道法', weight: 50, effects: [fx.changeCultivationProgress(20), fx.addReputation(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-daily-1-pill', text: '赐突破丹助其加速', wheelLabel: '赐丹助修', weight: 35, conditions: [cond.hasPillCount(1)], effects: [fx.addPill('breakthrough-pill'), fx.setFlag('discipleRealm', 1), fx.changeCultivationProgress(25), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-daily-1-self', text: '令其自悟，不干预修行', wheelLabel: '令其自悟', weight: 40, effects: [fx.changeCultivationProgress(8), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'dc-daily-2',
    title: '弟子日常·师徒切磋',
    description: '弟子功法小成，跃跃欲试，请你与之切磋印证。你以三分力相试，却发现弟子已能接下数招，进境之速令你欣慰。',
    category: 'combat',
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasDisciple')],
    results: [
      makeResult({ id: 'dc-daily-2-win', text: '点到为止，胜而不伤', wheelLabel: '点到为止', weight: 65, effects: [fx.changeCultivationProgress(15), fx.addReputation(3), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-daily-2-tie', text: '旗鼓相当，互相启发', wheelLabel: '互相启发', weight: 50, effects: [fx.changeCultivationProgress(25), fx.addReputation(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-daily-2-lose', text: '弟子青出于蓝，胜你半招', wheelLabel: '青出于蓝', weight: 25, effects: [fx.addTitle('proud-master'), fx.addReputation(15), fx.changeCultivationProgress(35), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-daily-2-hurt', text: '弟子失手，伤及要害', wheelLabel: '失手受伤', weight: 15, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(5), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'dc-daily-3',
    title: '弟子日常·弟子献物',
    description: '弟子下山历练归来，双手捧一物献于你面前，言说是途中机缘所得，特来孝敬师长。',
    category: 'special',
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasDisciple')],
    results: [
      makeResult({ id: 'dc-daily-3-accept', text: '欣然收下，赐弟子丹药回礼', wheelLabel: '欣然收下', weight: 60, effects: [fx.addArtifact({ artifact: { id: 'disciple-gift-art', name: '弟子孝敬之物', grade: 'spirit', years: 800, skills: ['灵力'] } }), fx.addPill('recovery-pill'), fx.addKarma(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-daily-3-return', text: '令弟子自用，不夺其机缘', wheelLabel: '令其自用', weight: 50, effects: [fx.addKarma(10), fx.addReputation(5), fx.setFlag('discipleRealm', 1), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-daily-3-stones', text: '弟子献灵石数千', wheelLabel: '献灵石', weight: 40, effects: [fx.addSpiritStones(1500), fx.addKarma(3), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-daily-3-suspicious', text: '细看竟是不祥之物', wheelLabel: '不祥之物', weight: 18, effects: [fx.setFlag('heart-demon-risk', true), fx.addKarma(-8), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dc-daily-4',
    title: '弟子天赋觉醒·灵根异变',
    description: '弟子闭关数月，忽有一日洞府灵气狂涌，天现异象。出关时弟子周身灵光流转，原来其潜藏的天赋终于觉醒，灵根发生了蜕变。',
    category: 'talent',
    oneShot: true,
    realmRange: [3, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcDaily4Awakened')],
    results: [
      makeResult({ id: 'dc-daily-4-sword', text: '剑骨觉醒，传剑道至高心法', wheelLabel: '剑骨觉醒', weight: 50, effects: [fx.setFlag('dcDaily4Awakened', true), fx.setFlag('discipleTalent', 'sword-genius'), fx.setFlag('discipleRealm', 3), fx.addTechnique('sword-supreme-art'), fx.addReputation(20), fx.changeCultivationProgress(40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-daily-4-formation', text: '阵法天赋觉醒，授阵道秘传', wheelLabel: '阵法觉醒', weight: 45, effects: [fx.setFlag('dcDaily4Awakened', true), fx.setFlag('discipleTalent', 'formation-talent'), fx.setFlag('discipleRealm', 3), fx.addTechnique('formation-supreme-art'), fx.addReputation(15), fx.changeCultivationProgress(35), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-daily-4-alchemy', text: '丹道天赋觉醒，传丹道秘方', wheelLabel: '丹道觉醒', weight: 45, effects: [fx.setFlag('dcDaily4Awakened', true), fx.setFlag('discipleTalent', 'alchemy-talent'), fx.setFlag('discipleRealm', 3), fx.addTechnique('alchemy-supreme-art'), fx.addPill('heaven-grade-pill'), fx.changeCultivationProgress(35), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-daily-4-deviation', text: '觉醒失败，险走火入魔', wheelLabel: '险走火入魔', weight: 20, effects: [fx.setFlag('dcDaily4Awakened', true), fx.setFlag('qiDeviation', true), fx.setFlag('discipleRealm', 1), fx.addKarma(-5), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dc-daily-5',
    title: '弟子日常·多徒争宠',
    description: '你先后收了数名弟子，近来为争你的关注与资源，弟子们明争暗斗，门下鸡犬不宁。今日大弟子与二弟子又为一株灵草起了冲突。',
    category: 'special',
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.flagIs('discipleCount', 2)],
    results: [
      makeResult({ id: 'dc-daily-5-fair', text: '按入门先后公平分配', wheelLabel: '公平分配', weight: 60, effects: [fx.addReputation(5), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-daily-5-talent', text: '唯才是举，赏予天赋高者', wheelLabel: '唯才是举', weight: 45, effects: [fx.setFlag('discipleRivalry', true), fx.addKarma(-3), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'dc-daily-5-test', text: '设比试，胜者得之', wheelLabel: '设比试', weight: 40, effects: [fx.setFlag('discipleRivalry', true), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-daily-5-split', text: '一分为二，各赏一半', wheelLabel: '各赏一半', weight: 35, effects: [fx.spendSpiritStones(100), fx.addKarma(5), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 弟子突破 (4 个) ===
  makeEvent({
    id: 'dc-break-1',
    title: '弟子突破·筑基大典',
    description: '弟子修炼数载，灵气渐满，正值筑基之机。筑基乃修途第一道大关，须师尊护法，方能万无一失。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 8],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.flagIs('discipleRealm', 1), cond.lacksFlag('dcBreak1Done')],
    results: [
      makeResult({ id: 'dc-break-1-success', text: '亲自护法，弟子筑基成功', wheelLabel: '筑基成功', weight: 70, effects: [fx.setFlag('dcBreak1Done', true), fx.setFlag('discipleRealm', 2), fx.addReputation(10), fx.addKarma(5), fx.changeCultivationProgress(25), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-break-1-pill', text: '赐筑基丹增加成功率', wheelLabel: '赐筑基丹', weight: 55, conditions: [cond.hasPillCount(1)], effects: [fx.addPill('foundation-pill'), fx.setFlag('dcBreak1Done', true), fx.setFlag('discipleRealm', 2), fx.addReputation(12), fx.addKarma(8), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-break-1-array', text: '布聚灵大阵助其突破', wheelLabel: '布阵助破', weight: 45, effects: [fx.spendSpiritStones(500), fx.setFlag('dcBreak1Done', true), fx.setFlag('discipleRealm', 2), fx.addReputation(8), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-break-1-fail', text: '弟子心境不稳，突破失败', wheelLabel: '突破失败', weight: 20, effects: [fx.setFlag('dcBreak1Done', true), fx.setFlag('discipleRealm', 1), fx.addKarma(-3), fx.changeCultivationProgress(5), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  makeEvent({
    id: 'dc-break-2',
    title: '弟子突破·金丹之劫',
    description: '弟子筑基圆满，欲结金丹。然结丹需渡心劫，心魔作祟时若有差池，轻则修为尽毁，重则走火入魔。师尊护持至关重要。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.flagIs('discipleRealm', 2), cond.lacksFlag('dcBreak2Done')],
    results: [
      makeResult({ id: 'dc-break-2-guard', text: '以神识护持，渡心劫成功', wheelLabel: '护持渡劫', weight: 65, effects: [fx.setFlag('dcBreak2Done', true), fx.setFlag('discipleRealm', 3), fx.addReputation(15), fx.addKarma(10), fx.changeCultivationProgress(35), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-break-2-pill', text: '赐凝丹丹稳固根基', wheelLabel: '赐凝丹丹', weight: 50, conditions: [cond.hasPillCount(1)], effects: [fx.addPill('core-formation-pill'), fx.setFlag('dcBreak2Done', true), fx.setFlag('discipleRealm', 3), fx.addReputation(18), fx.addKarma(12), fx.changeCultivationProgress(45), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-break-2-self', text: '令弟子自行渡劫，磨砺道心', wheelLabel: '令其自渡', weight: 30, effects: [fx.setFlag('dcBreak2Done', true), fx.setFlag('discipleRealm', 3), fx.addReputation(10), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-break-2-deviation', text: '心魔入侵，弟子走火入魔', wheelLabel: '走火入魔', weight: 18, effects: [fx.setFlag('dcBreak2Done', true), fx.setFlag('discipleRealm', 2), fx.setFlag('discipleDeviation', true), fx.addKarma(-15), fx.changeCultivationProgress(-10), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dc-break-3',
    title: '弟子突破·元婴天劫',
    description: '弟子结丹大成，欲碎丹成婴。元婴之劫引来九天雷罚，雷劫之下稍有不慎便形神俱灭。你必须全力护持，方能保弟子周全。',
    category: 'special',
    oneShot: true,
    realmRange: [5, 10],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.flagIs('discipleRealm', 3), cond.lacksFlag('dcBreak3Done')],
    results: [
      makeResult({ id: 'dc-break-3-protect', text: '亲自挡下三道天雷', wheelLabel: '挡雷护徒', weight: 55, effects: [fx.setFlag('dcBreak3Done', true), fx.setFlag('discipleRealm', 4), fx.setFlag('injured', true), fx.addReputation(25), fx.addKarma(20), fx.addLifespan(20), fx.changeCultivationProgress(60), fx.advanceHumanTime(4)], riskLevel: 'normal' }),
      makeResult({ id: 'dc-break-3-array', text: '布九霄避雷阵助渡', wheelLabel: '布避雷阵', weight: 45, effects: [fx.spendSpiritStones(2000), fx.setFlag('dcBreak3Done', true), fx.setFlag('discipleRealm', 4), fx.addReputation(20), fx.addKarma(15), fx.changeCultivationProgress(50), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-break-3-artifact', text: '借法宝替弟子挡劫', wheelLabel: '借宝挡劫', weight: 35, effects: [fx.setFlag('dcBreak3Done', true), fx.setFlag('discipleRealm', 4), fx.addReputation(18), fx.addKarma(15), fx.changeCultivationProgress(45), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-break-3-death', text: '雷劫过强，弟子陨落', wheelLabel: '弟子陨落', weight: 20, effects: [fx.setFlag('dcBreak3Done', true), fx.setFlag('discipleDeceased', true), fx.clearFlag('hasDisciple'), fx.addKarma(-25), fx.addTrait('grief'), fx.changeCultivationProgress(-20), fx.advanceHumanTime(4)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dc-break-4',
    title: '弟子突破·走火危救',
    description: '弟子贪功冒进，强行冲击瓶颈，竟致走火入魔，元神剧烈动荡，命在顷刻。你必须当机立断，方能救其性命。',
    category: 'special',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.flagIs('discipleDeviation', true), cond.lacksFlag('dcBreak4Done')],
    results: [
      makeResult({ id: 'dc-break-4-save', text: '耗半生修为强行稳其元神', wheelLabel: '稳其元神', weight: 60, effects: [fx.setFlag('dcBreak4Done', true), fx.clearFlag('discipleDeviation'), fx.changeCultivationProgress(-30), fx.addReputation(15), fx.addKarma(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-break-4-pill', text: '以续命丹吊其性命', wheelLabel: '续命丹', weight: 50, conditions: [cond.hasPillCount(1)], effects: [fx.addPill('life-continuing-pill'), fx.setFlag('dcBreak4Done', true), fx.clearFlag('discipleDeviation'), fx.addKarma(15), fx.addReputation(10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-break-4-sacrifice', text: '舍己为徒，渡精血续命', wheelLabel: '舍己渡血', weight: 25, effects: [fx.setFlag('dcBreak4Done', true), fx.clearFlag('discipleDeviation'), fx.addLifespan(-100), fx.setFlag('severelyInjured', true), fx.addKarma(35), fx.addReputation(30), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'dc-break-4-die', text: '救之不及，弟子元神溃散', wheelLabel: '元神溃散', weight: 15, effects: [fx.setFlag('dcBreak4Done', true), fx.setFlag('discipleDeceased', true), fx.clearFlag('hasDisciple'), fx.clearFlag('discipleDeviation'), fx.addKarma(-20), fx.addTrait('grief'), fx.changeCultivationProgress(-15), fx.advanceHumanTime(3)], riskLevel: 'deadly' }),
      makeResult({ id: 'dc-break-4-self-die', text: '强行输元过度，自身陨落', wheelLabel: '自身陨落', weight: 8, effects: [fx.setFlag('dcBreak4Done', true), fx.clearFlag('discipleDeviation'), fx.death('为救走火入魔的弟子耗尽元神')], riskLevel: 'deadly' }),
    ],
  }),

  // === 弟子闯祸 (3 个) ===
  makeEvent({
    id: 'dc-trouble-1',
    title: '弟子闯祸·结怨邻宗',
    description: '弟子下山历练时，与邻宗弟子发生口角，一时冲动重伤对方数人，其中一人竟是邻宗宗主之子。邻宗宗主亲至问罪，要你交出弟子。',
    category: 'combat',
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple')],
    results: [
      makeResult({ id: 'dc-trouble-1-protect', text: '护短到底，与邻宗开战', wheelLabel: '护短开战', weight: 50, effects: [fx.setFlag('hasEnemy', true), fx.setFlag('sect-war', true), fx.addKarma(-10), fx.addReputation(-5), fx.changeCultivationProgress(10), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'dc-trouble-1-compensate', text: '赔礼赔丹，平息事端', wheelLabel: '赔礼平事', weight: 60, effects: [fx.spendSpiritStones(800), fx.addPill('recovery-pill'), fx.addKarma(5), fx.addReputation(3), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-trouble-1-punish', text: '当众杖责弟子以谢罪', wheelLabel: '杖责谢罪', weight: 40, effects: [fx.setFlag('discipleResent', true), fx.addKarma(-3), fx.addReputation(8), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-trouble-1-handover', text: '交出弟子，息事宁人', wheelLabel: '交出弟子', weight: 15, effects: [fx.clearFlag('hasDisciple'), fx.setFlag('discipleHandedOver', true), fx.addKarma(-30), fx.addReputation(-20), fx.addTrait('ruthless'), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dc-trouble-2',
    title: '弟子闯祸·盗取重宝',
    description: '弟子竟趁夜潜入宗门藏宝阁，盗取了一件镇宗之宝欲私下出售换灵石。事败被擒，宗门长老押至你面前，要你给个交代。',
    category: 'karma',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcTrouble2Done')],
    results: [
      makeResult({ id: 'dc-trouble-2-redeem', text: '倾家荡产赎回弟子', wheelLabel: '赎回弟子', weight: 50, effects: [fx.setFlag('dcTrouble2Done', true), fx.spendSpiritStones(3000), fx.addKarma(10), fx.addReputation(-5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-trouble-2-return', text: '令弟子归还宝物，亲向宗门请罪', wheelLabel: '归还请罪', weight: 55, effects: [fx.setFlag('dcTrouble2Done', true), fx.addArtifact({ artifact: { id: 'sect-treasure', name: '镇宗之宝', grade: 'treasure', years: 5000, skills: ['护体'] } }), fx.addKarma(15), fx.addReputation(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-trouble-2-punish', text: '依宗规废其修为逐出', wheelLabel: '废修逐出', weight: 30, effects: [fx.setFlag('dcTrouble2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleExpelled', true), fx.addKarma(-10), fx.addReputation(5), fx.addTrait('ruthless'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-trouble-2-flee', text: '携弟子叛出宗门', wheelLabel: '叛出宗门', weight: 15, effects: [fx.setFlag('dcTrouble2Done', true), fx.setStoryBranch(3), fx.setFaction({ faction: 'wild' }), fx.addKarma(-20), fx.addReputation(-30), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dc-trouble-3',
    title: '弟子求救·弟子被掳',
    description: '一封血书传讯破空而来，竟是弟子的求救信。信中言道被邪修掳走，囚于魔渊深处，限你三日内携重宝往赎，否则将弟子炼化为血丹。',
    category: 'combat',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcTrouble3Done')],
    results: [
      makeResult({ id: 'dc-trouble-3-rescue', text: '单刀赴会，强行救徒', wheelLabel: '单刀救徒', weight: 55, effects: [fx.setFlag('dcTrouble3Done', true), fx.setFlag('injured', true), fx.addKarma(25), fx.addReputation(20), fx.addTrait('rescuer'), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
      makeResult({ id: 'dc-trouble-3-ransom', text: '携宝赎人，破财消灾', wheelLabel: '携宝赎人', weight: 50, effects: [fx.setFlag('dcTrouble3Done', true), fx.spendSpiritStones(2000), fx.addArtifact({ artifact: { id: 'ransom-art', name: '赎徒之宝', grade: 'treasure', years: 3000, skills: ['灵力'] } }), fx.addKarma(10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-trouble-3-ally', text: '召集道友同往救援', wheelLabel: '召集道友', weight: 40, effects: [fx.setFlag('dcTrouble3Done', true), fx.spendSpiritStones(500), fx.addKarma(20), fx.addReputation(15), fx.changeCultivationProgress(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-trouble-3-abandon', text: '弟子命途如此，弃之不顾', wheelLabel: '弃之不顾', weight: 15, effects: [fx.setFlag('dcTrouble3Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.addKarma(-40), fx.addReputation(-25), fx.addTrait('cold-hearted'), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'dc-trouble-3-self-die', text: '救援失败，反被邪修所害', wheelLabel: '反被所害', weight: 10, effects: [fx.setFlag('dcTrouble3Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.death('救援被掳弟子时为邪修所害')], riskLevel: 'deadly' }),
    ],
  }),

  // === 弟子背叛 (3 个) ===
  makeEvent({
    id: 'dc-betray-1',
    title: '弟子背叛·盗经叛逃',
    description: '一夜之间，弟子不告而别，藏经阁中你最珍贵的本命功法玉简不翼而飞。追踪之下，弟子已逃至他宗，将功法献于他人以求庇护。',
    category: 'karma',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcBetray1Done')],
    results: [
      makeResult({ id: 'dc-betray-1-hunt', text: '万里追杀，夺回功法', wheelLabel: '万里追杀', weight: 55, effects: [fx.setFlag('dcBetray1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.addTechnique('master-secret-art'), fx.addKarma(-10), fx.addReputation(10), fx.addTrait('ruthless'), fx.changeCultivationProgress(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-betray-1-war', text: '率宗门讨伐庇护之宗', wheelLabel: '讨伐敌宗', weight: 40, effects: [fx.setFlag('dcBetray1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.setFlag('sect-war', true), fx.addKarma(-15), fx.addReputation(5), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'dc-betray-1-disown', text: '登报断绝师徒关系', wheelLabel: '断绝关系', weight: 45, effects: [fx.setFlag('dcBetray1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.addKarma(-5), fx.addReputation(-5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-betray-1-self-blame', text: '自责识人不明，闭关反省', wheelLabel: '闭关反省', weight: 30, effects: [fx.setFlag('dcBetray1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.addKarma(5), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'dc-betray-2',
    title: '弟子背叛·投魔反戈',
    description: '弟子暗中修炼魔功，被正道察觉后索性投了魔门。如今竟率魔修大军反戈一击，围攻你的洞府，要夺你的本命法宝与一身修为。',
    category: 'combat',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcBetray2Done')],
    results: [
      makeResult({ id: 'dc-betray-2-fight', text: '以一敌众，力战叛徒', wheelLabel: '力战叛徒', weight: 50, effects: [fx.setFlag('dcBetray2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.setFlag('injured', true), fx.addKarma(10), fx.addReputation(20), fx.addTrait('iron-will'), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
      makeResult({ id: 'dc-betray-2-clear', text: '清理门户，亲手了结', wheelLabel: '清理门户', weight: 45, effects: [fx.setFlag('dcBetray2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.addKarma(-15), fx.addReputation(15), fx.addTrait('ruthless'), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-betray-2-call', text: '召宗门长老联手围剿', wheelLabel: '联手围剿', weight: 55, effects: [fx.setFlag('dcBetray2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.addKarma(5), fx.addReputation(10), fx.changeCultivationProgress(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-betray-2-die', text: '寡不敌众，陨于叛徒之手', wheelLabel: '陨于叛徒', weight: 12, effects: [fx.setFlag('dcBetray2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.death('被投靠魔门的弟子率众围杀')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dc-betray-3',
    title: '弟子背叛·鸩师夺位',
    description: '弟子趁你闭关冲关之际，竟在你的灵茶之中下了慢性鸩毒。你察觉时丹田灵气已涣散，弟子持剑立于洞府门外，冷言要夺你宗主之位。',
    category: 'karma',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcBetray3Done')],
    results: [
      makeResult({ id: 'dc-betray-3-counter', text: '强压鸩毒，反杀逆徒', wheelLabel: '反杀逆徒', weight: 45, effects: [fx.setFlag('dcBetray3Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.setFlag('severelyInjured', true), fx.addKarma(5), fx.addReputation(15), fx.addTrait('iron-will'), fx.changeCultivationProgress(-20), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'dc-betray-3-detox', text: '先服解毒丹稳住伤势再战', wheelLabel: '解毒再战', weight: 40, conditions: [cond.hasPillCount(1)], effects: [fx.addPill('detox-pill'), fx.restoreHealth({ clearPoison: true }), fx.setFlag('dcBetray3Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.addKarma(8), fx.addReputation(12), fx.changeCultivationProgress(-10), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-betray-3-flee', text: '伤重不敌，远遁疗伤', wheelLabel: '远遁疗伤', weight: 30, effects: [fx.setFlag('dcBetray3Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.setFlag('severelyInjured', true), fx.setFaction({ faction: 'wild' }), fx.addKarma(-5), fx.addReputation(-15), fx.changeCultivationProgress(-40), fx.advanceHumanTime(5)], riskLevel: 'risky' }),
      makeResult({ id: 'dc-betray-3-die', text: '鸩毒攻心，陨于逆徒之手', wheelLabel: '鸩毒殒命', weight: 20, effects: [fx.setFlag('dcBetray3Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleBetrayed', true), fx.death('被弟子下鸩毒暗害，丹田溃散而亡')], riskLevel: 'deadly' }),
    ],
  }),

  // === 弟子战死 / 弟子死亡 (2 个) ===
  makeEvent({
    id: 'dc-death-1',
    title: '弟子战死·舍身护师',
    description: '与强敌斗法时你力竭不支，强敌一剑直取你心口。千钧一发之际，弟子飞身扑至，以血肉之躯挡下这致命一剑，倒在你的怀中。',
    category: 'combat',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcDeath1Done')],
    results: [
      makeResult({ id: 'dc-death-1-avenge', text: '悲愤爆发，斩杀强敌', wheelLabel: '悲愤斩敌', weight: 55, effects: [fx.setFlag('dcDeath1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.addKarma(20), fx.addReputation(25), fx.addTrait('grief'), fx.addTrait('avenger'), fx.changeCultivationProgress(30), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-death-1-retreat', text: '抱弟子残躯远遁疗伤', wheelLabel: '抱躯远遁', weight: 45, effects: [fx.setFlag('dcDeath1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.setFlag('injured', true), fx.addKarma(15), fx.addReputation(10), fx.addTrait('grief'), fx.changeCultivationProgress(-15), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-death-1-resurrect', text: '誓寻复活之法救弟子', wheelLabel: '誓寻复活', weight: 25, effects: [fx.setFlag('dcDeath1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.setFlag('dcResurrectQuest', true), fx.addTrait('revive-quest'), fx.addTrait('grief'), fx.addKarma(10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-death-1-self-die', text: '强敌追至，与弟子同陨', wheelLabel: '同陨于敌', weight: 12, effects: [fx.setFlag('dcDeath1Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.death('为护弟子遗体不弃，被强敌追杀陨落')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dc-death-2',
    title: '弟子战死·正邪大战',
    description: '正邪大战爆发，弟子奉命率一脉弟子驻守前线。血战七日七夜后，援军赶到时，只见遍地尸骸，弟子立于残旗之下，气绝而亡，手中仍紧握你赐的护身玉符。',
    category: 'combat',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcDeath2Done')],
    results: [
      makeResult({ id: 'dc-death-2-mourn', text: '扶棺归山，厚葬弟子', wheelLabel: '扶棺归山', weight: 60, effects: [fx.setFlag('dcDeath2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.addKarma(15), fx.addReputation(20), fx.addTrait('grief'), fx.addTitle('mournful-master'), fx.changeCultivationProgress(20), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-death-2-avenge', text: '率残部反攻，为弟子报仇', wheelLabel: '反攻报仇', weight: 45, effects: [fx.setFlag('dcDeath2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.setFlag('injured', true), fx.addKarma(20), fx.addReputation(30), fx.addTrait('avenger'), fx.changeCultivationProgress(35), fx.advanceHumanTime(5)], riskLevel: 'normal' }),
      makeResult({ id: 'dc-death-2-inherit', text: '整理弟子遗物，承其遗志', wheelLabel: '承其遗志', weight: 40, effects: [fx.setFlag('dcDeath2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.addArtifact({ artifact: { id: 'disciple-relic', name: '弟子遗物玉符', grade: 'treasure', years: 2000, skills: ['护体'] } }), fx.addKarma(10), fx.addTrait('grief'), fx.changeCultivationProgress(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-death-2-collapse', text: '悲痛欲绝，道心崩塌', wheelLabel: '道心崩塌', weight: 18, effects: [fx.setFlag('dcDeath2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.setFlag('heart-demon-risk', true), fx.addKarma(-10), fx.addTrait('grief'), fx.changeCultivationProgress(-30), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
    ],
  }),

  // === 弟子出师 (2 个) ===
  makeEvent({
    id: 'dc-grad-1',
    title: '弟子出师·自立宗门',
    description: '弟子功法大成，已是金丹后期修为。一日跪于你面前，言道欲下山开宗立派，承继师门衣钵，发扬光大。此乃修途喜事，亦关乎宗门兴衰。',
    category: 'special',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.flagIs('discipleRealm', 3), cond.lacksFlag('dcGrad1Done')],
    results: [
      makeResult({ id: 'dc-grad-1-bless', text: '厚赐法宝，欢送下山立宗', wheelLabel: '欢送立宗', weight: 60, effects: [fx.setFlag('dcGrad1Done', true), fx.setFlag('discipleGraduated', true), fx.setFlag('discipleFoundSect', true), fx.clearFlag('hasDisciple'), fx.addArtifact({ artifact: { id: 'founding-token', name: '开宗玉令', grade: 'spirit', years: 1000, skills: ['灵力'] } }), fx.addKarma(25), fx.addReputation(30), fx.addTitle('proud-master'), fx.changeCultivationProgress(40), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-grad-1-fund', text: '赠灵石万数资助开宗', wheelLabel: '赠石资助', weight: 50, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.setFlag('dcGrad1Done', true), fx.setFlag('discipleGraduated', true), fx.setFlag('discipleFoundSect', true), fx.clearFlag('hasDisciple'), fx.addKarma(30), fx.addReputation(35), fx.addTitle('proud-master'), fx.changeCultivationProgress(50), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-grad-1-stay', text: '挽留弟子共掌本宗', wheelLabel: '挽留共掌', weight: 35, effects: [fx.setFlag('dcGrad1Done', true), fx.setFlag('discipleCoMaster', true), fx.addKarma(10), fx.addReputation(15), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-grad-1-block', text: '以道行尚浅为由阻拦', wheelLabel: '阻拦下山', weight: 20, effects: [fx.setFlag('dcGrad1Done', true), fx.setFlag('discipleResent', true), fx.addKarma(-10), fx.addReputation(-5), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'dc-grad-2',
    title: '弟子出师·他宗延请',
    description: '邻宗闻你弟子功法大成，特派使者携重礼前来，欲延请弟子为客卿长老，许以厚禄与大权。弟子踌躇未决，来请你示下。',
    category: 'sect',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcGrad2Done')],
    results: [
      makeResult({ id: 'dc-grad-2-allow', text: '允其出师，赴邻宗任长老', wheelLabel: '允其赴任', weight: 55, effects: [fx.setFlag('dcGrad2Done', true), fx.setFlag('discipleGraduated', true), fx.setFlag('discipleElderElsewhere', true), fx.clearFlag('hasDisciple'), fx.addSpiritStones(2000), fx.addKarma(15), fx.addReputation(20), fx.addTitle('proud-master'), fx.changeCultivationProgress(30), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-grad-2-decline', text: '代为婉拒，留弟子于门下', wheelLabel: '代为婉拒', weight: 45, effects: [fx.setFlag('dcGrad2Done', true), fx.addKarma(5), fx.addReputation(8), fx.setFlag('discipleResent', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-grad-2-ally', text: '以弟子为纽带结两宗之好', wheelLabel: '结两宗好', weight: 40, effects: [fx.setFlag('dcGrad2Done', true), fx.setFlag('discipleGraduated', true), fx.setFlag('discipleElderElsewhere', true), fx.setFlag('sect-alliance', true), fx.clearFlag('hasDisciple'), fx.addSpiritStones(3000), fx.addKarma(20), fx.addReputation(25), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-grad-2-self', text: '强留弟子，断其前程', wheelLabel: '强留断程', weight: 15, effects: [fx.setFlag('dcGrad2Done', true), fx.setFlag('discipleResent', true), fx.addKarma(-15), fx.addReputation(-10), fx.advanceHumanTime(2)], riskLevel: 'normal' }),
    ],
  }),

  // === 弟子情缘 (2 个) ===
  makeEvent({
    id: 'dc-romance-1',
    title: '弟子情缘·佳偶天成',
    description: '弟子下山历练，与一位邻宗弟子相识相知，渐生情愫。二人携来拜见，恳请你允其结为道侣，共修大道。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcRomance1Done')],
    results: [
      makeResult({ id: 'dc-romance-1-bless', text: '主婚证盟，厚赐道侣之礼', wheelLabel: '主婚证盟', weight: 60, effects: [fx.setFlag('dcRomance1Done', true), fx.setFlag('discipleMarried', true), fx.setFlag('sect-alliance', true), fx.addArtifact({ artifact: { id: 'wedding-gift', name: '道侣贺礼', grade: 'treasure', years: 2000, skills: ['灵力'] } }), fx.addKarma(20), fx.addReputation(20), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-romance-1-allow', text: '允其自行婚配，不办大典', wheelLabel: '允其自配', weight: 45, effects: [fx.setFlag('dcRomance1Done', true), fx.setFlag('discipleMarried', true), fx.addKarma(10), fx.addReputation(8), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-romance-1-test', text: '设考验试对方心性', wheelLabel: '设考验试', weight: 35, effects: [fx.setFlag('dcRomance1Done', true), fx.addKarma(5), fx.addReputation(5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-romance-1-forbid', text: '以道心未固为由棒打鸳鸯', wheelLabel: '棒打鸳鸯', weight: 20, effects: [fx.setFlag('dcRomance1Done', true), fx.setFlag('discipleResent', true), fx.addKarma(-10), fx.addReputation(-5), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'dc-romance-2',
    title: '弟子情缘·师徒反目',
    description: '弟子竟对一位魔门圣女动了情，公然违背你禁令，私下与其幽会。你震怒之下欲拆散二人，弟子却以命相胁，言道宁负师恩不负佳人。',
    category: 'romance',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcRomance2Done')],
    results: [
      makeResult({ id: 'dc-romance-2-accept', text: '忍痛成全，师徒情义犹在', wheelLabel: '忍痛成全', weight: 40, effects: [fx.setFlag('dcRomance2Done', true), fx.setFlag('discipleMarried', true), fx.addKarma(15), fx.addReputation(-10), fx.changeCultivationProgress(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-romance-2-persuade', text: '动之以情，劝其回心转意', wheelLabel: '劝其回心', weight: 50, effects: [fx.setFlag('dcRomance2Done', true), fx.addKarma(10), fx.addReputation(5), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'dc-romance-2-expel', text: '逐出师门，断绝关系', wheelLabel: '逐出师门', weight: 35, effects: [fx.setFlag('dcRomance2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleExpelled', true), fx.addKarma(-15), fx.addReputation(5), fx.addTrait('ruthless'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-romance-2-kill', text: '亲手诛杀魔女以绝后患', wheelLabel: '诛杀魔女', weight: 18, effects: [fx.setFlag('dcRomance2Done', true), fx.setFlag('discipleResent', true), fx.setFlag('discipleBetrayed', true), fx.addKarma(-25), fx.addReputation(8), fx.addTrait('ruthless'), fx.changeCultivationProgress(10), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  // === 弟子报恩 (3 个) ===
  makeEvent({
    id: 'dc-repay-1',
    title: '弟子报恩·献上古重宝',
    description: '弟子游历归来，神色郑重捧一古盒跪于你面前。盒中乃其在古修洞府中所得的上古重宝，言道师恩浩荡无以为报，特献此宝以尽孝心。',
    category: 'artifact',
    oneShot: true,
    realmRange: [4, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcRepay1Done')],
    results: [
      makeResult({ id: 'dc-repay-1-accept', text: '欣然收下，赐弟子秘法', wheelLabel: '欣然收下', weight: 60, effects: [fx.setFlag('dcRepay1Done', true), fx.addArtifact({ artifact: { id: 'ancient-disciple-gift', name: '弟子所献古宝', grade: 'treasure', years: 8000, skills: ['灵力', '护体'] } }), fx.addTechnique('ancient-art'), fx.addKarma(10), fx.addReputation(8), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-repay-1-immortal', text: '竟是仙阶法宝，喜出望外', wheelLabel: '仙阶法宝', weight: 25, effects: [fx.setFlag('dcRepay1Done', true), fx.addArtifact({ artifact: { id: 'immortal-disciple-gift', name: '弟子所献仙宝', grade: 'immortal', years: 20000, skills: ['灵力', '护体', '攻伐'] } }), fx.addKarma(15), fx.addReputation(15), fx.addLifespan(20), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-repay-1-return', text: '令弟子自用，不夺其机缘', wheelLabel: '令其自用', weight: 40, effects: [fx.setFlag('dcRepay1Done', true), fx.addKarma(15), fx.addReputation(10), fx.setFlag('discipleRealm', 4), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'dc-repay-1-cursed', text: '细看竟附有诅咒', wheelLabel: '附有诅咒', weight: 12, effects: [fx.setFlag('dcRepay1Done', true), fx.setFlag('heart-demon-risk', true), fx.addKarma(-10), fx.changeCultivationProgress(-15), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'dc-repay-2',
    title: '弟子报恩·危难救师',
    description: '你渡劫失败身受重伤，强敌环伺命悬一线。危急时刻，弟子率众人破空而至，力战群敌将你救出重围，背你远遁疗伤。',
    category: 'combat',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.lacksFlag('dcRepay2Done')],
    results: [
      makeResult({ id: 'dc-repay-2-saved', text: '弟子背你远遁，悉心照料', wheelLabel: '悉心照料', weight: 60, effects: [fx.setFlag('dcRepay2Done', true), fx.restoreHealth({ clearSevere: true }), fx.addKarma(20), fx.addReputation(15), fx.addTrait('grateful'), fx.changeCultivationProgress(20), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-repay-2-pill', text: '弟子献续命丹吊你性命', wheelLabel: '献丹吊命', weight: 50, effects: [fx.setFlag('dcRepay2Done', true), fx.addPill('life-continuing-pill'), fx.restoreHealth({ clearSevere: true, clearPoison: true }), fx.addKarma(25), fx.addReputation(20), fx.addLifespan(30), fx.changeCultivationProgress(15), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-repay-2-avenge', text: '弟子当即返身为你报仇', wheelLabel: '返身报仇', weight: 35, effects: [fx.setFlag('dcRepay2Done', true), fx.restoreHealth({ clearSevere: true }), fx.addKarma(15), fx.addReputation(25), fx.addTrait('avenger'), fx.changeCultivationProgress(10), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'dc-repay-2-disciple-die', text: '弟子为救你力竭而亡', wheelLabel: '力竭而亡', weight: 15, effects: [fx.setFlag('dcRepay2Done', true), fx.clearFlag('hasDisciple'), fx.setFlag('discipleDeceased', true), fx.restoreHealth({ clearSevere: true }), fx.addKarma(30), fx.addReputation(30), fx.addTrait('grief'), fx.changeCultivationProgress(-10), fx.advanceHumanTime(4)], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'dc-repay-3',
    title: '弟子传承·飞升前传道',
    description: '弟子渡劫飞升在即，临行前回山叩别。言道此去仙途漫漫，恐难再返凡尘，愿将毕生所悟与一身机缘尽数传于师尊，以报栽培之恩。',
    category: 'special',
    oneShot: true,
    realmRange: [6, 10],
    triggerConditions: [cond.hasFlag('hasDisciple'), cond.flagIs('discipleRealm', 7), cond.lacksFlag('dcRepay3Done')],
    results: [
      makeResult({ id: 'dc-repay-3-inherit', text: '受弟子毕生所悟，道行大进', wheelLabel: '道行大进', weight: 55, effects: [fx.setFlag('dcRepay3Done', true), fx.setFlag('discipleAscended', true), fx.clearFlag('hasDisciple'), fx.addTechnique('ascension-insight'), fx.addLifespan(100), fx.addKarma(30), fx.addReputation(50), fx.addTitle('master-of-immortal'), fx.changeCultivationProgress(120), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'dc-repay-3-immortal', text: '弟子留仙阶法宝相赠', wheelLabel: '仙宝相赠', weight: 40, effects: [fx.setFlag('dcRepay3Done', true), fx.setFlag('discipleAscended', true), fx.clearFlag('hasDisciple'), fx.addArtifact({ artifact: { id: 'ascension-relic', name: '飞升遗宝', grade: 'immortal', years: 30000, skills: ['灵力', '护体', '飞升'] } }), fx.addLifespan(60), fx.addKarma(25), fx.addReputation(40), fx.changeCultivationProgress(80), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'dc-repay-3-lineage', text: '立弟子为传承道统衣钵', wheelLabel: '立衣钵传', weight: 45, effects: [fx.setFlag('dcRepay3Done', true), fx.setFlag('discipleAscended', true), fx.clearFlag('hasDisciple'), fx.setFlag('lineageInherited', true), fx.addTitle('lineage-ancestor'), fx.addKarma(35), fx.addReputation(60), fx.addLifespan(80), fx.changeCultivationProgress(100), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'dc-repay-3-decline', text: '以道各有道婉拒传承', wheelLabel: '婉拒传承', weight: 20, effects: [fx.setFlag('dcRepay3Done', true), fx.setFlag('discipleAscended', true), fx.clearFlag('hasDisciple'), fx.addKarma(20), fx.addReputation(20), fx.changeCultivationProgress(40), fx.advanceHumanTime(5)] }),
    ],
  }),
];
