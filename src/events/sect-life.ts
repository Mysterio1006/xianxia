// src/events/sect-life.ts
// 宗门日常事件

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const SECT_LIFE_EVENTS: GameEvent[] = [
  // === 早课晚课 ===
  makeEvent({
    id: 'sl-morning-lesson-1',
    requiredBranch: 1,
    title: '晨钟早课',
    description: '晨钟响起，弟子齐聚大殿诵经打坐，开启一日修行。',
    category: 'sect',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'sl-morning-lesson-1-quiet', text: '静心诵经，气海渐稳', wheelLabel: '静心诵经', weight: 80, effects: [fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-morning-lesson-1-epiphany', text: '经文一句直抵心境，豁然开朗', wheelLabel: '豁然开朗', weight: 25, effects: [fx.changeCultivationProgress(25), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-morning-lesson-1-drowsy', text: '困意袭来，打瞌睡被罚抄经', wheelLabel: '打瞌睡被罚', weight: 30, effects: [fx.changeCultivationProgress(2), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-morning-lesson-1-righteous', text: '正道长老亲授心法，金光护体', wheelLabel: '正道心法', weight: 35, conditions: [cond.storyBranchIs(1)], effects: [fx.changeCultivationProgress(20), fx.addReputation(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-morning-lesson-1-demonic', text: '魔道长老传血煞诀，气血翻涌', wheelLabel: '血煞诀', weight: 35, conditions: [cond.storyBranchIs(2)], effects: [fx.changeCultivationProgress(22), fx.addKarma(-5), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sl-evening-lesson-1',
    requiredBranch: 1,
    title: '晚课悟道',
    description: '夜幕降临，晚课上弟子们就日间修行所悟互相印证。',
    category: 'sect',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'sl-evening-lesson-1-share', text: '与师兄弟论道，互相启发', wheelLabel: '论道启发', weight: 70, effects: [fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-evening-lesson-1-deep', text: '夜深独坐，于星月下顿悟一丝道韵', wheelLabel: '夜深顿悟', weight: 25, effects: [fx.changeCultivationProgress(30), fx.addLifespan(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-evening-lesson-1-argue', text: '与同门因道法分歧起争执', wheelLabel: '道法争执', weight: 25, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-evening-lesson-1-night-patrol', text: '主动请缨夜巡，遇山魅', wheelLabel: '夜巡除魅', weight: 20, effects: [fx.changeCultivationProgress(15), fx.addSpiritStones(30), fx.addReputation(3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sl-sparring-1',
    requiredBranch: 1,
    title: '师兄弟切磋',
    description: '修行之余，师兄弟相约于演武场切磋，以武证道，互相印证所学。',
    category: 'combat',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'sl-sparring-1-even', text: '与师兄势均力敌，酣战百招', wheelLabel: '势均力敌', weight: 60, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-sparring-1-win', text: '巧妙破去师兄招式，险胜一筹', wheelLabel: '险胜一筹', weight: 30, effects: [fx.changeCultivationProgress(25), fx.addReputation(8), fx.addSpiritStones(50), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-sparring-1-lose', text: '被师姐一招击败，受益良多', wheelLabel: '一招败北', weight: 30, effects: [fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-sparring-1-injured', text: '一时失手，被师弟所伤', wheelLabel: '失手受伤', weight: 20, effects: [fx.setFlag('injured', true), fx.changeCultivationProgress(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-sparring-1-enlighten', text: '切磋中顿悟招式真意', wheelLabel: '切磋顿悟', weight: 12, effects: [fx.changeCultivationProgress(40), fx.addTechnique('combat-insight'), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sl-patrol-1',
    requiredBranch: 1,
    title: '巡山护道',
    description: '与同门结伴巡山，查探灵脉异动与外敌潜入。',
    category: 'sect',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-patrol-1-calm', text: '一路风平浪静，按时归山', wheelLabel: '风平浪静', weight: 70, effects: [fx.changeCultivationProgress(8), fx.addSpiritStones(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-patrol-1-spy', text: '发现散修窥探山门，上前盘问', wheelLabel: '盘问散修', weight: 30, effects: [fx.addSpiritStones(50), fx.addReputation(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-patrol-1-beast', text: '途中遭遇三阶妖兽，激战退敌', wheelLabel: '激战退敌', weight: 25, effects: [fx.changeCultivationProgress(20), fx.addHerb('rare-herb'), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'sl-patrol-1-ambush', text: '遭魔修埋伏，同门惨死，孤身逃回', wheelLabel: '魔修埋伏', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.addKarma(-5), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-garden-herb-1',
    requiredBranch: 1,
    title: '灵药园值日',
    description: '今日轮值灵药园，需浇灌灵泉、除草驱虫、记录药龄。',
    category: 'sect',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'sl-garden-herb-1-care', text: '悉心照料，灵药长势喜人', wheelLabel: '悉心照料', weight: 70, effects: [fx.changeCultivationProgress(8), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-garden-herb-1-pocket', text: '偷藏一株过期灵药，神鬼不知', wheelLabel: '偷藏灵药', weight: 25, effects: [fx.addHerb('rare-herb'), fx.addKarma(-8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-garden-herb-1-steal', text: '撞见外门弟子偷药，扭送戒律堂', wheelLabel: '扭送戒律', weight: 20, effects: [fx.addReputation(10), fx.addSpiritStones(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-garden-herb-1-mutate', text: '偶然发现一株灵药变异，献给长老', wheelLabel: '献变异药', weight: 12, effects: [fx.addReputation(20), fx.addSpiritStones(100), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sl-garden-beast-1',
    requiredBranch: 1,
    title: '灵兽园饲养',
    description: '今日值灵兽园，需喂养灵兽、清扫兽舍、记录灵兽状态。',
    category: 'sect',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'sl-garden-beast-1-feed', text: '按时投喂，灵兽温顺', wheelLabel: '按时投喂', weight: 75, effects: [fx.changeCultivationProgress(6), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-garden-beast-1-bond', text: '一只幼兽与你亲近，主动结契', wheelLabel: '幼兽结契', weight: 18, effects: [fx.addArtifact({ artifact: { id: 'young-spirit-beast', name: '幼年灵兽', grade: 'spirit', years: 50, skills: ['灵兽之契'] } }), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-garden-beast-1-bite', text: '喂养时被暴躁灵兽咬伤', wheelLabel: '被灵兽咬伤', weight: 25, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-garden-beast-1-escape', text: '一只灵兽逃出兽舍，师门震怒', wheelLabel: '灵兽逃逸', weight: 15, effects: [fx.setFlag('sect-punishment', true), fx.addReputation(-10), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-alchemy-duty-1',
    requiredBranch: 1,
    title: '丹房值日',
    description: '今日值丹房，需添柴看火、记录丹炉温度、清理丹渣。',
    category: 'sect',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-alchemy-duty-1-help', text: '辅助炼丹，得长老赏一枚丹药', wheelLabel: '辅助炼丹', weight: 65, effects: [fx.addPill('foundation-pill'), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-alchemy-duty-1-learn', text: '偷记长老控火手法，丹道小成', wheelLabel: '偷记丹法', weight: 25, effects: [fx.addTechnique('basic-alchemy'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-alchemy-duty-1-explode', text: '一时失神，丹炉炸裂', wheelLabel: '丹炉炸裂', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('sect-punishment', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-alchemy-duty-1-scrap', text: '清理丹渣时发现一枚废丹，藏起研究', wheelLabel: '藏废丹', weight: 15, effects: [fx.addPill('failed-pill'), fx.addKarma(-3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sl-gate-guard-1',
    requiredBranch: 1,
    title: '山门守卫',
    description: '今日轮值山门，须盘查往来修士、登记拜山之人。',
    category: 'sect',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-gate-guard-1-routine', text: '盘查无误，平顺交班', wheelLabel: '平顺交班', weight: 75, effects: [fx.changeCultivationProgress(6), fx.addSpiritStones(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-gate-guard-1-visitor', text: '一名前辈高人来访，得见礼', wheelLabel: '前辈来访', weight: 20, effects: [fx.addReputation(8), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-gate-guard-1-sneak', text: '察觉有人潜入，奋力拦截', wheelLabel: '奋力拦截', weight: 25, effects: [fx.setFlag('injured', true), fx.addReputation(15), fx.addSpiritStones(80), fx.advanceHumanTime(1)], riskLevel: 'normal' }),
      makeResult({ id: 'sl-gate-guard-1-bribe', text: '富商欲入山求药，赠银以通融', wheelLabel: '收受通融', weight: 18, effects: [fx.addSpiritStones(60), fx.addKarma(-5), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 师门任务 ===
  makeEvent({
    id: 'sl-mission-herb-1',
    requiredBranch: 1,
    title: '采药任务',
    description: '师门发布采药任务，需前往外围山脉采集指定灵药。',
    category: 'sect',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'sl-mission-herb-1-easy', text: '路途顺利，按量采回', wheelLabel: '顺利采回', weight: 70, effects: [fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.addSpiritStones(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-mission-herb-1-extra', text: '意外发现一株珍稀灵药', wheelLabel: '发现珍稀', weight: 20, effects: [fx.addHerb('rare-herb'), fx.addHerb('common-herb'), fx.addSpiritStones(80), fx.addReputation(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-mission-herb-1-beast', text: '采药时遇妖兽守护灵药，力战得手', wheelLabel: '力战得手', weight: 25, effects: [fx.addHerb('rare-herb'), fx.changeCultivationProgress(15), fx.setFlag('injured', true), fx.advanceHumanTime(3)], riskLevel: 'normal' }),
      makeResult({ id: 'sl-mission-herb-1-fail', text: '误入瘴气谷，采药失败而归', wheelLabel: '采药失败', weight: 18, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'sl-mission-escort-1',
    requiredBranch: 1,
    title: '护送任务',
    description: '一位长老托你护送其家眷前往邻城，途中恐有匪类。',
    category: 'sect',
    realmRange: [2, 5],
    results: [
      makeResult({ id: 'sl-mission-escort-1-safe', text: '一路小心，平安送达', wheelLabel: '平安送达', weight: 65, effects: [fx.addSpiritStones(150), fx.addReputation(10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-escort-1-robber', text: '途中遇散修劫道，奋力击退', wheelLabel: '击退劫道', weight: 30, effects: [fx.addSpiritStones(200), fx.addReputation(20), fx.setFlag('injured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-escort-1-traitor', text: '家眷中藏有内奸，险些遇害', wheelLabel: '家眷内奸', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.addReputation(15), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-mission-escort-1-reward', text: '长老重谢，赠你一枚筑基丹', wheelLabel: '长老重谢', weight: 20, effects: [fx.addPill('foundation-pill'), fx.addSpiritStones(100), fx.addReputation(15), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'sl-mission-subjugate-1',
    requiredBranch: 1,
    title: '讨伐任务',
    description: '附近出现一伙邪修为祸，师门派你随队前往讨伐。',
    category: 'sect',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-mission-subjugate-1-win', text: '与同门合力斩杀邪修首领', wheelLabel: '合力斩首', weight: 55, effects: [fx.changeCultivationProgress(40), fx.addSpiritStones(300), fx.addReputation(25), fx.addKarma(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-subjugate-1-capture', text: '生擒邪修，押回宗门审讯', wheelLabel: '生擒邪修', weight: 30, effects: [fx.changeCultivationProgress(35), fx.addSpiritStones(250), fx.addReputation(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-subjugate-1-flee', text: '邪修反击凶猛，同门死伤惨重', wheelLabel: '死伤惨重', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.addReputation(-10), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-mission-subjugate-1-death', text: '陷入邪修阵法，陨落于阵中', wheelLabel: '阵中陨落', weight: 10, effects: [fx.death('陨落于讨伐邪修')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sl-mission-investigate-1',
    requiredBranch: 1,
    title: '调查任务',
    description: '近日山下城镇多起修士失踪，师门派你前往暗查。',
    category: 'sect',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-mission-investigate-1-clue', text: '乔装潜入，找到失踪者线索', wheelLabel: '找到线索', weight: 60, effects: [fx.addSpiritStones(120), fx.addReputation(12), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-investigate-1-cult', text: '查到邪教据点，回报师门围剿', wheelLabel: '回报围剿', weight: 30, effects: [fx.changeCultivationProgress(30), fx.addSpiritStones(200), fx.addReputation(25), fx.addKarma(10), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'sl-mission-investigate-1-discovered', text: '调查时暴露行踪，险被灭口', wheelLabel: '暴露行踪', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-mission-investigate-1-dead', text: '深入虎穴后再无音讯', wheelLabel: '再无音讯', weight: 8, effects: [fx.death('调查失踪修士时遇害')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sl-mission-rescue-1',
    requiredBranch: 1,
    title: '救援任务',
    description: '一名师弟在外历练被困险地，师门命你速去救援。',
    category: 'sect',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-mission-rescue-1-save', text: '及时赶到，救出师弟', wheelLabel: '及时救援', weight: 65, effects: [fx.changeCultivationProgress(30), fx.addReputation(20), fx.addKarma(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-rescue-1-late', text: '赶到时师弟已重伤，勉强带返', wheelLabel: '勉强带返', weight: 25, effects: [fx.setFlag('injured', true), fx.addReputation(8), fx.addKarma(8), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'sl-mission-rescue-1-fall', text: '赶到时师弟已陨，只带回遗物', wheelLabel: '带回遗物', weight: 15, effects: [fx.addKarma(5), fx.addArtifact({ artifact: { id: 'disciple-relic', name: '师弟遗物', grade: 'spirit', years: 200, skills: ['旧主执念'] } }), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'sl-mission-rescue-1-trap', text: '救援竟是陷阱，被困险地', wheelLabel: '救援陷阱', weight: 10, effects: [fx.setFlag('severelyInjured', true), fx.addKarma(-5), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-mission-treasure-1',
    requiredBranch: 1,
    title: '寻宝任务',
    description: '师门得悉一处古修洞府现世，命你随队前往探索。',
    category: 'sect',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-mission-treasure-1-share', text: '与同门分得一件灵器和丹方', wheelLabel: '分得宝物', weight: 50, effects: [fx.addArtifact({ artifact: { id: 'cave-relic-spirit', name: '古修灵器', grade: 'spirit', years: 500, skills: ['远古灵光'] } }), fx.addTechnique('ancient-pill-recipe'), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'sl-mission-treasure-1-rare', text: '于隐秘暗格独得一件古宝', wheelLabel: '独得古宝', weight: 18, effects: [fx.addArtifact({ artifact: { id: 'cave-relic-treasure', name: '古修古宝', grade: 'treasure', years: 2000, skills: ['远古威压', '尘封之力'] } }), fx.addKarma(-3), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'sl-mission-treasure-1-trap', text: '触动禁制，险些丧命', wheelLabel: '触动禁制', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-mission-treasure-1-empty', text: '洞府早被人捷足先登，空手而归', wheelLabel: '空手而归', weight: 20, effects: [fx.advanceHumanTime(4)] }),
    ],
  }),

  // === 弟子大比 ===
  makeEvent({
    id: 'sl-tournament-disciple-1',
    requiredBranch: 1,
    title: '宗门弟子大比',
    description: '三年一度的宗门大比开始，外门内门弟子皆可参加，胜者得长老青睐。',
    category: 'combat',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-tournament-disciple-1-eliminated', text: '初赛即遭淘汰，但见识广博', wheelLabel: '初赛淘汰', weight: 60, effects: [fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-disciple-1-top10', text: '杀入前十，得师门嘉奖', wheelLabel: '杀入前十', weight: 35, effects: [fx.changeCultivationProgress(25), fx.addSpiritStones(150), fx.addReputation(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-disciple-1-top3', text: '力压群雄，进入前三', wheelLabel: '进入前三', weight: 18, effects: [fx.changeCultivationProgress(40), fx.addSpiritStones(300), fx.addTitle('sect-top-three'), fx.addReputation(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-disciple-1-champion', text: '连战连捷，夺得大比魁首', wheelLabel: '夺魁', weight: 8, effects: [fx.changeCultivationProgress(60), fx.addSpiritStones(500), fx.addTitle('sect-champion'), fx.addTrait('combat-genius'), fx.addReputation(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-disciple-1-injured', text: '比试中遭对手暗算，重伤退赛', wheelLabel: '暗算重伤', weight: 15, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-tournament-sword-1',
    requiredBranch: 1,
    title: '论剑比试',
    description: '剑修一脉举办论剑会，以剑会友，剑道大进者得秘传剑诀。',
    category: 'combat',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-tournament-sword-1-observe', text: '观战诸多剑法，剑意小成', wheelLabel: '剑意小成', weight: 60, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-sword-1-win', text: '连胜三场，得剑修长老赏识', wheelLabel: '连胜三场', weight: 30, effects: [fx.changeCultivationProgress(30), fx.addTechnique('sword-light-technique'), fx.addReputation(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-sword-1-lose', text: '被剑修师姐一剑击败，心服口服', wheelLabel: '一剑败北', weight: 25, effects: [fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-sword-1-genius', text: '剑心通透，被破例收入剑修一脉', wheelLabel: '入剑修脉', weight: 8, conditions: [cond.lacksTalent('sword-genius')], effects: [fx.addTalent({ talentId: 'sword-genius' }), fx.addTechnique('heart-sword-art'), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'sl-tournament-alchemy-1',
    requiredBranch: 1,
    title: '丹道比试',
    description: '丹房一脉举办丹道比试，胜者可得长老亲传丹方。',
    category: 'alchemy',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-tournament-alchemy-1-fail', text: '炼丹时炉温失控，丹毁人退', wheelLabel: '丹毁退赛', weight: 50, effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-alchemy-1-mid', text: '炼出中品丹药，名次中游', wheelLabel: '名次中游', weight: 35, effects: [fx.addPill('foundation-pill'), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-alchemy-1-top', text: '炼出上品丹药，得长老赞赏', wheelLabel: '上品夺彩', weight: 18, effects: [fx.addPill('heaven-foundation-pill'), fx.addTechnique('high-grade-recipe'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.addReputation(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-alchemy-1-perfect', text: '一举炼出极品丹，惊动太上长老', wheelLabel: '极品惊世', weight: 6, effects: [fx.addPill('legendary-pill'), fx.addTechnique('master-alchemy'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.addTitle('alchemy-master'), fx.addReputation(25), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'sl-tournament-formation-1',
    requiredBranch: 1,
    title: '阵法比试',
    description: '阵法一脉比试布阵破阵之能，胜者可得阵法师传承。',
    category: 'sect',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-tournament-formation-1-stuck', text: '困于师叔所布之阵，认输', wheelLabel: '困阵认输', weight: 55, effects: [fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-formation-1-break', text: '苦思一夜，破阵而出', wheelLabel: '破阵而出', weight: 30, effects: [fx.changeCultivationProgress(25), fx.addTechnique('basic-formation'), fx.addReputation(8), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-formation-1-master', text: '一炷香内破阵，得阵法师称号', wheelLabel: '速破得称', weight: 10, effects: [fx.addTechnique('master-formation'), fx.addTitle('formation-master'), fx.addReputation(20), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-tournament-formation-1-counter', text: '反布一阵，反困考官', wheelLabel: '反困考官', weight: 8, effects: [fx.addTechnique('counter-formation'), fx.addTrait('formation-genius'), fx.addReputation(25), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'sl-tournament-league-1',
    title: '跨宗门联赛',
    description: '正道七宗联合举办联赛，各宗门精英齐聚，胜者扬名天下。',
    category: 'combat',
    realmRange: [3, 7],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'sl-tournament-league-1-loss', text: '败于他宗高手之手', wheelLabel: '败北', weight: 50, effects: [fx.changeCultivationProgress(15), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-tournament-league-1-win', text: '为宗门争光，连胜数场', wheelLabel: '连胜数场', weight: 30, effects: [fx.changeCultivationProgress(35), fx.addSpiritStones(300), fx.addReputation(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-tournament-league-1-mvp', text: '夺得联赛魁首，名动七宗', wheelLabel: '联赛夺魁', weight: 10, effects: [fx.changeCultivationProgress(60), fx.addSpiritStones(600), fx.addTitle('league-champion'), fx.addReputation(40), fx.addTrait('combat-genius'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-tournament-league-1-rivalry', text: '与他宗弟子结下梁子', wheelLabel: '结下梁子', weight: 20, effects: [fx.setFlag('hasEnemy', true), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 长老讲道 ===
  makeEvent({
    id: 'sl-elder-lecture-1',
    requiredBranch: 1,
    title: '长老讲道',
    description: '一位闭关多年的太上长老出关，开坛讲道三日。',
    category: 'sect',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'sl-elder-lecture-1-listen', text: '端坐听讲，受益匪浅', wheelLabel: '听讲受益', weight: 70, effects: [fx.changeCultivationProgress(25), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-elder-lecture-1-epiphany', text: '道法一句直击本心，当场顿悟', wheelLabel: '当场顿悟', weight: 20, effects: [fx.changeCultivationProgress(60), fx.addLifespan(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-elder-lecture-1-confused', text: '境界不足，如听天书', wheelLabel: '如听天书', weight: 25, effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-elder-lecture-1-question', text: '大胆提问，得太上长老赞赏', wheelLabel: '大胆提问', weight: 12, effects: [fx.changeCultivationProgress(40), fx.addReputation(15), fx.addTitle('dao-seeker'), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'sl-elder-guidance-1',
    requiredBranch: 1,
    title: '长老私下指点',
    description: '一位长老见你根骨不凡，私下指点你修行要诀。',
    category: 'sect',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'sl-elder-guidance-1-learn', text: '得长老口传心授，功力大进', wheelLabel: '口传心授', weight: 65, effects: [fx.changeCultivationProgress(35), fx.addTechnique('elder-secret-art'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-elder-guidance-1-gift', text: '长老赠你一枚护身丹药', wheelLabel: '赠护身丹', weight: 30, effects: [fx.addPill('foundation-pill'), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-elder-guidance-1-test', text: '长老出题考校，你答得体', wheelLabel: '答得体', weight: 25, effects: [fx.changeCultivationProgress(30), fx.addReputation(10), fx.addSpiritStones(100), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-elder-guidance-1-plot', text: '长老实为试探你心性，暗藏杀机', wheelLabel: '暗藏杀机', weight: 8, effects: [fx.setFlag('hasEnemy', true), fx.addKarma(-3), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-sect-secret-1',
    requiredBranch: 1,
    title: '宗门秘闻',
    description: '偶然在禁地外听到两位长老密谈，似涉及宗门秘辛。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('slSectSecretKnown')],
    results: [
      makeResult({ id: 'sl-sect-secret-1-treasure', text: '得知宗门藏有开派祖师遗宝之处', wheelLabel: '得知藏宝', weight: 30, effects: [fx.setFlag('slSectSecretKnown', 'treasure'), fx.addLifespan(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-sect-secret-1-scandal', text: '得知掌门曾灭人满门，掩盖丑事', wheelLabel: '得知丑事', weight: 25, effects: [fx.setFlag('slSectSecretKnown', 'scandal'), fx.addKarma(-5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-sect-secret-1-spy', text: '得知有内奸与他宗勾结', wheelLabel: '得知内奸', weight: 25, effects: [fx.setFlag('slSectSecretKnown', 'spy'), fx.addReputation(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-sect-secret-1-caught', text: '被察觉，长老追杀，仓皇逃命', wheelLabel: '察觉逃命', weight: 12, effects: [fx.setFlag('slSectSecretKnown', 'caught'), fx.setFlag('severelyInjured', true), fx.setFlag('hasEnemy', true), fx.advanceHumanTime(2)], riskLevel: 'deadly' }),
      makeResult({ id: 'sl-sect-secret-1-ignore', text: '识趣装作未闻，悄然离去', wheelLabel: '装作未闻', weight: 50, effects: [fx.setFlag('slSectSecretKnown', 'ignored'), fx.addKarma(3), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sl-master-inherit-1',
    requiredBranch: 1,
    title: '师徒传承',
    description: '你的师尊年事已高，决定传你毕生所学，并交代身后之事。',
    category: 'special',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('slMasterInherited')],
    results: [
      makeResult({ id: 'sl-master-inherit-1-art', text: '得师尊毕生功力灌顶与心法', wheelLabel: '功力灌顶', weight: 50, effects: [fx.setFlag('slMasterInherited', true), fx.changeCultivationProgress(80), fx.addTechnique('master-inheritance-art'), fx.addLifespan(50), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-master-inherit-1-relic', text: '师尊赠你本命法宝与一生珍藏', wheelLabel: '赠本命宝', weight: 30, effects: [fx.setFlag('slMasterInherited', true), fx.addArtifact({ artifact: { id: 'master-life-artifact', name: '师尊本命法宝', grade: 'treasure', years: 2000, skills: ['师恩', '传承之力'] } }), fx.addSpiritStones(500), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-master-inherit-1-quest', text: '师尊交代未竟之事，托你完成', wheelLabel: '托付遗愿', weight: 25, effects: [fx.setFlag('slMasterInherited', true), fx.setFlag('masterQuest', true), fx.addReputation(20), fx.addKarma(10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-master-inherit-1-pass', text: '师尊言罢安详坐化', wheelLabel: '安详坐化', weight: 18, effects: [fx.setFlag('slMasterInherited', true), fx.changeCultivationProgress(40), fx.addKarma(15), fx.addReputation(15), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 宗门冲突 ===
  makeEvent({
    id: 'sl-conflict-rival-1',
    requiredBranch: 1,
    title: '敌对宗门袭击',
    description: '敌对宗门趁夜偷袭山门，护宗大阵告急，全员戒备。',
    category: 'combat',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-conflict-rival-1-defend', text: '死守山门，击退来犯之敌', wheelLabel: '死守山门', weight: 50, effects: [fx.changeCultivationProgress(30), fx.addReputation(25), fx.addSpiritStones(200), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-conflict-rival-1-counter', text: '随长老反攻敌宗山门', wheelLabel: '反攻敌宗', weight: 25, effects: [fx.changeCultivationProgress(45), fx.addReputation(30), fx.addArtifact({ artifact: { id: 'enemy-relic', name: '敌宗战利品', grade: 'treasure', years: 800, skills: ['敌宗之煞'] } }), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-conflict-rival-1-wound', text: '激战中身负重伤', wheelLabel: '身负重伤', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.addReputation(10), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-conflict-rival-1-fall', text: '敌宗强者突入，你陨落于山门之下', wheelLabel: '陨落山门', weight: 8, effects: [fx.death('陨落于宗门大战')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sl-conflict-inner-1',
    requiredBranch: 1,
    title: '内门倾轧',
    description: '内门弟子争抢稀缺资源，派系倾轧暗流涌动，你被卷入其中。',
    category: 'sect',
    realmRange: [3, 6],
    results: [
      makeResult({ id: 'sl-conflict-inner-1-neutral', text: '两不相助，独善其身', wheelLabel: '独善其身', weight: 50, effects: [fx.changeCultivationProgress(8), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-conflict-inner-1-elder', text: '支持大长老一派，得重用', wheelLabel: '支持大长老', weight: 25, effects: [fx.changeCultivationProgress(25), fx.addSpiritStones(200), fx.addReputation(10), fx.addKarma(-3), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-conflict-inner-1-young', text: '支持少壮派，结交未来掌门', wheelLabel: '支持少壮', weight: 20, effects: [fx.changeCultivationProgress(20), fx.addTitle('inner-circle'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-conflict-inner-1-framed', text: '被栽赃陷害，遭禁闭', wheelLabel: '遭禁闭', weight: 15, effects: [fx.setFlag('sect-punishment', true), fx.changeCultivationProgress(-10), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-conflict-traitor-1',
    requiredBranch: 1,
    title: '揪出叛徒',
    description: '师门机密屡屡外泄，掌门命你暗中调查内奸。',
    category: 'sect',
    realmRange: [3, 6],
    results: [
      makeResult({ id: 'sl-conflict-traitor-1-find', text: '查出叛徒是亲传师兄', wheelLabel: '查出师兄', weight: 45, effects: [fx.addReputation(25), fx.addSpiritStones(150), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-conflict-traitor-1-capture', text: '设计擒下叛徒，移交戒律堂', wheelLabel: '擒下叛徒', weight: 30, effects: [fx.addReputation(30), fx.addTitle('sect-guardian'), fx.addSpiritStones(250), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-conflict-traitor-1-kill', text: '叛徒反抗，被迫格杀', wheelLabel: '格杀叛徒', weight: 20, effects: [fx.addReputation(15), fx.addKarma(-5), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-conflict-traitor-1-fail', text: '调查无果，反被叛徒嫁祸', wheelLabel: '嫁祸受伤', weight: 15, effects: [fx.setFlag('sect-punishment', true), fx.addReputation(-10), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-conflict-vein-1',
    requiredBranch: 1,
    title: '灵脉争夺',
    description: '一处新现灵脉被邻宗觊觎，师门派你与同门前去占据。',
    category: 'combat',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-conflict-vein-1-hold', text: '据守灵脉，击退来犯', wheelLabel: '据守灵脉', weight: 50, effects: [fx.changeCultivationProgress(35), fx.addSpiritStones(400), fx.addReputation(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-conflict-vein-1-share', text: '与邻宗谈判，划界共采', wheelLabel: '划界共采', weight: 25, effects: [fx.addSpiritStones(200), fx.addReputation(15), fx.addKarma(5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-conflict-vein-1-ambush', text: '邻宗暗算，夺脉失败', wheelLabel: '夺脉失败', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.addReputation(-5), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-conflict-vein-1-fall', text: '邻宗元婴老怪出手，你陨落于灵脉之上', wheelLabel: '灵脉陨落', weight: 8, effects: [fx.death('陨落于灵脉争夺')], riskLevel: 'deadly' }),
    ],
  }),

  // === 升级考核 ===
  makeEvent({
    id: 'sl-promote-elder-1',
    requiredBranch: 1,
    title: '升任长老',
    description: '你修为有成，掌门欲破格提拔你为本门长老。',
    category: 'sect',
    oneShot: true,
    realmRange: [4, 8],
    triggerConditions: [cond.lacksFlag('slElderPromoted')],
    results: [
      makeResult({ id: 'sl-promote-elder-1-accept', text: '接受任命，成为本门最年轻长老', wheelLabel: '接受任命', weight: 60, effects: [fx.setFlag('slElderPromoted', true), fx.addTitle('sect-elder'), fx.addReputation(40), fx.addSpiritStones(500), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-promote-elder-1-decline', text: '婉拒任命，专心修行', wheelLabel: '婉拒任命', weight: 25, effects: [fx.setFlag('slElderPromoted', true), fx.changeCultivationProgress(50), fx.addLifespan(30), fx.addKarma(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-promote-elder-1-dispute', text: '老长老反对，引发宗门内斗', wheelLabel: '引发内斗', weight: 15, effects: [fx.setFlag('slElderPromoted', true), fx.setFlag('hasEnemy', true), fx.addReputation(15), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'sl-promote-master-1',
    requiredBranch: 1,
    title: '收徒授业',
    description: '宗门新收一批外门弟子，掌门命你择一收为亲传。',
    category: 'sect',
    realmRange: [4, 8],
    results: [
      makeResult({ id: 'sl-promote-master-1-genius', text: '收下一名天灵根弟子', wheelLabel: '收天灵根', weight: 25, effects: [fx.setFlag('slHasDisciple', true), fx.addReputation(25), fx.addLifespan(20), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-promote-master-1-ordinary', text: '收下一名勤奋的普通弟子', wheelLabel: '收勤奋徒', weight: 50, effects: [fx.setFlag('slHasDisciple', true), fx.addReputation(10), fx.changeCultivationProgress(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-promote-master-1-special', text: '收下一名身负特殊体质的孤儿', wheelLabel: '收特殊体', weight: 15, effects: [fx.setFlag('slHasDisciple', true), fx.addReputation(20), fx.addTrait('master-bond'), fx.changeCultivationProgress(25), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-promote-master-1-betray', text: '所收弟子竟是别宗细作', wheelLabel: '收细作徒', weight: 8, effects: [fx.setFlag('slHasDisciple', true), fx.setFlag('hasEnemy', true), fx.addKarma(-5), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-promote-peak-1',
    requiredBranch: 1,
    title: '接任峰主',
    description: '一峰之主坐化，掌门命你接掌该峰，开府建制。',
    category: 'sect',
    oneShot: true,
    realmRange: [5, 9],
    triggerConditions: [cond.lacksFlag('slPeakMaster')],
    results: [
      makeResult({ id: 'sl-promote-peak-1-accept', text: '正式接任峰主，开山收徒', wheelLabel: '接任峰主', weight: 55, effects: [fx.setFlag('slPeakMaster', true), fx.addTitle('peak-master'), fx.addReputation(60), fx.addSpiritStones(1000), fx.addLifespan(50), fx.changeCultivationProgress(40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-promote-peak-1-reform', text: '上任后大刀阔斧改革，得罪旧派', wheelLabel: '改革得罪', weight: 25, effects: [fx.setFlag('slPeakMaster', true), fx.addTitle('peak-master'), fx.addReputation(30), fx.setFlag('hasEnemy', true), fx.changeCultivationProgress(30), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-promote-peak-1-pass', text: '让位于师兄，自请闭关', wheelLabel: '让位闭关', weight: 20, effects: [fx.setFlag('slPeakMaster', true), fx.changeCultivationProgress(70), fx.addLifespan(80), fx.addKarma(10), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 藏经阁 ===
  makeEvent({
    id: 'sl-library-study-1',
    requiredBranch: 1,
    title: '藏经阁研习',
    description: '今日入藏经阁研习功法，需以贡献点换取时辰。',
    category: 'sect',
    realmRange: [1, 6],
    results: [
      makeResult({ id: 'sl-library-study-1-poor', text: '贡献点不足，只能在入门区浏览', wheelLabel: '入门浏览', weight: 60, effects: [fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-library-study-1-basic', text: '花 50 灵石研习一门基础功法', wheelLabel: '基础功法', weight: 50, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addTechnique('basic-breathing-art'), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-library-study-1-advanced', text: '花 200 灵石研习一门上乘功法', wheelLabel: '上乘功法', weight: 25, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addTechnique('advanced-cultivation-art'), fx.changeCultivationProgress(40), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'sl-library-study-1-sleep', text: '在阁中打瞌睡被赶出', wheelLabel: '打瞌睡赶出', weight: 15, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'sl-library-rare-1',
    requiredBranch: 1,
    title: '藏经阁发现秘籍',
    description: '在藏经阁深处书架后，发现一本尘封的残卷，似乎无人问津。',
    category: 'special',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('slLibraryRareFound')],
    results: [
      makeResult({ id: 'sl-library-rare-1-secret', text: '残卷竟是失传已久的秘籍', wheelLabel: '失传秘籍', weight: 35, effects: [fx.setFlag('slLibraryRareFound', true), fx.addTechnique('lost-secret-art'), fx.changeCultivationProgress(60), fx.addLifespan(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-library-rare-1-fragment', text: '残卷只是半部功法，但已受益匪浅', wheelLabel: '半部功法', weight: 40, effects: [fx.setFlag('slLibraryRareFound', true), fx.addTechnique('fragment-art'), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-library-rare-1-trap', text: '翻开残卷，一股邪气袭来', wheelLabel: '邪气袭来', weight: 15, effects: [fx.setFlag('slLibraryRareFound', true), fx.setFlag('cursed', true), fx.addKarma(-10), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-library-rare-1-report', text: '上报师门，得掌门嘉奖', wheelLabel: '上报嘉奖', weight: 25, effects: [fx.setFlag('slLibraryRareFound', true), fx.addReputation(30), fx.addSpiritStones(300), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'sl-library-forbidden-1',
    requiredBranch: 1,
    title: '禁书区探索',
    description: '藏经阁深处有禁书区，存放邪法魔功，弟子严禁入内。',
    category: 'special',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-library-forbidden-1-sneak', text: '趁夜潜入，得一本魔功', wheelLabel: '潜入得魔功', weight: 25, effects: [fx.addTechnique('forbidden-demonic-art'), fx.addKarma(-20), fx.changeCultivationProgress(50), fx.setFlag('hasEnemy', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-library-forbidden-1-permit', text: '得长老特许，研习一门奇术', wheelLabel: '特许研习', weight: 20, conditions: [cond.storyBranchIs(1)], effects: [fx.addTechnique('rare-righteous-art'), fx.addReputation(10), fx.changeCultivationProgress(35), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-library-forbidden-1-demonic', text: '魔道弟子自由研习，煞气大增', wheelLabel: '煞气大增', weight: 30, conditions: [cond.storyBranchIs(2)], effects: [fx.addTechnique('blood-fiend-art'), fx.addKarma(-15), fx.changeCultivationProgress(45), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-library-forbidden-1-caught', text: '被护阁傀儡擒下，受罚抄经', wheelLabel: '傀儡擒下', weight: 25, effects: [fx.setFlag('sect-punishment', true), fx.addReputation(-15), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-library-forbidden-1-retreat', text: '见禁制森严，识趣退去', wheelLabel: '识趣退去', weight: 35, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 退宗事件 ===
  makeEvent({
    id: 'sl-leave-voluntary-1',
    title: '自愿退宗',
    description: '深感师门功法难再精进，你考虑自愿退宗另觅大道。',
    category: 'sect',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('slLeftSect')],
    results: [
      makeResult({ id: 'sl-leave-voluntary-1-peace', text: '与师门好聚好散，下山游历', wheelLabel: '好聚好散', weight: 50, effects: [fx.setFlag('slLeftSect', 'voluntary'), fx.setStoryBranch(3), fx.changeCultivationProgress(20), fx.addReputation(10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-leave-voluntary-1-retain', text: '掌门苦留，赠宝相劝，留下', wheelLabel: '掌门苦留', weight: 30, effects: [fx.setFlag('slLeftSect', 'retained'), fx.addArtifact({ artifact: { id: 'master-keep-gift', name: '掌门留徒之礼', grade: 'treasure', years: 1000, skills: ['师门厚恩'] } }), fx.addSpiritStones(300), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-leave-voluntary-1-conflict', text: '师门不许退宗，强行离去结仇', wheelLabel: '强行离去', weight: 20, effects: [fx.setFlag('slLeftSect', 'forced'), fx.setStoryBranch(3), fx.setFlag('hasEnemy', true), fx.addKarma(-10), fx.changeCultivationProgress(15), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-leave-expelled-1',
    title: '被逐出宗门',
    description: '因触犯门规，戒律堂当众宣布将你逐出宗门，永不录用。',
    category: 'sect',
    oneShot: true,
    realmRange: [2, 7],
    triggerConditions: [cond.lacksFlag('slLeftSect'), cond.hasFlag('sect-punishment')],
    results: [
      makeResult({ id: 'sl-leave-expelled-1-accept', text: '认罪受罚，被逐下山', wheelLabel: '认罪受罚', weight: 50, effects: [fx.setFlag('slLeftSect', 'expelled'), fx.setStoryBranch(3), fx.addReputation(-30), fx.addKarma(-10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-leave-expelled-1-argue', text: '据理力争，引来戒律堂毒打', wheelLabel: '据理力争', weight: 25, effects: [fx.setFlag('slLeftSect', 'expelled'), fx.setStoryBranch(3), fx.setFlag('severelyInjured', true), fx.addReputation(-20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-leave-expelled-1-redeem', text: '师尊力保，改判面壁思过', wheelLabel: '师尊力保', weight: 20, effects: [fx.setFlag('slLeftSect', 'redeemed'), fx.clearFlag('sect-punishment'), fx.changeCultivationProgress(15), fx.addKarma(5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-leave-expelled-1-revenge', text: '记恨宗门，暗中谋划报复', wheelLabel: '暗中报复', weight: 15, effects: [fx.setFlag('slLeftSect', 'expelled'), fx.setStoryBranch(3), fx.setFlag('hasEnemy', true), fx.addKarma(-25), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-leave-betray-1',
    title: '叛出宗门',
    description: '你窃取师门秘宝欲叛出，事情即将败露，须速决断。',
    category: 'demonic',
    oneShot: true,
    realmRange: [3, 7],
    triggerConditions: [cond.lacksFlag('slLeftSect')],
    results: [
      makeResult({ id: 'sl-leave-betray-1-flee', text: '连夜携宝潜逃，转投敌宗', wheelLabel: '携宝潜逃', weight: 35, effects: [fx.setFlag('slLeftSect', 'betrayed'), fx.setStoryBranch(3), fx.addArtifact({ artifact: { id: 'stolen-sect-relic', name: '师门秘宝', grade: 'treasure', years: 1500, skills: ['盗取之宝', '师门诅咒'] } }), fx.addKarma(-40), fx.addReputation(-30), fx.setFlag('hasEnemy', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-leave-betray-1-fail', text: '逃离时被截杀，重伤坠崖', wheelLabel: '截杀坠崖', weight: 25, effects: [fx.setFlag('slLeftSect', 'betrayed'), fx.setStoryBranch(3), fx.setFlag('severelyInjured', true), fx.addKarma(-30), fx.setFlag('hasEnemy', true), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-leave-betray-1-demonic', text: '投奔魔道大宗，受重用', wheelLabel: '投奔魔道', weight: 25, conditions: [cond.factionIsNot('demonic')], effects: [fx.setFlag('slLeftSect', 'betrayed'), fx.setStoryBranch(2), fx.setFaction({ faction: 'demonic' }), fx.addKarma(-35), fx.addReputation(-20), fx.changeCultivationProgress(40), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-leave-betray-1-death', text: '被太上长老亲自出手诛杀', wheelLabel: '被诛杀', weight: 12, effects: [fx.death('叛出宗门被太上长老诛杀')], riskLevel: 'deadly' }),
      makeResult({ id: 'sl-leave-betray-1-repent', text: '临阵悔悟，归还秘宝请罪', wheelLabel: '归还请罪', weight: 15, effects: [fx.setFlag('slLeftSect', 'repented'), fx.clearFlag('hasEnemy'), fx.addKarma(15), fx.addReputation(10), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
    ],
  }),

  // === 门派联盟 ===
  makeEvent({
    id: 'sl-alliance-form-1',
    title: '门派联盟',
    description: '正道诸宗为对抗魔道，议结联盟，你随掌门出席盟会。',
    category: 'righteous',
    oneShot: true,
    realmRange: [4, 8],
    requiredBranch: 1,
    triggerConditions: [cond.lacksFlag('slAllianceFormed')],
    results: [
      makeResult({ id: 'sl-alliance-form-1-witness', text: '见证七宗歃血为盟', wheelLabel: '见证歃血', weight: 55, effects: [fx.setFlag('slAllianceFormed', true), fx.addReputation(30), fx.addKarma(15), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-alliance-form-1-propose', text: '提出良策被盟主采纳，名声大噪', wheelLabel: '良策被纳', weight: 25, effects: [fx.setFlag('slAllianceFormed', true), fx.addTitle('alliance-strategist'), fx.addReputation(45), fx.addSpiritStones(500), fx.changeCultivationProgress(35), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-alliance-form-1-clash', text: '与盟主弟子起冲突，险些破坏盟约', wheelLabel: '破坏盟约', weight: 15, effects: [fx.setFlag('slAllianceFormed', true), fx.setFlag('hasEnemy', true), fx.addReputation(-10), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-alliance-form-1-assassin', text: '盟会上遭魔道刺客突袭', wheelLabel: '刺客突袭', weight: 15, effects: [fx.setFlag('slAllianceFormed', true), fx.setFlag('injured', true), fx.addReputation(20), fx.addKarma(10), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'sl-alliance-visit-1',
    requiredBranch: 1,
    title: '友好宗门访问',
    description: '友好宗门派代表团来访交流，你被指派接待陪同。',
    category: 'sect',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-alliance-visit-1-friendly', text: '尽地主之谊，宾主尽欢', wheelLabel: '宾主尽欢', weight: 60, effects: [fx.addReputation(15), fx.addSpiritStones(100), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-alliance-visit-1-exchange', text: '与来客切磋，互有所得', wheelLabel: '切磋互得', weight: 30, effects: [fx.addTechnique('allied-sect-art'), fx.changeCultivationProgress(30), fx.addReputation(10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-alliance-visit-1-rivalry', text: '来客挑衅，演武场上一决高下', wheelLabel: '一决高下', weight: 25, effects: [fx.changeCultivationProgress(35), fx.addReputation(20), fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'sl-alliance-visit-1-spy', text: '识破来客中的细作，揭发立功', wheelLabel: '揭发立功', weight: 12, effects: [fx.addReputation(35), fx.addSpiritStones(250), fx.addKarma(10), fx.advanceHumanTime(2)] }),
    ],
  }),

  // === 致命事件 ===
  makeEvent({
    id: 'sl-war-casualty-1',
    title: '宗门大战',
    description: '魔道大宗倾巢来袭，正邪大战爆发，弟子死伤无数。',
    category: 'combat',
    realmRange: [4, 8],
    requiredBranch: 1,
    results: [
      makeResult({ id: 'sl-war-casualty-1-hero', text: '于乱军中斩杀敌方长老，名动天下', wheelLabel: '斩长老', weight: 25, effects: [fx.changeCultivationProgress(60), fx.addTitle('war-hero'), fx.addReputation(50), fx.addSpiritStones(500), fx.addKarma(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-war-casualty-1-survive', text: '浴血奋战，重伤生还', wheelLabel: '重伤生还', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.addReputation(25), fx.changeCultivationProgress(35), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-war-casualty-1-protect', text: '护送重伤同门撤离，未立战功', wheelLabel: '护同门撤', weight: 25, effects: [fx.addReputation(15), fx.addKarma(15), fx.changeCultivationProgress(20), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-war-casualty-1-fall', text: '敌宗元婴老怪亲自出手，你陨落战场', wheelLabel: '陨落战场', weight: 15, effects: [fx.death('陨落于正邪宗门大战')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'sl-mission-death-1',
    requiredBranch: 1,
    title: '任务途中遇害',
    description: '执行师门任务途中，遭遇埋伏，凶多吉少。',
    category: 'combat',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'sl-mission-death-1-escape', text: '拼死突围，重伤断臂生还', wheelLabel: '断臂生还', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(20), fx.addReputation(10), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'sl-mission-death-1-rescue', text: '危急时同门赶到，得救脱险', wheelLabel: '同门救出', weight: 30, effects: [fx.setFlag('injured', true), fx.addReputation(5), fx.addKarma(5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-death-1-counter', text: '困兽犹斗，反杀埋伏者', wheelLabel: '反杀埋伏', weight: 20, effects: [fx.changeCultivationProgress(45), fx.addArtifact({ artifact: { id: 'ambusher-relic', name: '埋伏者遗物', grade: 'treasure', years: 500, skills: ['伏杀之煞'] } }), fx.addReputation(20), fx.setFlag('injured', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'sl-mission-death-1-fall', text: '寡不敌众，陨落于荒野', wheelLabel: '陨落荒野', weight: 15, effects: [fx.death('执行师门任务途中遇害')], riskLevel: 'deadly' }),
    ],
  }),

];
