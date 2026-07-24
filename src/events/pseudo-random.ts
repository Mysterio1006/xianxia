// src/events/pseudo-random.ts
// 伪随机判定事件 - 灵石消耗影响成功率
// 本文件为伪随机机制样板：所有事件采用 spiritStonesAtLeast(N) + spendSpiritStones(N) 渐进式成本结构
// 成本越高 weight 越低、奖励越丰厚，模拟"多花灵石多一份把握"

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const PSEUDO_RANDOM_EVENTS: GameEvent[] = [
  // ============================================================
  // 一、炼丹材料采购 (4)
  // ============================================================
  makeEvent({
    id: 'pr-alchemy-buy-1',
    title: '散修药农收药',
    description: '山脚一处药农聚集地，几名散修摆出刚采的灵药，价格比城里便宜，成色却参差不齐。',
    category: 'alchemy',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'pr-alchemy-buy-1-poor', text: '囊中羞涩，只能远远观望', wheelLabel: '远观', weight: 100, conditions: [cond.spiritStonesBelow(20)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-1-basic', text: '以 20 灵石收购一批普通灵草', wheelLabel: '普通灵草', weight: 80, conditions: [cond.spiritStonesAtLeast(20)], effects: [fx.spendSpiritStones(20), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-1-good', text: '以 80 灵石抢购一株百年灵药', wheelLabel: '百年灵药', weight: 45, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addHerb('rare-herb'), fx.changeCultivationProgress(12), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-1-premium', text: '以 250 灵石垄断整批灵药', wheelLabel: '垄断整批', weight: 18, conditions: [cond.spiritStonesAtLeast(250)], effects: [fx.spendSpiritStones(250), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('millennium-herb'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'pr-alchemy-buy-2',
    title: '仙城灵药铺',
    description: '仙城老字号灵药铺，店内灵药按年份分级摆放，从十数年到千年不等，价格一目了然。',
    category: 'alchemy',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'pr-alchemy-buy-2-poor', text: '价格远超预算，仅是浏览', wheelLabel: '仅浏览', weight: 100, conditions: [cond.spiritStonesBelow(60)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-2-basic', text: '以 60 灵石购入十年灵药一批', wheelLabel: '十年灵药', weight: 80, conditions: [cond.spiritStonesAtLeast(60)], effects: [fx.spendSpiritStones(60), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-2-good', text: '以 250 灵石购入百年灵药三株', wheelLabel: '百年灵药', weight: 50, conditions: [cond.spiritStonesAtLeast(250)], effects: [fx.spendSpiritStones(250), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-2-premium', text: '以 800 灵石购入千年灵药一株', wheelLabel: '千年灵药', weight: 20, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addHerb('millennium-herb'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(45), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'pr-alchemy-buy-3',
    title: '珍稀灵药拍卖',
    description: '一场地下灵药拍卖会正在进行，几株万年灵药引来金丹期以上修士争相竞价。',
    category: 'alchemy',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'pr-alchemy-buy-3-poor', text: '起拍价都凑不齐，黯然离场', wheelLabel: '黯然离场', weight: 100, conditions: [cond.spiritStonesBelow(500)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-3-basic', text: '以 500 灵石拍下千年灵药', wheelLabel: '千年灵药', weight: 75, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addHerb('millennium-herb'), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-alchemy-buy-3-good', text: '以 2000 灵石拍下万年灵药', wheelLabel: '万年灵药', weight: 35, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addHerb('immortal-herb'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(70), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-alchemy-buy-3-premium', text: '以 6000 灵石垄断整批珍稀灵药', wheelLabel: '垄断灵药', weight: 12, conditions: [cond.spiritStonesAtLeast(6000)], effects: [fx.spendSpiritStones(6000), fx.addHerb('immortal-herb'), fx.addHerb('immortal-herb'), fx.addHerb('millennium-herb'), fx.addTechnique('herb-master-technique'), fx.addTitle('herb-tycoon'), fx.changeCultivationProgress(100), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-alchemy-buy-4',
    title: '妖兽内丹采购',
    description: '一名猎妖人摆出几枚妖兽内丹，声称是从大山深处猎得，灵气浓郁，是炼丹上等辅材。',
    category: 'alchemy',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'pr-alchemy-buy-4-poor', text: '内丹价格奇高，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-4-basic', text: '以 100 灵石购入低阶妖丹一枚', wheelLabel: '低阶妖丹', weight: 75, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addHerb('rare-herb'), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-4-good', text: '以 400 灵石购入中阶妖丹', wheelLabel: '中阶妖丹', weight: 40, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.addHerb('millennium-herb'), fx.changeCultivationProgress(35), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-alchemy-buy-4-fake', text: '以 800 灵石购入高阶妖丹，竟是伪造', wheelLabel: '伪造妖丹', weight: 25, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.setFlag('poisoned', true), fx.setFlag('injured', true), fx.addKarma(-5), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-alchemy-buy-4-premium', text: '以 1200 灵石验明真伪后购入真品', wheelLabel: '真品妖丹', weight: 12, conditions: [cond.spiritStonesAtLeast(1200)], effects: [fx.spendSpiritStones(1200), fx.addHerb('immortal-herb'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(60), fx.advanceHumanTime(1)] }),
    ],
  }),

  // ============================================================
  // 二、炼器材料采购 (3)
  // ============================================================
  makeEvent({
    id: 'pr-crafting-buy-1',
    title: '矿脉集市',
    description: '城外一处矿脉旁的小集市，矿工们摆出刚挖出的灵矿原石，价格低廉但需眼力挑拣。',
    category: 'artifact',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'pr-crafting-buy-1-poor', text: '灵石不足，无法采购', wheelLabel: '灵石不足', weight: 100, conditions: [cond.spiritStonesBelow(30)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-crafting-buy-1-basic', text: '以 30 灵石购入一筐普通灵矿', wheelLabel: '普通灵矿', weight: 80, conditions: [cond.spiritStonesAtLeast(30)], effects: [fx.spendSpiritStones(30), fx.addHerb('common-ore'), fx.addHerb('common-ore'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-crafting-buy-1-good', text: '以 150 灵石挑出几块上品灵矿', wheelLabel: '上品灵矿', weight: 45, conditions: [cond.spiritStonesAtLeast(150)], effects: [fx.spendSpiritStones(150), fx.addHerb('rare-ore'), fx.addHerb('rare-ore'), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-crafting-buy-1-premium', text: '以 500 灵石垄断整批精矿', wheelLabel: '垄断精矿', weight: 18, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addHerb('rare-ore'), fx.addHerb('rare-ore'), fx.addHerb('rare-ore'), fx.addHerb('millennium-ore'), fx.addTalent({ talentId: 'crafting-talent' }), fx.changeCultivationProgress(35), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-crafting-buy-2',
    title: '玄铁商行',
    description: '城内老字号玄铁商行，专售各类灵铁、灵铜、星陨铁，是炼器师常光顾之地。',
    category: 'artifact',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'pr-crafting-buy-2-poor', text: '玄铁起价过高，转身离去', wheelLabel: '转身离去', weight: 100, conditions: [cond.spiritStonesBelow(200)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-crafting-buy-2-basic', text: '以 200 灵石购入普通玄铁', wheelLabel: '普通玄铁', weight: 80, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addHerb('rare-ore'), fx.addHerb('rare-ore'), fx.changeCultivationProgress(12), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-crafting-buy-2-good', text: '以 700 灵石购入星陨铁一块', wheelLabel: '星陨铁', weight: 45, conditions: [cond.spiritStonesAtLeast(700)], effects: [fx.spendSpiritStones(700), fx.addHerb('millennium-ore'), fx.addTalent({ talentId: 'crafting-talent' }), fx.changeCultivationProgress(35), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-crafting-buy-2-premium', text: '以 2200 灵石购入整条星陨矿脉', wheelLabel: '星陨矿脉', weight: 15, conditions: [cond.spiritStonesAtLeast(2200)], effects: [fx.spendSpiritStones(2200), fx.addHerb('millennium-ore'), fx.addHerb('millennium-ore'), fx.addHerb('millennium-ore'), fx.addTechnique('ore-master-technique'), fx.addTitle('ore-tycoon'), fx.changeCultivationProgress(80), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-crafting-buy-3',
    title: '仙矿淘宝',
    description: '一处古仙矿被重新发现，矿中残存上古仙金碎片，引来众多高阶修士争夺。',
    category: 'artifact',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'pr-crafting-buy-3-poor', text: '入矿费都付不起，被拒之门外', wheelLabel: '被拒门外', weight: 100, conditions: [cond.spiritStonesBelow(1000)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-crafting-buy-3-basic', text: '以 1000 灵石购入仙矿残渣', wheelLabel: '仙矿残渣', weight: 75, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.addHerb('millennium-ore'), fx.addHerb('millennium-ore'), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-crafting-buy-3-good', text: '以 4000 灵石购入一块仙金', wheelLabel: '一块仙金', weight: 30, conditions: [cond.spiritStonesAtLeast(4000)], effects: [fx.spendSpiritStones(4000), fx.addHerb('immortal-ore'), fx.addTalent({ talentId: 'crafting-talent' }), fx.changeCultivationProgress(80), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-crafting-buy-3-fake', text: '以 6000 灵石购入"上古仙金"，竟是赝品', wheelLabel: '赝品仙金', weight: 25, conditions: [cond.spiritStonesAtLeast(6000)], effects: [fx.spendSpiritStones(6000), fx.setFlag('injured', true), fx.addReputation(-15), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-crafting-buy-3-premium', text: '以 9000 灵石垄断整片仙矿', wheelLabel: '垄断仙矿', weight: 8, conditions: [cond.spiritStonesAtLeast(9000)], effects: [fx.spendSpiritStones(9000), fx.addHerb('immortal-ore'), fx.addHerb('immortal-ore'), fx.addHerb('immortal-ore'), fx.addTechnique('immortal-craft-technique'), fx.addTitle('ore-tycoon'), fx.changeCultivationProgress(120), fx.advanceHumanTime(3)] }),
    ],
  }),

  // ============================================================
  // 三、阵法布设材料 (2)
  // ============================================================
  makeEvent({
    id: 'pr-formation-buy-1',
    title: '阵旗阵盘采购',
    description: '一名阵法师摆摊出售自制阵旗、阵盘，价格视品阶而定，据说品阶越高越能稳定大型阵法。',
    category: 'formation',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'pr-formation-buy-1-poor', text: '阵旗起价颇高，仅是询问', wheelLabel: '仅是询问', weight: 100, conditions: [cond.spiritStonesBelow(80)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-formation-buy-1-basic', text: '以 80 灵石购入普通阵旗一面', wheelLabel: '普通阵旗', weight: 80, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addHerb('formation-flag-basic'), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-formation-buy-1-good', text: '以 300 灵石购入精制阵盘', wheelLabel: '精制阵盘', weight: 45, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addHerb('formation-plate-good'), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-formation-buy-1-premium', text: '以 1000 灵石购入极品阵旗一套', wheelLabel: '极品阵旗', weight: 15, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.addHerb('formation-flag-premium'), fx.addTechnique('formation-master-technique'), fx.addTitle('formation-apprentice'), fx.changeCultivationProgress(55), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-formation-buy-2',
    title: '阵法师服务',
    description: '一位成名已久的阵法师愿意为出价者布设护山大阵或聚灵阵，价格视阵法规模而定。',
    category: 'formation',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'pr-formation-buy-2-poor', text: '请阵师出山的费用远超预算', wheelLabel: '请不起', weight: 100, conditions: [cond.spiritStonesBelow(800)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-formation-buy-2-basic', text: '以 800 灵石请阵师布设小聚灵阵', wheelLabel: '小聚灵阵', weight: 75, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addTrait('minor-spirit-gathering'), fx.changeCultivationProgress(30), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-formation-buy-2-good', text: '以 3000 灵石请阵师布设护山大阵', wheelLabel: '护山大阵', weight: 35, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.addTrait('mountain-guard-array'), fx.addTalent({ talentId: 'formation-talent' }), fx.changeCultivationProgress(70), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'pr-formation-buy-2-premium', text: '以 8000 灵石请阵师布设九宫封天阵', wheelLabel: '九宫封天', weight: 12, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.addTrait('seal-heaven-array'), fx.addDomain({ domain: { id: 'formation-domain', name: '阵法领域' } }), fx.addTitle('array-master'), fx.changeCultivationProgress(120), fx.advanceHumanTime(7)] }),
    ],
  }),

  // ============================================================
  // 四、雇佣护卫 (2)
  // ============================================================
  makeEvent({
    id: 'pr-bodyguard-1',
    title: '散修护卫',
    description: '需要穿越一段不太平的山路，几名散修愿意充当护卫，价格视修为而定。',
    category: 'special',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'pr-bodyguard-1-poor', text: '请不起护卫，独自上路险遭劫掠', wheelLabel: '独自上路', weight: 100, conditions: [cond.spiritStonesBelow(30)], effects: [fx.setFlag('robbed', true), fx.setFlag('injured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-bodyguard-1-basic', text: '以 30 灵石雇一名练气护卫', wheelLabel: '练气护卫', weight: 75, conditions: [cond.spiritStonesAtLeast(30)], effects: [fx.spendSpiritStones(30), fx.setFlag('escort-arrived', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bodyguard-1-good', text: '以 120 灵石雇三名筑基护卫', wheelLabel: '筑基护卫', weight: 40, conditions: [cond.spiritStonesAtLeast(120)], effects: [fx.spendSpiritStones(120), fx.setFlag('escort-arrived', true), fx.addReputation(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bodyguard-1-betray', text: '以 300 灵石雇"高人"，途中反被劫财', wheelLabel: '护卫劫财', weight: 20, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.setFlag('robbed', true), fx.setFlag('severelyInjured', true), fx.addKarma(-10), fx.advanceHumanTime(3)], riskLevel: 'deadly' }),
      makeResult({ id: 'pr-bodyguard-1-premium', text: '以 500 灵石雇金丹期护卫全程护送', wheelLabel: '金丹护卫', weight: 12, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.setFlag('escort-arrived', true), fx.addReputation(15), fx.addTrait('bodyguard-bond'), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-bodyguard-2',
    title: '仙卫堂护卫',
    description: '仙城仙卫堂提供长期护卫服务，按月计费，可护航高阶修士穿越秘境险地。',
    category: 'special',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'pr-bodyguard-2-poor', text: '仙卫堂起价过高，无力签约', wheelLabel: '无力签约', weight: 100, conditions: [cond.spiritStonesBelow(1000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bodyguard-2-basic', text: '以 1000 灵石签约元婴护卫一名', wheelLabel: '元婴护卫', weight: 70, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.setFlag('escort-arrived', true), fx.addReputation(10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-bodyguard-2-good', text: '以 4000 灵石签约化神护卫一队', wheelLabel: '化神护卫队', weight: 30, conditions: [cond.spiritStonesAtLeast(4000)], effects: [fx.spendSpiritStones(4000), fx.setFlag('escort-arrived', true), fx.addReputation(25), fx.addTrait('elite-escort'), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'pr-bodyguard-2-premium', text: '以 12000 灵石签约合体期大能全程护驾', wheelLabel: '合体护驾', weight: 10, conditions: [cond.spiritStonesAtLeast(12000)], effects: [fx.spendSpiritStones(12000), fx.setFlag('escort-arrived', true), fx.addReputation(50), fx.addTrait('elite-escort'), fx.addTitle('protected-by-titan'), fx.advanceHumanTime(5)] }),
    ],
  }),

  // ============================================================
  // 五、雇佣杀手 (2)
  // ============================================================
  makeEvent({
    id: 'pr-assassin-1',
    title: '黑市杀手',
    description: '黑市中一名蒙面人自称承接刺杀委托，价格视目标修为而定，但成功与否不能保证。',
    category: 'karma',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'pr-assassin-1-poor', text: '杀手嫌弃报酬太少，拂袖而去', wheelLabel: '报酬太少', weight: 100, conditions: [cond.spiritStonesBelow(200)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-assassin-1-basic', text: '以 200 灵石委托刺杀一名练气期仇敌', wheelLabel: '刺杀练气', weight: 60, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.setFlag('enemy-eliminated', true), fx.addKarma(-15), fx.addReputation(-5), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-assassin-1-good', text: '以 600 灵石委托刺杀筑基仇敌', wheelLabel: '刺杀筑基', weight: 35, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.setFlag('enemy-eliminated', true), fx.addKarma(-25), fx.addReputation(-10), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-assassin-1-fail', text: '以 1000 灵石委托刺杀金丹仇敌，失败反被揭发', wheelLabel: '刺杀失败', weight: 25, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.setFlag('wanted-by-sect', true), fx.addKarma(-30), fx.addReputation(-30), fx.advanceHumanTime(4)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-assassin-1-premium', text: '以 2500 灵石重金悬赏，杀手亲自动手', wheelLabel: '重金悬赏', weight: 12, conditions: [cond.spiritStonesAtLeast(2500)], effects: [fx.spendSpiritStones(2500), fx.setFlag('enemy-eliminated', true), fx.clearFlag('enemy-resentment'), fx.addKarma(-40), fx.addReputation(-15), fx.addTrait('ruthless'), fx.advanceHumanTime(4)] }),
    ],
  }),

  makeEvent({
    id: 'pr-assassin-2',
    title: '黄泉阁杀手',
    description: '黄泉阁是地下有名的杀手组织，明码标价刺杀任何境界目标，但价格高得令人咋舌。',
    category: 'karma',
    realmRange: [4, 10],
    results: [
      makeResult({ id: 'pr-assassin-2-poor', text: '黄泉阁起价就是五千灵石，无法承担', wheelLabel: '无法承担', weight: 100, conditions: [cond.spiritStonesBelow(5000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-assassin-2-basic', text: '以 5000 灵石委托刺杀金丹目标', wheelLabel: '刺杀金丹', weight: 55, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.setFlag('enemy-eliminated', true), fx.addKarma(-40), fx.addReputation(-20), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'pr-assassin-2-good', text: '以 15000 灵石委托刺杀元婴目标', wheelLabel: '刺杀元婴', weight: 25, conditions: [cond.spiritStonesAtLeast(15000)], effects: [fx.spendSpiritStones(15000), fx.setFlag('enemy-eliminated', true), fx.addKarma(-60), fx.addReputation(-30), fx.addTrait('ruthless'), fx.advanceHumanTime(6)] }),
      makeResult({ id: 'pr-assassin-2-betray', text: '委托黄泉阁刺杀化神目标，对方反买杀手对付你', wheelLabel: '杀手反噬', weight: 18, conditions: [cond.spiritStonesAtLeast(30000)], effects: [fx.spendSpiritStones(30000), fx.setFlag('severelyInjured', true), fx.setFlag('hunted-by-enemy', true), fx.addKarma(-50), fx.advanceHumanTime(7)], riskLevel: 'deadly' }),
      makeResult({ id: 'pr-assassin-2-premium', text: '以 30000 灵石委托刺杀化神目标，杀手亲临', wheelLabel: '杀手亲临', weight: 8, conditions: [cond.spiritStonesAtLeast(30000)], effects: [fx.spendSpiritStones(30000), fx.setFlag('enemy-eliminated', true), fx.clearFlag('enemy-resentment'), fx.addKarma(-80), fx.addReputation(-40), fx.addTrait('ruthless'), fx.addTitle('yellow-spring-patron'), fx.advanceHumanTime(7)] }),
    ],
  }),

  // ============================================================
  // 六、贿赂官员 (3)
  // ============================================================
  makeEvent({
    id: 'pr-bribe-1',
    title: '凡间县令',
    description: '凡间县令掌握一处灵脉分配权，暗中收受贿赂，价高者得。',
    category: 'karma',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'pr-bribe-1-poor', text: '县令嫌贿赂太少，将你赶出衙门', wheelLabel: '被赶出衙门', weight: 100, conditions: [cond.spiritStonesBelow(50)], effects: [fx.addReputation(-5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-bribe-1-basic', text: '以 50 灵石贿赂得小块灵脉使用权', wheelLabel: '小块灵脉', weight: 70, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.changeCultivationProgress(15), fx.addKarma(-10), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bribe-1-good', text: '以 200 灵石贿赂得中等灵脉一年', wheelLabel: '中等灵脉', weight: 40, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.changeCultivationProgress(40), fx.addKarma(-15), fx.addReputation(5), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bribe-1-premium', text: '以 600 灵石贿赂得灵脉核心区永久使用权', wheelLabel: '灵脉核心', weight: 15, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.addTrait('spirit-vein-owner'), fx.changeCultivationProgress(80), fx.addKarma(-25), fx.addReputation(15), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-bribe-2',
    title: '仙城长老',
    description: '仙城一名实权长老暗中收受贿赂，可为你办事——上至宗门名额，下至秘境入场券。',
    category: 'karma',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'pr-bribe-2-poor', text: '长老嫌弃礼物太轻，闭门不见', wheelLabel: '闭门不见', weight: 100, conditions: [cond.spiritStonesBelow(500)], effects: [fx.addReputation(-10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-bribe-2-basic', text: '以 500 灵石贿赂得秘境入场券一张', wheelLabel: '秘境入场券', weight: 70, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.setFlag('secret-realm-ticket', true), fx.addKarma(-20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bribe-2-good', text: '以 2000 灵石贿赂得宗门推荐信', wheelLabel: '宗门推荐信', weight: 35, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.setFlag('sect-recommendation', true), fx.addReputation(20), fx.addKarma(-30), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bribe-2-premium', text: '以 6000 灵石贿赂长老收为关门弟子', wheelLabel: '关门弟子', weight: 12, conditions: [cond.spiritStonesAtLeast(6000)], effects: [fx.spendSpiritStones(6000), fx.addTitle('elder-disciple'), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(80), fx.addReputation(40), fx.addKarma(-50), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-bribe-3',
    title: '仙朝天官',
    description: '仙朝一名天官掌管飞升名册与仙籍审核，价格视所求大小而定，最贵者可改命换籍。',
    category: 'karma',
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'pr-bribe-3-poor', text: '天官不收小礼，将你逐出仙朝', wheelLabel: '逐出仙朝', weight: 100, conditions: [cond.spiritStonesBelow(3000)], effects: [fx.addReputation(-20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-bribe-3-basic', text: '以 3000 灵石贿赂得仙朝正式户籍', wheelLabel: '正式户籍', weight: 65, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.setFlag('immortal-citizen', true), fx.addReputation(15), fx.addKarma(-30), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-bribe-3-good', text: '以 10000 灵石贿赂得飞升审核优先权', wheelLabel: '飞升优先权', weight: 28, conditions: [cond.spiritStonesAtLeast(10000)], effects: [fx.spendSpiritStones(10000), fx.setFlag('ascension-priority', true), fx.addReputation(35), fx.addKarma(-50), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'pr-bribe-3-premium', text: '以 30000 灵石贿赂天官改命换籍', wheelLabel: '改命换籍', weight: 8, conditions: [cond.spiritStonesAtLeast(30000)], effects: [fx.spendSpiritStones(30000), fx.addTitle('immortal-noble'), fx.addTrait('heaven-favored'), fx.addLifespan(2000), fx.addReputation(80), fx.addKarma(-100), fx.advanceHumanTime(5)] }),
    ],
  }),

  // ============================================================
  // 七、信息购买 (2)
  // ============================================================
  makeEvent({
    id: 'pr-info-1',
    title: '情报贩子',
    description: '一名情报贩子自称掌握各路秘境情报，价格视情报珍贵程度而定。',
    category: 'special',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'pr-info-1-poor', text: '情报贩子嫌弃出价太低', wheelLabel: '出价太低', weight: 100, conditions: [cond.spiritStonesBelow(30)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-info-1-basic', text: '以 30 灵石购得一张普通秘境地图', wheelLabel: '普通秘境图', weight: 75, conditions: [cond.spiritStonesAtLeast(30)], effects: [fx.spendSpiritStones(30), fx.setFlag('minor-realm-map', true), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-info-1-good', text: '以 120 灵石购得一处秘境详细情报', wheelLabel: '秘境详情', weight: 40, conditions: [cond.spiritStonesAtLeast(120)], effects: [fx.spendSpiritStones(120), fx.setFlag('realm-detailed-info', true), fx.addTalent({ talentId: 'lucky-star' }), fx.changeCultivationProgress(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-info-1-fake', text: '以 400 灵石购得"绝密情报"，竟是假的', wheelLabel: '假情报', weight: 20, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.setFlag('injured', true), fx.addReputation(-10), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-info-1-premium', text: '以 800 灵石购得古修传承所在', wheelLabel: '古修传承', weight: 12, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.setFlag('ancient-heritage-locus', true), fx.addTechnique('treasure-hunt-technique'), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-info-2',
    title: '秘境情报拍卖',
    description: '一场秘境情报拍卖会，多份绝密情报竞拍，价高者得知古修洞府、上古传承所在。',
    category: 'special',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'pr-info-2-poor', text: '起拍价过高，只能旁观', wheelLabel: '旁观', weight: 100, conditions: [cond.spiritStonesBelow(800)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-info-2-basic', text: '以 800 灵石拍到一处中型秘境情报', wheelLabel: '中型秘境', weight: 70, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.setFlag('mid-realm-info', true), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-info-2-good', text: '以 3000 灵石拍到古修洞府坐标', wheelLabel: '古修洞府', weight: 30, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.setFlag('ancient-cave-locus', true), fx.addTalent({ talentId: 'lucky-star' }), fx.changeCultivationProgress(80), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-info-2-premium', text: '以 9000 灵石拍到上古传承详图', wheelLabel: '上古传承图', weight: 10, conditions: [cond.spiritStonesAtLeast(9000)], effects: [fx.spendSpiritStones(9000), fx.setFlag('ancient-heritage-detailed', true), fx.addTechnique('treasure-hunt-technique'), fx.addTitle('info-broker-patron'), fx.changeCultivationProgress(120), fx.advanceHumanTime(3)] }),
    ],
  }),

  // ============================================================
  // 八、拍卖竞价 (5)
  // ============================================================
  makeEvent({
    id: 'pr-auction-1',
    title: '拍卖会入门',
    description: '一场面向练气期修士的小型拍卖会，几件低阶灵器与丹药登场，价格亲民。',
    category: 'special',
    realmRange: [1, 3],
    results: [
      makeResult({ id: 'pr-auction-1-poor', text: '囊中羞涩，整场仅作看客', wheelLabel: '看客', weight: 100, conditions: [cond.spiritStonesBelow(40)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-auction-1-basic', text: '以 40 灵石拍得低阶灵符三张', wheelLabel: '低阶灵符', weight: 75, conditions: [cond.spiritStonesAtLeast(40)], effects: [fx.spendSpiritStones(40), fx.addArtifact({ artifact: { id: 'low-talisman', name: '低阶灵符', grade: 'mortal', years: 20, skills: ['微弱灵光'] } }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-auction-1-good', text: '以 150 灵石拍得一件普通灵器', wheelLabel: '普通灵器', weight: 35, conditions: [cond.spiritStonesAtLeast(150)], effects: [fx.spendSpiritStones(150), fx.addArtifact({ artifact: { id: 'common-spirit-art', name: '普通灵器', grade: 'spirit', years: 200, skills: ['灵力护体'] } }), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-auction-1-premium', text: '以 500 灵石拍得上品灵器', wheelLabel: '上品灵器', weight: 12, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addArtifact({ artifact: { id: 'fine-spirit-art', name: '上品灵器', grade: 'spirit', years: 500, skills: ['灵力护体', '聚灵'] } }), fx.addTalent({ talentId: 'lucky-star' }), fx.changeCultivationProgress(35), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'pr-auction-2',
    title: '灵器竞拍',
    description: '仙城灵器拍卖会，多件法宝登场，引来筑基期以上修士争相竞价。',
    category: 'artifact',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'pr-auction-2-poor', text: '起拍价过高，仅是围观', wheelLabel: '仅围观', weight: 100, conditions: [cond.spiritStonesBelow(300)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-auction-2-basic', text: '以 300 灵石拍得普通法宝', wheelLabel: '普通法宝', weight: 75, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addArtifact({ artifact: { id: 'common-treasure', name: '普通法宝', grade: 'treasure', years: 800, skills: ['灵光护体'] } }), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-auction-2-good', text: '以 1200 灵石拍得上品法宝', wheelLabel: '上品法宝', weight: 35, conditions: [cond.spiritStonesAtLeast(1200)], effects: [fx.spendSpiritStones(1200), fx.addArtifact({ artifact: { id: 'fine-treasure', name: '上品法宝', grade: 'treasure', years: 2000, skills: ['灵光护体', '镇魂'] } }), fx.addTalent({ talentId: 'lucky-star' }), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-auction-2-premium', text: '以 3500 灵石拍得极品法宝', wheelLabel: '极品法宝', weight: 12, conditions: [cond.spiritStonesAtLeast(3500)], effects: [fx.spendSpiritStones(3500), fx.addArtifact({ artifact: { id: 'premium-treasure', name: '极品法宝', grade: 'treasure', years: 5000, skills: ['灵光护体', '镇魂', '聚灵'] } }), fx.addTitle('auction-winner'), fx.changeCultivationProgress(90), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-auction-3',
    title: '古宝竞拍',
    description: '一场地下古宝拍卖会，几件来历不明的古宝登场，灵光暗藏、威压惊人。',
    category: 'artifact',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'pr-auction-3-poor', text: '古宝起拍价惊人，无法参与', wheelLabel: '无法参与', weight: 100, conditions: [cond.spiritStonesBelow(2000)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-auction-3-basic', text: '以 2000 灵石拍得一件普通古宝', wheelLabel: '普通古宝', weight: 70, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addArtifact({ artifact: { id: 'ancient-treasure-1', name: '普通古宝', grade: 'treasure', years: 5000, skills: ['远古威压'] } }), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-auction-3-good', text: '以 6000 灵石拍得上品古宝', wheelLabel: '上品古宝', weight: 30, conditions: [cond.spiritStonesAtLeast(6000)], effects: [fx.spendSpiritStones(6000), fx.addArtifact({ artifact: { id: 'ancient-treasure-2', name: '上品古宝', grade: 'immortal', years: 10000, skills: ['远古威压', '尘封之力'] } }), fx.addTalent({ talentId: 'treasure-eye' }), fx.changeCultivationProgress(100), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-auction-3-cursed', text: '以 8000 灵石拍得"无上古宝"，竟是邪物', wheelLabel: '邪物古宝', weight: 18, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.setFlag('cursed', true), fx.setFlag('injured', true), fx.addKarma(-20), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-auction-3-premium', text: '以 15000 灵石压倒群雄拍得极品古宝', wheelLabel: '极品古宝', weight: 8, conditions: [cond.spiritStonesAtLeast(15000)], effects: [fx.spendSpiritStones(15000), fx.addArtifact({ artifact: { id: 'ancient-treasure-3', name: '极品古宝', grade: 'immortal', years: 20000, skills: ['远古威压', '尘封之力', '法则之力'] } }), fx.addTitle('treasure-master'), fx.changeCultivationProgress(150), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-auction-4',
    title: '仙器竞拍',
    description: '仙城百年一度的大拍卖，压轴之物竟是一件仙器，引得合体期大能齐聚。',
    category: 'artifact',
    realmRange: [6, 11],
    oneShot: true,
    results: [
      makeResult({ id: 'pr-auction-4-poor', text: '仙器起拍价之高令大能咋舌，你连入场资格都无', wheelLabel: '无入场资格', weight: 100, conditions: [cond.spiritStonesBelow(10000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-auction-4-basic', text: '以 10000 灵石拍得一件仙材', wheelLabel: '仙材', weight: 60, conditions: [cond.spiritStonesAtLeast(10000)], effects: [fx.spendSpiritStones(10000), fx.addHerb('immortal-ore'), fx.addHerb('immortal-ore'), fx.changeCultivationProgress(80), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-auction-4-good', text: '以 30000 灵石拍得一件下品仙器', wheelLabel: '下品仙器', weight: 25, conditions: [cond.spiritStonesAtLeast(30000)], effects: [fx.spendSpiritStones(30000), fx.addArtifact({ artifact: { id: 'immortal-art-low', name: '下品仙器', grade: 'immortal', years: 30000, skills: ['仙力护体', '法则之力'] } }), fx.addTitle('immortal-treasure-owner'), fx.changeCultivationProgress(140), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-auction-4-premium', text: '以 80000 灵石压倒群雄拍得上品仙器', wheelLabel: '上品仙器', weight: 6, conditions: [cond.spiritStonesAtLeast(80000)], effects: [fx.spendSpiritStones(80000), fx.addArtifact({ artifact: { id: 'immortal-art-high', name: '上品仙器', grade: 'immortal', years: 80000, skills: ['仙力护体', '法则之力', '万法归一'] } }), fx.addTitle('immortal-treasure-master'), fx.addTrait('heaven-favored'), fx.changeCultivationProgress(220), fx.advanceHumanTime(4)] }),
    ],
  }),

  makeEvent({
    id: 'pr-auction-5',
    title: '黑市暗拍',
    description: '黑市深处一场暗拍正在进行，无底价、无叫价，价高者得，多件邪门之物登场。',
    category: 'wild',
    realmRange: [3, 7],
    results: [
      makeResult({ id: 'pr-auction-5-poor', text: '暗拍起价奇高，无力参与', wheelLabel: '无力参与', weight: 100, conditions: [cond.spiritStonesBelow(500)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-auction-5-basic', text: '以 500 灵石暗拍得魔门功法一部', wheelLabel: '魔门功法', weight: 60, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addTechnique('demonic-technique'), fx.addKarma(-20), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-auction-5-good', text: '以 2000 灵石暗拍得邪门法器', wheelLabel: '邪门法器', weight: 30, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addArtifact({ artifact: { id: 'demonic-art', name: '邪门法器', grade: 'treasure', years: 3000, skills: ['嗜血', '邪力'] } }), fx.addKarma(-30), fx.changeCultivationProgress(70), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-auction-5-premium', text: '以 6000 灵石暗拍得魔祖遗物', wheelLabel: '魔祖遗物', weight: 10, conditions: [cond.spiritStonesAtLeast(6000)], effects: [fx.spendSpiritStones(6000), fx.addArtifact({ artifact: { id: 'demonic-ancestor-relic', name: '魔祖遗物', grade: 'immortal', years: 20000, skills: ['嗜血', '邪力', '魔道法则'] } }), fx.addTrait('demonic-blessing'), fx.addTitle('demonic-patron'), fx.addKarma(-60), fx.changeCultivationProgress(120), fx.advanceHumanTime(3)] }),
    ],
  }),

  // ============================================================
  // 九、解毒/疗伤服务 (5)
  // ============================================================
  makeEvent({
    id: 'pr-healing-1',
    title: '解毒医师',
    description: '一名游方医师自称擅长解毒，看你所中之毒开价不同，价高者用上等药材。',
    category: 'special',
    realmRange: [1, 5],
    results: [
      makeResult({ id: 'pr-healing-1-poor', text: '出价太低，医师不愿接诊', wheelLabel: '不愿接诊', weight: 100, conditions: [cond.spiritStonesBelow(30)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-healing-1-basic', text: '以 30 灵石请医师用普通草药解毒', wheelLabel: '普通解毒', weight: 75, conditions: [cond.spiritStonesAtLeast(30)], effects: [fx.spendSpiritStones(30), fx.restoreHealth({ clearPoison: true }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-healing-1-good', text: '以 120 灵石请医师用上等灵药解毒', wheelLabel: '上等解毒', weight: 40, conditions: [cond.spiritStonesAtLeast(120)], effects: [fx.spendSpiritStones(120), fx.restoreHealth({ clearPoison: true, clearSevere: true }), fx.changeCultivationProgress(8), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-healing-1-premium', text: '以 400 灵石请医师用极品丹药调理', wheelLabel: '极品调理', weight: 12, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.clearNegativeFlags(), fx.addLifespan(20), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-healing-2',
    title: '神医诊疗',
    description: '一位成名神医坐诊，专治各类疑难杂症、修为反噬，价高者优先安排。',
    category: 'special',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'pr-healing-2-poor', text: '神医嫌礼金太少，不见客', wheelLabel: '不见客', weight: 100, conditions: [cond.spiritStonesBelow(200)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-healing-2-basic', text: '以 200 灵石请神医调理内伤', wheelLabel: '调理内伤', weight: 70, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.restoreHealth({ clearSevere: true }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-healing-2-good', text: '以 800 灵石请神医解除走火入魔', wheelLabel: '解除入魔', weight: 35, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.clearNegativeFlags(), fx.clearBreakthroughFail(), fx.changeCultivationProgress(25), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-healing-2-premium', text: '以 2500 灵石请神医全面调理经脉', wheelLabel: '全面调理', weight: 12, conditions: [cond.spiritStonesAtLeast(2500)], effects: [fx.spendSpiritStones(2500), fx.clearNegativeFlags(), fx.clearBreakthroughFail(), fx.clearRecentPill(), fx.addLifespan(50), fx.addTrait('healthy-meridians'), fx.changeCultivationProgress(50), fx.advanceHumanTime(4)] }),
    ],
  }),

  makeEvent({
    id: 'pr-healing-3',
    title: '仙医馆续命',
    description: '仙城仙医馆专售续命服务，从延长寿元到重塑法身，价格层层递增。',
    category: 'special',
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'pr-healing-3-poor', text: '续命费用之高令你咋舌，黯然离去', wheelLabel: '黯然离去', weight: 100, conditions: [cond.spiritStonesBelow(2000)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-healing-3-basic', text: '以 2000 灵石请仙医续命百年', wheelLabel: '续命百年', weight: 65, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addLifespan(100), fx.restoreHealth({ clearSevere: true, clearPoison: true }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-healing-3-good', text: '以 8000 灵石请仙医重塑法身', wheelLabel: '重塑法身', weight: 28, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.addLifespan(500), fx.clearNegativeFlags(), fx.addTrait('reborn-body'), fx.changeCultivationProgress(80), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-healing-3-quack', text: '以 5000 灵石请"仙医"续命，竟是庸医害命', wheelLabel: '庸医害命', weight: 20, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.setFlag('severelyInjured', true), fx.addLifespan(-50), fx.advanceHumanTime(2)], riskLevel: 'deadly' }),
      makeResult({ id: 'pr-healing-3-premium', text: '以 25000 灵石请仙医馆主亲自出手延寿千年', wheelLabel: '延寿千年', weight: 8, conditions: [cond.spiritStonesAtLeast(25000)], effects: [fx.spendSpiritStones(25000), fx.addLifespan(1000), fx.clearNegativeFlags(), fx.addTrait('longevity-blessing'), fx.addTitle('longevity-seeker'), fx.changeCultivationProgress(120), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'pr-healing-4',
    title: '灵魂损伤修复',
    description: '元神受创需特殊丹药修复，一名散修丹师愿意接单，价格视损伤程度而定。',
    category: 'special',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'pr-healing-4-poor', text: '灵魂修复丹药起价惊人，无力承担', wheelLabel: '无力承担', weight: 100, conditions: [cond.spiritStonesBelow(1500)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-healing-4-basic', text: '以 1500 灵石购入普通养魂丹', wheelLabel: '普通养魂丹', weight: 65, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.addPill('soul-nurture-pill'), fx.restoreHealth({ clearSevere: true }), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-healing-4-good', text: '以 5000 灵石购入上品凝魂丹', wheelLabel: '上品凝魂丹', weight: 28, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addPill('soul-condense-pill'), fx.clearNegativeFlags(), fx.addTrait('soul-strengthened'), fx.changeCultivationProgress(50), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-healing-4-premium', text: '以 15000 灵石购入极品归魂丹', wheelLabel: '极品归魂丹', weight: 10, conditions: [cond.spiritStonesAtLeast(15000)], effects: [fx.spendSpiritStones(15000), fx.addPill('soul-return-pill'), fx.clearNegativeFlags(), fx.addTrait('indestructible-soul'), fx.addLifespan(300), fx.changeCultivationProgress(100), fx.advanceHumanTime(4)] }),
    ],
  }),

  makeEvent({
    id: 'pr-healing-5',
    title: '道伤修复',
    description: '一名老修士擅长修复因突破失败留下的道伤，价格视道伤深浅而定。',
    category: 'special',
    realmRange: [3, 8],
    results: [
      makeResult({ id: 'pr-healing-5-poor', text: '道伤修复起价不菲，无法承担', wheelLabel: '无法承担', weight: 100, conditions: [cond.spiritStonesBelow(800)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-healing-5-basic', text: '以 800 灵石请老修士清理浅层道伤', wheelLabel: '浅层道伤', weight: 70, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.clearBreakthroughFail(), fx.restoreHealth({ clearSevere: true }), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-healing-5-good', text: '以 3000 灵石请老修士修复深层道伤', wheelLabel: '深层道伤', weight: 30, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.clearBreakthroughFail(), fx.clearNegativeFlags(), fx.addTrait('dao-wound-healed'), fx.changeCultivationProgress(60), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-healing-5-premium', text: '以 9000 灵石请老修士重铸道基', wheelLabel: '重铸道基', weight: 10, conditions: [cond.spiritStonesAtLeast(9000)], effects: [fx.spendSpiritStones(9000), fx.clearBreakthroughFail(), fx.clearNegativeFlags(), fx.addTrait('rebuilt-foundation'), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(120), fx.advanceHumanTime(5)] }),
    ],
  }),

  // ============================================================
  // 十、灵兽驯服食物 (4)
  // ============================================================
  makeEvent({
    id: 'pr-beast-tame-1',
    title: '灵兽食物采购',
    description: '灵兽坊出售各类灵兽饲料，从普通灵谷到极品灵肉，价格视品阶而定，驯服成功率亦随之提升。',
    category: 'beast-route',
    realmRange: [2, 6],
    routes: ['beast'],
    results: [
      makeResult({ id: 'pr-beast-tame-1-poor', text: '灵石不足，灵兽只能挨饿', wheelLabel: '灵兽挨饿', weight: 100, conditions: [cond.spiritStonesBelow(50)], effects: [fx.setFlag('beast-displeased', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-beast-tame-1-basic', text: '以 50 灵石购入普通灵谷', wheelLabel: '普通灵谷', weight: 75, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.setFlag('beast-fed', true), fx.changeBeastYears(20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-beast-tame-1-good', text: '以 200 灵石购入精制灵肉', wheelLabel: '精制灵肉', weight: 40, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.setFlag('beast-fed', true), fx.changeBeastYears(80), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-beast-tame-1-premium', text: '以 700 灵石购入极品灵兽丹', wheelLabel: '极品灵兽丹', weight: 15, conditions: [cond.spiritStonesAtLeast(700)], effects: [fx.spendSpiritStones(700), fx.setFlag('beast-fed', true), fx.changeBeastYears(300), fx.addTrait('beast-bond-deep'), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-beast-tame-2',
    title: '高阶妖兽驯服',
    description: '一名妖兽贩子手中有一只高阶妖兽幼崽待售，价格越高附赠的驯服食物越多，成功几率越高。',
    category: 'beast-route',
    realmRange: [3, 7],
    routes: ['beast'],
    results: [
      makeResult({ id: 'pr-beast-tame-2-poor', text: '妖兽起价过高，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(500)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-beast-tame-2-basic', text: '以 500 灵石购入妖兽幼崽与基础饲料', wheelLabel: '基础饲料', weight: 65, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.setFlag('beast-acquired', true), fx.setBeastYears(500), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-beast-tame-2-good', text: '以 2000 灵石购入幼崽与驯服丹药', wheelLabel: '驯服丹药', weight: 30, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.setFlag('beast-acquired', true), fx.setFlag('beast-tamed', true), fx.setBeastYears(1500), fx.addTrait('beast-bond-deep'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-beast-tame-2-fail', text: '以 1000 灵石购入幼崽但未配饲料，幼兽反噬', wheelLabel: '幼兽反噬', weight: 22, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-beast-tame-2-premium', text: '以 6000 灵石购入幼崽与极品驯服丹', wheelLabel: '极品驯服丹', weight: 10, conditions: [cond.spiritStonesAtLeast(6000)], effects: [fx.spendSpiritStones(6000), fx.setFlag('beast-acquired', true), fx.setFlag('beast-tamed', true), fx.setBeastYears(5000), fx.addTrait('beast-bond-deep'), fx.addTitle('beast-tamer'), fx.changeCultivationProgress(60), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-beast-tame-3',
    title: '仙兽驯养',
    description: '一处隐秘兽园出售仙兽幼崽，价格惊人，但附赠的驯养资源堪称豪华。',
    category: 'beast-route',
    realmRange: [5, 10],
    routes: ['beast'],
    results: [
      makeResult({ id: 'pr-beast-tame-3-poor', text: '仙兽起价之高令大能咋舌，无力承担', wheelLabel: '无力承担', weight: 100, conditions: [cond.spiritStonesBelow(8000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-beast-tame-3-basic', text: '以 8000 灵石购入仙兽幼崽与基础驯养', wheelLabel: '基础驯养', weight: 55, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.setFlag('beast-acquired', true), fx.setFlag('beast-tamed', true), fx.setBeastYears(8000), fx.addTrait('beast-bond-deep'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-beast-tame-3-good', text: '以 25000 灵石购入仙兽与全套驯养资源', wheelLabel: '全套驯养', weight: 22, conditions: [cond.spiritStonesAtLeast(25000)], effects: [fx.spendSpiritStones(25000), fx.setFlag('beast-acquired', true), fx.setFlag('beast-tamed', true), fx.setBeastYears(20000), fx.addTrait('beast-bond-deep'), fx.addTitle('beast-tamer'), fx.changeCultivationProgress(100), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'pr-beast-tame-3-premium', text: '以 60000 灵石购入仙兽与极品驯养丹', wheelLabel: '极品驯养', weight: 7, conditions: [cond.spiritStonesAtLeast(60000)], effects: [fx.spendSpiritStones(60000), fx.setFlag('beast-acquired', true), fx.setFlag('beast-tamed', true), fx.setBeastYears(50000), fx.addTrait('beast-bond-deep'), fx.addTitle('beast-master'), fx.addTalent({ talentId: 'beast-talent' }), fx.changeCultivationProgress(180), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'pr-beast-tame-4',
    title: '灵兽契约阵',
    description: '一名阵法师出售灵兽契约阵盘，价格越高阵盘品阶越高，契约效果越稳固。',
    category: 'beast-route',
    realmRange: [2, 7],
    routes: ['beast'],
    results: [
      makeResult({ id: 'pr-beast-tame-4-poor', text: '契约阵起价不菲，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(150)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-beast-tame-4-basic', text: '以 150 灵石购入普通契约阵', wheelLabel: '普通契约阵', weight: 75, conditions: [cond.spiritStonesAtLeast(150)], effects: [fx.spendSpiritStones(150), fx.setFlag('beast-contracted', true), fx.changeBeastYears(50), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-beast-tame-4-good', text: '以 600 灵石购入精制契约阵', wheelLabel: '精制契约阵', weight: 35, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.setFlag('beast-contracted', true), fx.addTrait('beast-bond-deep'), fx.changeBeastYears(200), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-beast-tame-4-premium', text: '以 2000 灵石购入极品契约阵', wheelLabel: '极品契约阵', weight: 12, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.setFlag('beast-contracted', true), fx.addTrait('beast-bond-deep'), fx.addTitle('beast-contract-master'), fx.changeBeastYears(800), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
    ],
  }),

  // ============================================================
  // 十一、渡劫准备材料 (2) + 突破辅助丹药 (2) + 真仙渡劫 (1) = 5
  // ============================================================
  makeEvent({
    id: 'pr-tribulation-prep-1',
    title: '渡劫准备',
    description: '飞升在即，你需要在渡劫前购置护身法宝与丹药，方能多一分把握。',
    category: 'tribulation',
    realmRange: [7, 9],
    results: [
      makeResult({ id: 'pr-tribulation-prep-1-poor', text: '囊中羞涩，只能赤手渡劫', wheelLabel: '赤手渡劫', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.setFlag('tribulationIllPrepared', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-tribulation-prep-1-basic', text: '以 100 灵石购入基础护身符与疗伤丹', wheelLabel: '基础准备', weight: 80, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addPill('tribulation-pill'), fx.setFlag('tribulationPrepared', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-tribulation-prep-1-good', text: '以 500 灵石购入上品护身法宝与极品丹药', wheelLabel: '充分准备', weight: 50, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addArtifact({ artifact: { id: 'trib-shield-1', name: '渡劫盾', grade: 'treasure', years: 5000, skills: ['雷霆护体'] } }), fx.addPill('heaven-tribulation-pill'), fx.setFlag('tribulationPrepared', true), fx.addTrait('tribulation-buff'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-tribulation-prep-1-perfect', text: '以 2000 灵石购入仙器级护身法宝，万全准备', wheelLabel: '万全准备', weight: 25, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addArtifact({ artifact: { id: 'trib-shield-2', name: '九天雷盾', grade: 'immortal', years: 20000, skills: ['雷霆护体', '法则之力'] } }), fx.addPill('immortal-tribulation-pill'), fx.setFlag('tribulationPrepared', true), fx.addTrait('tribulation-buff'), fx.addTrait('native-luck'), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'pr-tribulation-prep-2',
    title: '飞升仙劫准备',
    description: '真仙飞升在即，仙劫威压远超凡劫，必须购置顶级护身之物方能多一线生机。',
    category: 'tribulation',
    realmRange: [8, 10],
    results: [
      makeResult({ id: 'pr-tribulation-prep-2-poor', text: '仙劫准备之物天价，无力承担', wheelLabel: '无力承担', weight: 100, conditions: [cond.spiritStonesBelow(5000)], effects: [fx.setFlag('tribulationIllPrepared', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-tribulation-prep-2-basic', text: '以 5000 灵石购入仙级护身符与仙丹', wheelLabel: '仙级准备', weight: 60, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addPill('immortal-tribulation-pill'), fx.addArtifact({ artifact: { id: 'immortal-talisman', name: '仙级护身符', grade: 'immortal', years: 10000, skills: ['仙力护体'] } }), fx.setFlag('tribulationPrepared', true), fx.addTrait('tribulation-buff'), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-tribulation-prep-2-good', text: '以 20000 灵石购入极品仙器与极品仙丹', wheelLabel: '极品准备', weight: 25, conditions: [cond.spiritStonesAtLeast(20000)], effects: [fx.spendSpiritStones(20000), fx.addArtifact({ artifact: { id: 'immortal-shield-1', name: '九霄雷盾', grade: 'immortal', years: 30000, skills: ['雷霆护体', '法则之力', '万法归一'] } }), fx.addPill('immortal-tribulation-pill'), fx.setFlag('tribulationPrepared', true), fx.addTrait('tribulation-buff'), fx.addTrait('native-luck'), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'pr-tribulation-prep-2-fail', text: '以 10000 灵石购入"护身仙器"，竟是凡品伪装', wheelLabel: '凡品伪装', weight: 20, conditions: [cond.spiritStonesAtLeast(10000)], effects: [fx.spendSpiritStones(10000), fx.setFlag('tribulationIllPrepared', true), fx.addReputation(-15), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-tribulation-prep-2-perfect', text: '以 60000 灵石购入神级护身仙器，万全准备', wheelLabel: '神级准备', weight: 8, conditions: [cond.spiritStonesAtLeast(60000)], effects: [fx.spendSpiritStones(60000), fx.addArtifact({ artifact: { id: 'divine-shield', name: '九天玄黄盾', grade: 'divine', years: 80000, skills: ['雷霆护体', '法则之力', '万法归一', '天地护佑'] } }), fx.addPill('immortal-tribulation-pill'), fx.setFlag('tribulationPrepared', true), fx.addTrait('tribulation-buff'), fx.addTrait('native-luck'), fx.addTitle('ascension-ready'), fx.advanceHumanTime(7)] }),
    ],
  }),

  makeEvent({
    id: 'pr-breakthrough-pill-1',
    title: '筑基突破丹药',
    description: '临近筑基，一名丹师出售筑基辅助丹药，价格越高品阶越好，突破成功率越高。',
    category: 'alchemy',
    realmRange: [1, 2],
    results: [
      makeResult({ id: 'pr-breakthrough-pill-1-poor', text: '筑基丹起价不菲，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(50)], effects: [fx.setFlag('breakthrough-risk', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-breakthrough-pill-1-basic', text: '以 50 灵石购入普通筑基丹', wheelLabel: '普通筑基丹', weight: 70, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addPill('foundation-pill'), fx.setFlag('breakthrough-aided', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-breakthrough-pill-1-good', text: '以 200 灵石购入上品筑基丹', wheelLabel: '上品筑基丹', weight: 35, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addPill('heaven-foundation-pill'), fx.setFlag('breakthrough-aided', true), fx.addTrait('foundation-buff'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-breakthrough-pill-1-premium', text: '以 600 灵石购入极品筑基丹', wheelLabel: '极品筑基丹', weight: 12, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.addPill('legendary-foundation-pill'), fx.setFlag('breakthrough-aided', true), fx.addTrait('foundation-buff'), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(30), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-breakthrough-pill-2',
    title: '金丹突破丹药',
    description: '临近结丹，需要极品结丹辅助丹药才能确保万无一失。一名金丹期丹师愿意接单。',
    category: 'alchemy',
    realmRange: [2, 3],
    results: [
      makeResult({ id: 'pr-breakthrough-pill-2-poor', text: '结丹丹药起价惊人，无力承担', wheelLabel: '无力承担', weight: 100, conditions: [cond.spiritStonesBelow(300)], effects: [fx.setFlag('breakthrough-risk', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-breakthrough-pill-2-basic', text: '以 300 灵石购入普通结丹丹', wheelLabel: '普通结丹丹', weight: 70, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addPill('core-formation-pill'), fx.setFlag('breakthrough-aided', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-breakthrough-pill-2-good', text: '以 1200 灵石购入上品结丹丹', wheelLabel: '上品结丹丹', weight: 35, conditions: [cond.spiritStonesAtLeast(1200)], effects: [fx.spendSpiritStones(1200), fx.addPill('heaven-core-pill'), fx.setFlag('breakthrough-aided', true), fx.addTrait('core-formation-buff'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-breakthrough-pill-2-premium', text: '以 3500 灵石购入极品结丹丹', wheelLabel: '极品结丹丹', weight: 12, conditions: [cond.spiritStonesAtLeast(3500)], effects: [fx.spendSpiritStones(3500), fx.addPill('legendary-core-pill'), fx.setFlag('breakthrough-aided', true), fx.addTrait('core-formation-buff'), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(50), fx.advanceHumanTime(3)] }),
    ],
  }),

  // ============================================================
  // 十二、玄铁/灵晶/仙石采购 (4)
  // ============================================================
  makeEvent({
    id: 'pr-rare-buy-1',
    title: '玄铁采购',
    description: '一名矿商出售刚开采的玄铁，按品级定价，价格越高品级越好。',
    category: 'artifact',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'pr-rare-buy-1-poor', text: '玄铁起价过高，无力采购', wheelLabel: '无力采购', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-rare-buy-1-basic', text: '以 100 灵石购入普通玄铁一块', wheelLabel: '普通玄铁', weight: 75, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addHerb('rare-ore'), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-rare-buy-1-good', text: '以 400 灵石购入百年玄铁', wheelLabel: '百年玄铁', weight: 35, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.addHerb('millennium-ore'), fx.addTalent({ talentId: 'crafting-talent' }), fx.changeCultivationProgress(25), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-rare-buy-1-premium', text: '以 1200 灵石购入千年玄铁', wheelLabel: '千年玄铁', weight: 12, conditions: [cond.spiritStonesAtLeast(1200)], effects: [fx.spendSpiritStones(1200), fx.addHerb('millennium-ore'), fx.addHerb('millennium-ore'), fx.addTechnique('ore-master-technique'), fx.changeCultivationProgress(55), fx.advanceHumanTime(2)] }),
    ],
  }),

  makeEvent({
    id: 'pr-rare-buy-2',
    title: '灵晶采购',
    description: '灵晶是修士修炼上品能量源，一名商人手中有一批灵晶原石，按品级定价。',
    category: 'special',
    realmRange: [4, 8],
    results: [
      makeResult({ id: 'pr-rare-buy-2-poor', text: '灵晶起价之高令元婴咋舌，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(1000)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-rare-buy-2-basic', text: '以 1000 灵石购入下品灵晶一块', wheelLabel: '下品灵晶', weight: 70, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.addHerb('spirit-crystal-low'), fx.changeCultivationProgress(40), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-rare-buy-2-good', text: '以 4000 灵石购入中品灵晶', wheelLabel: '中品灵晶', weight: 30, conditions: [cond.spiritStonesAtLeast(4000)], effects: [fx.spendSpiritStones(4000), fx.addHerb('spirit-crystal-mid'), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(90), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-rare-buy-2-premium', text: '以 12000 灵石购入上品灵晶', wheelLabel: '上品灵晶', weight: 10, conditions: [cond.spiritStonesAtLeast(12000)], effects: [fx.spendSpiritStones(12000), fx.addHerb('spirit-crystal-high'), fx.addTechnique('crystal-cultivation-technique'), fx.addTitle('crystal-master'), fx.changeCultivationProgress(160), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-rare-buy-3',
    title: '仙石采购',
    description: '仙石是仙界通用修炼资源，凡界偶有流出。一名神秘商人出售仙石，价格高得惊人。',
    category: 'special',
    realmRange: [5, 10],
    results: [
      makeResult({ id: 'pr-rare-buy-3-poor', text: '仙石起价令人咋舌，无力承担', wheelLabel: '无力承担', weight: 100, conditions: [cond.spiritStonesBelow(5000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-rare-buy-3-basic', text: '以 5000 灵石购入下品仙石一块', wheelLabel: '下品仙石', weight: 60, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addHerb('immortal-stone-low'), fx.changeCultivationProgress(80), fx.addLifespan(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-rare-buy-3-good', text: '以 18000 灵石购入中品仙石', wheelLabel: '中品仙石', weight: 25, conditions: [cond.spiritStonesAtLeast(18000)], effects: [fx.spendSpiritStones(18000), fx.addHerb('immortal-stone-mid'), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(150), fx.addLifespan(150), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-rare-buy-3-premium', text: '以 50000 灵石购入上品仙石', wheelLabel: '上品仙石', weight: 8, conditions: [cond.spiritStonesAtLeast(50000)], effects: [fx.spendSpiritStones(50000), fx.addHerb('immortal-stone-high'), fx.addTechnique('immortal-cultivation-technique'), fx.addTitle('immortal-stone-master'), fx.addTrait('heaven-favored'), fx.changeCultivationProgress(250), fx.addLifespan(500), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'pr-rare-buy-4',
    title: '神铁采购',
    description: '一名神秘老者出售神铁碎片，自称得自上古神战场，价格之高连真仙都难承担。',
    category: 'artifact',
    realmRange: [6, 11],
    results: [
      makeResult({ id: 'pr-rare-buy-4-poor', text: '神铁碎片起价之高令大能咋舌', wheelLabel: '大能咋舌', weight: 100, conditions: [cond.spiritStonesBelow(15000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-rare-buy-4-basic', text: '以 15000 灵石购入神铁碎片一小块', wheelLabel: '神铁碎片', weight: 55, conditions: [cond.spiritStonesAtLeast(15000)], effects: [fx.spendSpiritStones(15000), fx.addHerb('divine-ore-fragment'), fx.addTalent({ talentId: 'crafting-talent' }), fx.changeCultivationProgress(120), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-rare-buy-4-good', text: '以 50000 灵石购入神铁原矿一块', wheelLabel: '神铁原矿', weight: 22, conditions: [cond.spiritStonesAtLeast(50000)], effects: [fx.spendSpiritStones(50000), fx.addHerb('divine-ore'), fx.addTechnique('divine-craft-technique'), fx.addTitle('divine-ore-master'), fx.changeCultivationProgress(200), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'pr-rare-buy-4-cursed', text: '以 30000 灵石购入"神铁"，竟是上古战场怨物', wheelLabel: '怨物反噬', weight: 18, conditions: [cond.spiritStonesAtLeast(30000)], effects: [fx.spendSpiritStones(30000), fx.setFlag('cursed', true), fx.setFlag('severelyInjured', true), fx.addKarma(-30), fx.advanceHumanTime(3)], riskLevel: 'deadly' }),
      makeResult({ id: 'pr-rare-buy-4-premium', text: '以 120000 灵石垄断整片神铁矿', wheelLabel: '垄断神铁矿', weight: 5, conditions: [cond.spiritStonesAtLeast(120000)], effects: [fx.spendSpiritStones(120000), fx.addHerb('divine-ore'), fx.addHerb('divine-ore'), fx.addHerb('divine-ore'), fx.addTechnique('divine-craft-technique'), fx.addTitle('divine-ore-tycoon'), fx.addTrait('heaven-favored'), fx.changeCultivationProgress(350), fx.advanceHumanTime(7)] }),
    ],
  }),

  // ============================================================
  // 十三、修炼资源采购 (1) + 寻宝向导 (2) + 传道师 (2) = 5
  // ============================================================
  makeEvent({
    id: 'pr-cultivation-buy-1',
    title: '修炼洞府租赁',
    description: '仙城一处灵脉上开辟的洞府群对外出租，价格视位置与灵气浓度而定。',
    category: 'special',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'pr-cultivation-buy-1-poor', text: '洞府租金不菲，只能露宿野外', wheelLabel: '露宿野外', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.setFlag('injured', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-cultivation-buy-1-basic', text: '以 100 灵石租赁外围洞府一年', wheelLabel: '外围洞府', weight: 75, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.changeCultivationProgress(25), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-cultivation-buy-1-good', text: '以 500 灵石租赁中层洞府', wheelLabel: '中层洞府', weight: 40, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addTrait('spirit-vein-resident'), fx.changeCultivationProgress(60), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-cultivation-buy-1-premium', text: '以 2000 灵石租赁核心洞府十年', wheelLabel: '核心洞府', weight: 15, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addTrait('spirit-vein-resident'), fx.addTrait('deep-meditation'), fx.changeCultivationProgress(130), fx.addLifespan(50), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-guide-1',
    title: '寻宝向导',
    description: '一名熟悉当地秘境的散修愿意充当向导，价格越高带你去的地方越好。',
    category: 'adventure',
    realmRange: [2, 6],
    results: [
      makeResult({ id: 'pr-guide-1-poor', text: '向导嫌弃报酬太少，转身离去', wheelLabel: '转身离去', weight: 100, conditions: [cond.spiritStonesBelow(50)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-guide-1-basic', text: '以 50 灵石雇向导带去普通灵地', wheelLabel: '普通灵地', weight: 75, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.changeCultivationProgress(15), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-guide-1-good', text: '以 250 灵石雇向导带去隐秘洞府', wheelLabel: '隐秘洞府', weight: 35, conditions: [cond.spiritStonesAtLeast(250)], effects: [fx.spendSpiritStones(250), fx.addHerb('rare-herb'), fx.addArtifact({ artifact: { id: 'cave-treasure', name: '洞府遗物', grade: 'spirit', years: 500, skills: ['灵力护体'] } }), fx.addTalent({ talentId: 'lucky-star' }), fx.changeCultivationProgress(35), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-guide-1-betray', text: '以 600 灵石雇向导，途中遇险被其抛弃', wheelLabel: '向导抛弃', weight: 20, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.setFlag('severelyInjured', true), fx.addKarma(-5), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'pr-guide-1-premium', text: '以 1500 灵石雇向导带去上古修士遗洞', wheelLabel: '上古遗洞', weight: 10, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.addHerb('millennium-herb'), fx.addArtifact({ artifact: { id: 'ancient-relic-treasure', name: '古修遗宝', grade: 'treasure', years: 3000, skills: ['远古威压', '尘封之力'] } }), fx.addTechnique('ancient-cultivation-technique'), fx.addTitle('treasure-hunter'), fx.changeCultivationProgress(80), fx.advanceHumanTime(4)] }),
    ],
  }),

  makeEvent({
    id: 'pr-guide-2',
    title: '古修传承向导',
    description: '一名自称知晓古修传承所在的隐世高人愿意带路，价格之高令人咋舌，但所得传闻惊人。',
    category: 'adventure',
    realmRange: [4, 9],
    results: [
      makeResult({ id: 'pr-guide-2-poor', text: '高人嫌弃报酬太少，闭门不见', wheelLabel: '闭门不见', weight: 100, conditions: [cond.spiritStonesBelow(2000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-guide-2-basic', text: '以 2000 灵石雇高人带去一处古修遗址', wheelLabel: '古修遗址', weight: 60, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addHerb('millennium-herb'), fx.addArtifact({ artifact: { id: 'ancient-ruin-treasure', name: '遗址遗宝', grade: 'treasure', years: 5000, skills: ['远古威压'] } }), fx.changeCultivationProgress(70), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-guide-2-good', text: '以 8000 灵石雇高人带去古修洞府', wheelLabel: '古修洞府', weight: 25, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.addHerb('immortal-herb'), fx.addArtifact({ artifact: { id: 'ancient-cave-treasure', name: '古修洞府宝', grade: 'immortal', years: 15000, skills: ['远古威压', '尘封之力'] } }), fx.addTechnique('ancient-cave-technique'), fx.addTitle('ancient-seeker'), fx.changeCultivationProgress(140), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'pr-guide-2-premium', text: '以 25000 灵石雇高人带去上古传承秘境', wheelLabel: '上古传承', weight: 8, conditions: [cond.spiritStonesAtLeast(25000)], effects: [fx.spendSpiritStones(25000), fx.addHerb('immortal-herb'), fx.addHerb('immortal-herb'), fx.addArtifact({ artifact: { id: 'ancient-heritage-treasure', name: '上古传承宝', grade: 'immortal', years: 30000, skills: ['远古威压', '尘封之力', '法则之力'] } }), fx.addTechnique('ancient-heritage-technique'), fx.addTitle('heritage-inheritor'), fx.addTrait('heaven-favored'), fx.changeCultivationProgress(220), fx.advanceHumanTime(5)] }),
    ],
  }),

  makeEvent({
    id: 'pr-lecturer-1',
    title: '传道师指点',
    description: '一名金丹期传道师开设小班讲道，价格越高讲解越深入，受益越多。',
    category: 'sect',
    realmRange: [1, 4],
    results: [
      makeResult({ id: 'pr-lecturer-1-poor', text: '讲道费用无力承担，错过机会', wheelLabel: '错过机会', weight: 100, conditions: [cond.spiritStonesBelow(60)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'pr-lecturer-1-basic', text: '以 60 灵石旁听普通讲道', wheelLabel: '普通讲道', weight: 75, conditions: [cond.spiritStonesAtLeast(60)], effects: [fx.spendSpiritStones(60), fx.changeCultivationProgress(20), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-lecturer-1-good', text: '以 250 灵石旁听深入讲道', wheelLabel: '深入讲道', weight: 40, conditions: [cond.spiritStonesAtLeast(250)], effects: [fx.spendSpiritStones(250), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(50), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-lecturer-1-premium', text: '以 800 灵石得传道师一对一指点', wheelLabel: '一对一指点', weight: 15, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addTalent({ talentId: 'cultivation-talent' }), fx.addTechnique('lecturer-insight'), fx.addTrait('enlightened'), fx.changeCultivationProgress(100), fx.advanceHumanTime(3)] }),
    ],
  }),

  makeEvent({
    id: 'pr-lecturer-2',
    title: '大能传道',
    description: '一位化神期大能开坛传道，名额有限，价高者得，传闻所得足以令人脱胎换骨。',
    category: 'sect',
    realmRange: [5, 10],
    oneShot: true,
    results: [
      makeResult({ id: 'pr-lecturer-2-poor', text: '大能传道费用之高令元婴咋舌', wheelLabel: '元婴咋舌', weight: 100, conditions: [cond.spiritStonesBelow(5000)], effects: [fx.advanceHumanTime(2)] }),
      makeResult({ id: 'pr-lecturer-2-basic', text: '以 5000 灵石旁听大能普通席位', wheelLabel: '普通席位', weight: 55, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addTalent({ talentId: 'cultivation-talent' }), fx.changeCultivationProgress(120), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'pr-lecturer-2-good', text: '以 18000 灵石购得大能近身席位', wheelLabel: '近身席位', weight: 22, conditions: [cond.spiritStonesAtLeast(18000)], effects: [fx.spendSpiritStones(18000), fx.addTalent({ talentId: 'cultivation-talent' }), fx.addTechnique('mahayana-insight'), fx.addTrait('enlightened'), fx.changeCultivationProgress(200), fx.advanceHumanTime(4)] }),
      makeResult({ id: 'pr-lecturer-2-premium', text: '以 50000 灵石得大能亲传道法', wheelLabel: '大能亲传', weight: 7, conditions: [cond.spiritStonesAtLeast(50000)], effects: [fx.spendSpiritStones(50000), fx.addTalent({ talentId: 'cultivation-talent' }), fx.addTechnique('mahayana-true-insight'), fx.addTrait('enlightened'), fx.addTrait('heaven-favored'), fx.addTitle('true-disciple'), fx.addDomain({ domain: { id: 'dao-domain', name: '大道领域' } }), fx.changeCultivationProgress(320), fx.advanceHumanTime(7)] }),
    ],
  }),
];
