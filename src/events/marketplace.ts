// src/events/marketplace.ts
// 集市/拍卖/交易事件 - 含伪随机灵石判定

import type { GameEvent } from '../types/event';
import { makeEvent, makeResult, cond, fx } from './helpers';

export const MARKETPLACE_EVENTS: GameEvent[] = [
  // === 路边集市淘宝 ===
  makeEvent({
    id: 'mk-street-stall-1',
    title: '路边小摊淘宝',
    description: '路过一处散修聚集的路边集市，几个小摊上摆着陈旧物件，似乎有人在此淘到过宝物。',
    category: 'special',
    realmRange: [1, 5],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-street-stall-1-broke', text: '囊中羞涩，只能远观', wheelLabel: '只能远观', weight: 100, conditions: [cond.spiritStonesBelow(20)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-street-stall-1-junk', text: '以 20 灵石淘到一袋旧物', wheelLabel: '一袋旧物', weight: 80, conditions: [cond.spiritStonesAtLeast(20)], effects: [fx.spendSpiritStones(20), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-street-stall-1-find', text: '以 80 灵石淘到一枚残破符箓', wheelLabel: '残破符箓', weight: 40, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addArtifact({ artifact: { id: 'street-talisman', name: '残破符箓', grade: 'mortal', years: 50, skills: ['微弱灵光'] } }), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'mk-street-stall-1-treasure', text: '以 200 灵石淘到一件被埋没的灵器', wheelLabel: '埋没灵器', weight: 15, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addArtifact({ artifact: { id: 'street-hidden-spirit-art', name: '蒙尘灵器', grade: 'spirit', years: 300, skills: ['灵力复苏'] } }), fx.addTalent({ talentId: 'lucky-star' }), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'mk-street-stall-1-skip', text: '仔细端详后选择离开', wheelLabel: '谨慎离开', weight: 30, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-street-stall-2',
    title: '散修地摊',
    description: '城外空地上有一排散修地摊，各色灵材、丹方、半成品法器随意摆放，价格似乎比城里便宜。',
    category: 'wild',
    realmRange: [1, 6],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-street-stall-2-poor', text: '灵石不足，无法采购', wheelLabel: '灵石不足', weight: 100, conditions: [cond.spiritStonesBelow(30)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-street-stall-2-herbs', text: '以 30 灵石购入一批常见灵材', wheelLabel: '常见灵材', weight: 90, conditions: [cond.spiritStonesAtLeast(30)], effects: [fx.spendSpiritStones(30), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-street-stall-2-rare', text: '以 150 灵石买到一株罕见灵材', wheelLabel: '罕见灵材', weight: 45, conditions: [cond.spiritStonesAtLeast(150)], effects: [fx.spendSpiritStones(150), fx.addHerb('rare-herb'), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'mk-street-stall-2-recipe', text: '以 400 灵石买到一张失传丹方', wheelLabel: '失传丹方', weight: 18, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.addTechnique('lost-pill-recipe'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'mk-street-stall-2-fight', text: '与另一买家争抢货物，发生口角', wheelLabel: '争抢冲突', weight: 25, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-street-stall-3',
    title: '古旧地摊',
    description: '集市深处一名蒙面老者摆着古旧地摊，物件看似破烂，但灵光暗藏。',
    category: 'special',
    realmRange: [2, 7],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-street-stall-3-broke', text: '价格奇高，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-street-stall-3-rune', text: '以 100 灵石购入一枚古旧符文', wheelLabel: '古旧符文', weight: 70, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addArtifact({ artifact: { id: 'ancient-rune-stone', name: '古旧符文石', grade: 'spirit', years: 800, skills: ['远古符文'] } }), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'mk-street-stall-3-jade', text: '以 350 灵石购入一枚玉简', wheelLabel: '神秘玉简', weight: 35, conditions: [cond.spiritStonesAtLeast(350)], effects: [fx.spendSpiritStones(350), fx.addTechnique('ancient-jade-technique'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'mk-street-stall-3-treasure', text: '以 800 灵石购入一件来历不明的古宝', wheelLabel: '来历古宝', weight: 12, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addArtifact({ artifact: { id: 'mysterious-ancient-treasure', name: '神秘古宝', grade: 'treasure', years: 3000, skills: ['远古威压', '尘封之力'] } }), fx.addTrait('treasure-eye'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'mk-street-stall-3-cursed', text: '购入之物竟是邪物，反噬自身', wheelLabel: '邪物反噬', weight: 18, effects: [fx.setFlag('cursed', true), fx.changeCultivationProgress(-20), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 灵材商铺 ===
  makeEvent({
    id: 'mk-spirit-shop-1',
    title: '灵材商铺',
    description: '城内一家老字号灵材铺，货架上各色灵材分门别类，价格公道。',
    category: 'special',
    realmRange: [1, 6],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-spirit-shop-1-none', text: '店内灵石不足，仅是浏览', wheelLabel: '仅浏览', weight: 100, conditions: [cond.spiritStonesBelow(50)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-spirit-shop-1-basic', text: '以 50 灵石采购一批基础灵材', wheelLabel: '基础灵材', weight: 90, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.addHerb('common-herb')] }),
      makeResult({ id: 'mk-spirit-shop-1-good', text: '以 200 灵石采购珍品灵材', wheelLabel: '珍品灵材', weight: 55, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'mk-spirit-shop-1-top', text: '以 600 灵石购入千年灵药', wheelLabel: '千年灵药', weight: 20, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.addHerb('millennium-herb'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(25)] }),
      makeResult({ id: 'mk-spirit-shop-1-leave', text: '今日无所获，转身离开', wheelLabel: '转身离开', weight: 60, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-spirit-shop-2',
    title: '灵材批发商',
    description: '一名灵材批发商正在处理大量库存，按袋出售，价格远低于市价。',
    category: 'special',
    realmRange: [2, 7],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-spirit-shop-2-poor', text: '批发起价过高，无力参与', wheelLabel: '起价过高', weight: 100, conditions: [cond.spiritStonesBelow(300)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-spirit-shop-2-small', text: '以 300 灵石批发一小袋灵材', wheelLabel: '小袋批发', weight: 80, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.addHerb('common-herb'), fx.addHerb('rare-herb')] }),
      makeResult({ id: 'mk-spirit-shop-2-medium', text: '以 800 灵石批发一中袋珍稀灵材', wheelLabel: '中袋珍稀', weight: 50, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('millennium-herb'), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'mk-spirit-shop-2-bulk', text: '以 2000 灵石批发大宗灵材', wheelLabel: '大宗灵材', weight: 18, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.addTechnique('herb-master-technique'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'mk-spirit-shop-2-leave', text: '嫌批发价仍高，转身离开', wheelLabel: '转身离开', weight: 60, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-spirit-shop-3',
    title: '灵材商人打折',
    description: '一名游商称急用灵石，将手头珍稀灵材半价出售，但货物来历可疑。',
    category: 'special',
    realmRange: [3, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-spirit-shop-3-broke', text: '半价仍买不起，错过机会', wheelLabel: '错过机会', weight: 100, conditions: [cond.spiritStonesBelow(250)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-spirit-shop-3-deal', text: '以 250 灵石半价购入珍稀灵材', wheelLabel: '半价珍材', weight: 75, conditions: [cond.spiritStonesAtLeast(250)], effects: [fx.spendSpiritStones(250), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'mk-spirit-shop-3-stolen', text: '以 600 灵石购入大宗，事后得知是赃物', wheelLabel: '赃物缠身', weight: 25, conditions: [cond.spiritStonesAtLeast(600)], effects: [fx.spendSpiritStones(600), fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.setFlag('wanted-by-sect', true), fx.addKarma(-20), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-spirit-shop-3-trap', text: '付钱后商人化身邪修，劫财伤人', wheelLabel: '邪修劫财', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('robbed', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  // === 丹药拍卖 ===
  makeEvent({
    id: 'mk-auction-pill-1',
    title: '丹药拍卖',
    description: '一场小型丹药拍卖会正在进行，几枚筑基丹引人注目。',
    category: 'alchemy',
    realmRange: [1, 5],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-auction-pill-1-watch', text: '囊中羞涩，只能旁观', wheelLabel: '只能旁观', weight: 100, conditions: [cond.spiritStonesBelow(50)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-pill-1-basic', text: '以 50 灵石拍到普通筑基丹', wheelLabel: '普通丹药', weight: 80, conditions: [cond.spiritStonesAtLeast(50)], effects: [fx.spendSpiritStones(50), fx.addPill('foundation-pill'), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'mk-auction-pill-1-premium', text: '以 200 灵石拍到上品筑基丹', wheelLabel: '上品丹药', weight: 50, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addPill('heaven-foundation-pill'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'mk-auction-pill-1-top', text: '以 500 灵石拍到极品丹药', wheelLabel: '极品丹药', weight: 20, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addPill('legendary-pill'), fx.changeCultivationProgress(80), fx.addTalent({ talentId: 'lucky-star' })] }),
      makeResult({ id: 'mk-auction-pill-1-conflict', text: '与人抢拍，发生冲突', wheelLabel: '抢拍冲突', weight: 30, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-auction-pill-2',
    title: '大型丹药拍卖会',
    description: '仙城内举办大型丹药拍卖，金丹期以上的丹药齐聚一堂，引来众多高人。',
    category: 'alchemy',
    realmRange: [3, 7],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-auction-pill-2-watch', text: '境界不足，只能旁观学习', wheelLabel: '旁观学习', weight: 100, conditions: [cond.spiritStonesBelow(500)], effects: [fx.changeCultivationProgress(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-pill-2-golden', text: '以 500 灵石拍到金丹期丹药', wheelLabel: '金丹丹药', weight: 70, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addPill('golden-core-pill'), fx.changeCultivationProgress(35)] }),
      makeResult({ id: 'mk-auction-pill-2-premium', text: '以 1500 灵石拍到上品金丹丹药', wheelLabel: '上品金丹丹', weight: 40, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.addPill('premium-golden-pill'), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'mk-auction-pill-2-legend', text: '以 4000 灵石拍到极品凝婴丹', wheelLabel: '极品凝婴丹', weight: 15, conditions: [cond.spiritStonesAtLeast(4000)], effects: [fx.spendSpiritStones(4000), fx.addPill('legendary-nascent-pill'), fx.changeCultivationProgress(120), fx.addTrait('pill-resistance')] }),
      makeResult({ id: 'mk-auction-pill-2-ambush', text: '拍得重宝后被人盯上，险些遭劫', wheelLabel: '险遭抢劫', weight: 25, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-auction-pill-3',
    title: '极品丹药拍卖',
    description: '百年一遇的极品丹药现世拍卖，元婴老祖、化神大能齐聚一堂。',
    category: 'alchemy',
    realmRange: [5, 10],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkAuctionPill3Done')],
    results: [
      makeResult({ id: 'mk-auction-pill-3-watch', text: '灵石不足，只能观摩大能风采', wheelLabel: '观摩大能', weight: 100, conditions: [cond.spiritStonesBelow(2000)], effects: [fx.changeCultivationProgress(10), fx.setFlag('mkAuctionPill3Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-pill-3-soul', text: '以 2000 灵石拍到元婴期丹药', wheelLabel: '元婴丹药', weight: 60, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addPill('nascent-soul-pill'), fx.changeCultivationProgress(60), fx.setFlag('mkAuctionPill3Done', true)] }),
      makeResult({ id: 'mk-auction-pill-3-premium', text: '以 6000 灵石拍到极品化神丹', wheelLabel: '极品化神丹', weight: 30, conditions: [cond.spiritStonesAtLeast(6000)], effects: [fx.spendSpiritStones(6000), fx.addPill('deity-transform-pill'), fx.changeCultivationProgress(120), fx.addTrait('pill-resistance'), fx.setFlag('mkAuctionPill3Done', true)] }),
      makeResult({ id: 'mk-auction-pill-3-immortal', text: '以 15000 灵石拍到仙丹', wheelLabel: '传说中的仙丹', weight: 8, conditions: [cond.spiritStonesAtLeast(15000)], effects: [fx.spendSpiritStones(15000), fx.addPill('immortal-pill'), fx.changeCultivationProgress(250), fx.addTrait('immortal-fate'), fx.addLifespan(500), fx.setFlag('mkAuctionPill3Done', true)] }),
      makeResult({ id: 'mk-auction-pill-3-enmity', text: '与化神大能抢拍，结下梁子', wheelLabel: '结下梁子', weight: 18, effects: [fx.setFlag('hated-by-senior', true), fx.setFlag('mkAuctionPill3Done', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 法器拍卖 ===
  makeEvent({
    id: 'mk-auction-art-1',
    title: '法器拍卖',
    description: '一场法器拍卖会，各式飞剑、防具、灵器琳琅满目。',
    category: 'artifact',
    realmRange: [1, 5],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-auction-art-1-watch', text: '灵石不足，只能观摩', wheelLabel: '只能观摩', weight: 100, conditions: [cond.spiritStonesBelow(80)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-art-1-spirit', text: '以 80 灵石拍到一件灵器', wheelLabel: '灵器', weight: 75, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addArtifact({ artifact: { id: 'auction-spirit-art', name: '拍卖灵器', grade: 'spirit', years: 200, skills: ['灵力护体'] } }), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'mk-auction-art-1-treasure', text: '以 300 灵石拍到一件宝器', wheelLabel: '宝器', weight: 40, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addArtifact({ artifact: { id: 'auction-treasure-art', name: '拍卖宝器', grade: 'treasure', years: 800, skills: ['宝光', '灵力凝聚'] } }), fx.changeCultivationProgress(25)] }),
      makeResult({ id: 'mk-auction-art-1-top', text: '以 800 灵石拍到一件上品宝器', wheelLabel: '上品宝器', weight: 18, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addArtifact({ artifact: { id: 'auction-premium-treasure', name: '上品宝器', grade: 'treasure', years: 1500, skills: ['威压', '灵光护主', '识主'] } }), fx.addTrait('artifact-affinity'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'mk-auction-art-1-fake', text: '拍得的法器竟是赝品', wheelLabel: '买到赝品', weight: 22, effects: [fx.setFlag('scammed', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-auction-art-2',
    title: '古宝拍卖',
    description: '一处地下拍卖行举办古宝拍卖，传说中的远古法宝吸引各方强者。',
    category: 'artifact',
    realmRange: [3, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkAuctionArt2Done')],
    results: [
      makeResult({ id: 'mk-auction-art-2-watch', text: '古宝起拍惊人，只能旁观', wheelLabel: '只能旁观', weight: 100, conditions: [cond.spiritStonesBelow(500)], effects: [fx.setFlag('mkAuctionArt2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-art-2-common', text: '以 500 灵石拍到普通古宝', wheelLabel: '普通古宝', weight: 65, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addArtifact({ artifact: { id: 'common-ancient-art', name: '普通古宝', grade: 'treasure', years: 2000, skills: ['远古威压'] } }), fx.changeCultivationProgress(25), fx.setFlag('mkAuctionArt2Done', true)] }),
      makeResult({ id: 'mk-auction-art-2-rare', text: '以 1800 灵石拍到上品古宝', wheelLabel: '上品古宝', weight: 35, conditions: [cond.spiritStonesAtLeast(1800)], effects: [fx.spendSpiritStones(1800), fx.addArtifact({ artifact: { id: 'rare-ancient-art', name: '上品古宝', grade: 'treasure', years: 5000, skills: ['远古威压', '神识加成'] } }), fx.changeCultivationProgress(60), fx.setFlag('mkAuctionArt2Done', true)] }),
      makeResult({ id: 'mk-auction-art-2-immortal', text: '以 5000 灵石拍到仙器残片', wheelLabel: '仙器残片', weight: 12, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addArtifact({ artifact: { id: 'immortal-fragment-art', name: '仙器残片', grade: 'immortal', years: 10000, skills: ['仙气残留', '神威', '不灭'] } }), fx.addTrait('artifact-affinity'), fx.changeCultivationProgress(100), fx.setFlag('mkAuctionArt2Done', true)] }),
      makeResult({ id: 'mk-auction-art-2-enmity', text: '与豪门世家抢拍，结下深仇', wheelLabel: '结下深仇', weight: 20, effects: [fx.setFlag('hated-by-noble', true), fx.setFlag('mkAuctionArt2Done', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-auction-art-3',
    title: '仙器现世',
    description: '据说有完整仙器现世拍卖，整座仙城为之轰动，无数大能齐聚。',
    category: 'artifact',
    realmRange: [7, 12],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkAuctionArt3Done')],
    results: [
      makeResult({ id: 'mk-auction-art-3-watch', text: '仙器起拍天价，只能远观', wheelLabel: '只能远观', weight: 100, conditions: [cond.spiritStonesBelow(10000)], effects: [fx.changeCultivationProgress(15), fx.setFlag('mkAuctionArt3Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-art-3-immortal', text: '以 10000 灵石拍到仙器', wheelLabel: '仙器', weight: 30, conditions: [cond.spiritStonesAtLeast(10000)], effects: [fx.spendSpiritStones(10000), fx.addArtifact({ artifact: { id: 'real-immortal-art', name: '完整仙器', grade: 'immortal', years: 20000, skills: ['仙气环绕', '神威', '不灭', '通灵'] } }), fx.changeCultivationProgress(150), fx.addTrait('immortal-fate'), fx.setFlag('mkAuctionArt3Done', true)] }),
      makeResult({ id: 'mk-auction-art-3-divine', text: '以 30000 灵石拍到神物级法宝', wheelLabel: '神物法宝', weight: 10, conditions: [cond.spiritStonesAtLeast(30000)], effects: [fx.spendSpiritStones(30000), fx.addArtifact({ artifact: { id: 'divine-art', name: '神物法宝', grade: 'divine', years: 50000, skills: ['神威', '不灭', '通灵', '识主', '神识共鸣'] } }), fx.addTrait('immortal-fate'), fx.addLifespan(1000), fx.changeCultivationProgress(300), fx.setFlag('mkAuctionArt3Done', true)] }),
      makeResult({ id: 'mk-auction-art-3-ambush', text: '拍得仙器后被多名大能围杀', wheelLabel: '大能围杀', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('hated-by-immortals', true), fx.setFlag('mkAuctionArt3Done', true), fx.advanceHumanTime(2)], riskLevel: 'deadly' }),
      makeResult({ id: 'mk-auction-art-3-death', text: '在抢拍冲突中陨落', wheelLabel: '陨落', weight: 12, effects: [fx.death('陨落于仙器拍卖冲突'), fx.setFlag('mkAuctionArt3Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 灵兽交易 ===
  makeEvent({
    id: 'mk-auction-beast-1',
    title: '灵兽拍卖',
    description: '一场灵兽拍卖会，各式幼兽、灵宠待价而沽。',
    category: 'special',
    realmRange: [1, 6],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-auction-beast-1-watch', text: '囊中羞涩，只能旁观', wheelLabel: '只能旁观', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-beast-1-common', text: '以 100 灵石买到一只普通灵宠', wheelLabel: '普通灵宠', weight: 75, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.addTrait('beast-affinity'), fx.changeCultivationProgress(10)] }),
      makeResult({ id: 'mk-auction-beast-1-rare', text: '以 400 灵石买到一只罕见灵兽', wheelLabel: '罕见灵兽', weight: 35, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.addTalent({ talentId: 'beast-tamer' }), fx.addTrait('beast-friend'), fx.changeCultivationProgress(25)] }),
      makeResult({ id: 'mk-auction-beast-1-king', text: '以 1000 灵石拍到一只灵兽幼王', wheelLabel: '灵兽幼王', weight: 15, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.addTrait('beast-king-affinity'), fx.addTrait('beast-friend'), fx.addBloodline('ancient-beast'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'mk-auction-beast-1-escape', text: '灵兽挣脱囚笼，混乱中受伤', wheelLabel: '灵兽暴动', weight: 20, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-auction-beast-2',
    title: '神兽幼崽拍卖',
    description: '传闻有神兽幼崽现世拍卖，引来无数强者围观。',
    category: 'special',
    realmRange: [4, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkAuctionBeast2Done')],
    results: [
      makeResult({ id: 'mk-auction-beast-2-watch', text: '神兽幼崽起价惊人，只能旁观', wheelLabel: '只能旁观', weight: 100, conditions: [cond.spiritStonesBelow(3000)], effects: [fx.setFlag('mkAuctionBeast2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-beast-2-buy', text: '以 3000 灵石拍到神兽幼崽', wheelLabel: '神兽幼崽', weight: 25, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.addTrait('beast-king-affinity'), fx.addBloodline('divine-beast'), fx.addTrait('beast-friend'), fx.changeCultivationProgress(80), fx.setFlag('mkAuctionBeast2Done', true)] }),
      makeResult({ id: 'mk-auction-beast-2-fail', text: '竞拍失败，幼崽归豪门', wheelLabel: '竞拍失败', weight: 50, effects: [fx.setFlag('mkAuctionBeast2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-beast-2-revolt', text: '神兽幼崽暴动，伤及旁观者', wheelLabel: '幼崽暴动', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('mkAuctionBeast2Done', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  // === 黑市交易 ===
  makeEvent({
    id: 'mk-blackmarket-1',
    title: '黑市入口',
    description: '一处隐秘黑市的入口，只有魔道或散修方能进入，里面货物来源复杂。',
    category: 'wild',
    realmRange: [2, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.anyOf(cond.factionIs('demonic'), cond.factionIs('wild'))],
    results: [
      makeResult({ id: 'mk-blackmarket-1-enter', text: '顺利进入黑市', wheelLabel: '进入黑市', weight: 80, effects: [fx.setFlag('blackmarket-access', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-blackmarket-1-shakedown', text: '入门被勒索保护费', wheelLabel: '被勒索', weight: 40, effects: [fx.spendSpiritStones(50), fx.setFlag('blackmarket-access', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-blackmarket-1-reject', text: '拒绝勒索，发生冲突', wheelLabel: '冲突', weight: 20, effects: [fx.setFlag('injured', true), fx.setFlag('blackmarket-enemy', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-blackmarket-2',
    title: '黑市丹药',
    description: '黑市深处一处丹药摊位，丹方不明、来历可疑，但价格低廉。',
    category: 'alchemy',
    realmRange: [2, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.anyOf(cond.factionIs('demonic'), cond.factionIs('wild'), cond.hasFlag('blackmarket-access'))],
    results: [
      makeResult({ id: 'mk-blackmarket-2-broke', text: '黑市灵石不足，无法购买', wheelLabel: '灵石不足', weight: 100, conditions: [cond.spiritStonesBelow(80)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-blackmarket-2-cheap', text: '以 80 灵石购入廉价丹药', wheelLabel: '廉价丹药', weight: 70, conditions: [cond.spiritStonesAtLeast(80)], effects: [fx.spendSpiritStones(80), fx.addPill('blackmarket-pill'), fx.changeCultivationProgress(20), fx.addKarma(-10)] }),
      makeResult({ id: 'mk-blackmarket-2-good', text: '以 300 灵石购入禁丹', wheelLabel: '禁丹', weight: 35, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addPill('forbidden-pill'), fx.changeCultivationProgress(60), fx.addKarma(-30), fx.setFlag('forbidden-pill-taken', true)] }),
      makeResult({ id: 'mk-blackmarket-2-fake', text: '丹药是假货，服用后中毒', wheelLabel: '中毒', weight: 25, effects: [fx.setFlag('poisoned', true), fx.setFlag('scammed', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-blackmarket-3',
    title: '黑市法器',
    description: '黑市一角摆着几件来历不明的法器，多是赃物或邪修遗物。',
    category: 'artifact',
    realmRange: [3, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.anyOf(cond.factionIs('demonic'), cond.factionIs('wild'), cond.hasFlag('blackmarket-access'))],
    results: [
      makeResult({ id: 'mk-blackmarket-3-poor', text: '黑市法器价格惊人，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(200)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-blackmarket-3-stolen', text: '以 200 灵石购入赃物法器', wheelLabel: '赃物法器', weight: 65, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addArtifact({ artifact: { id: 'stolen-art', name: '赃物法器', grade: 'spirit', years: 300, skills: ['灵力'] } }), fx.addKarma(-15), fx.changeCultivationProgress(15)] }),
      makeResult({ id: 'mk-blackmarket-3-evil', text: '以 700 灵石购入邪修法器', wheelLabel: '邪修法器', weight: 30, conditions: [cond.spiritStonesAtLeast(700)], effects: [fx.spendSpiritStones(700), fx.addArtifact({ artifact: { id: 'evil-art', name: '邪修法器', grade: 'treasure', years: 1000, skills: ['魔气', '嗜血'] } }), fx.addKarma(-40), fx.addTrait('evil-aura'), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'mk-blackmarket-3-trace', text: '购买赃物被原主追查', wheelLabel: '原主追查', weight: 22, effects: [fx.setFlag('wanted-by-sect', true), fx.addKarma(-10), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-blackmarket-4',
    title: '黑市情报',
    description: '黑市中有情报贩子兜售各类隐秘消息，价格不菲但真假难辨。',
    category: 'special',
    realmRange: [2, 10],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.anyOf(cond.factionIs('demonic'), cond.factionIs('wild'), cond.hasFlag('blackmarket-access'))],
    results: [
      makeResult({ id: 'mk-blackmarket-4-broke', text: '情报价格惊人，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-blackmarket-4-rumor', text: '以 100 灵石买下流言情报', wheelLabel: '流言情报', weight: 75, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.changeCultivationProgress(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-blackmarket-4-secret', text: '以 400 灵石买到秘境线索', wheelLabel: '秘境线索', weight: 35, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.setFlag('secret-realm-clue', true), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'mk-blackmarket-4-rare', text: '以 1000 灵石买到重大机密', wheelLabel: '重大机密', weight: 15, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.setFlag('major-intel', true), fx.addTalent({ talentId: 'sharp-mind' }), fx.changeCultivationProgress(40)] }),
      makeResult({ id: 'mk-blackmarket-4-fake', text: '情报是假的，被骗灵石', wheelLabel: '假情报', weight: 25, effects: [fx.setFlag('scammed', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 情报买卖 ===
  makeEvent({
    id: 'mk-info-broker-1',
    title: '情报商人',
    description: '一名蒙面情报商人拦住你，称有关于你的家族或仇人的隐秘消息出售。',
    category: 'special',
    realmRange: [1, 8],
    results: [
      makeResult({ id: 'mk-info-broker-1-poor', text: '情报起价过高，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(150)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-info-broker-1-trivial', text: '以 150 灵石买下普通情报', wheelLabel: '普通情报', weight: 80, conditions: [cond.spiritStonesAtLeast(150)], effects: [fx.spendSpiritStones(150), fx.changeCultivationProgress(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-info-broker-1-key', text: '以 500 灵石买到关键情报', wheelLabel: '关键情报', weight: 35, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.setFlag('key-intel', true), fx.addTalent({ talentId: 'sharp-mind' }), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'mk-info-broker-1-vital', text: '以 1500 灵石买到惊天秘闻', wheelLabel: '惊天秘闻', weight: 12, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.setFlag('world-shaking-intel', true), fx.addTalent({ talentId: 'sharp-mind' }), fx.addReputation(50), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'mk-info-broker-1-trap', text: '情报是诱饵，险些落入陷阱', wheelLabel: '情报陷阱', weight: 20, effects: [fx.setFlag('injured', true), fx.setFlag('scammed', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-info-broker-2',
    title: '秘境情报',
    description: '一名神秘老者称掌握一处即将开启的秘境详细情报，愿以重金出售。',
    category: 'special',
    realmRange: [3, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkInfoBroker2Done')],
    results: [
      makeResult({ id: 'mk-info-broker-2-poor', text: '秘境情报起价惊人，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(800)], effects: [fx.setFlag('mkInfoBroker2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-info-broker-2-buy', text: '以 800 灵石买到秘境情报', wheelLabel: '秘境情报', weight: 50, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.setFlag('secret-realm-clue', true), fx.setFlag('secret-realm-advanced-info', true), fx.changeCultivationProgress(30), fx.setFlag('mkInfoBroker2Done', true)] }),
      makeResult({ id: 'mk-info-broker-2-vital', text: '以 2500 灵石买到秘境核心情报', wheelLabel: '核心情报', weight: 18, conditions: [cond.spiritStonesAtLeast(2500)], effects: [fx.spendSpiritStones(2500), fx.setFlag('secret-realm-clue', true), fx.setFlag('secret-realm-core-info', true), fx.addTalent({ talentId: 'sharp-mind' }), fx.addLifespan(100), fx.changeCultivationProgress(60), fx.setFlag('mkInfoBroker2Done', true)] }),
      makeResult({ id: 'mk-info-broker-2-fake', text: '情报是伪造的，被骗巨款', wheelLabel: '伪造情报', weight: 25, effects: [fx.setFlag('scammed', true), fx.setFlag('mkInfoBroker2Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 雇佣保镖 ===
  makeEvent({
    id: 'mk-bodyguard-1',
    title: '雇佣保镖',
    description: '前往危险之地前，可以在佣兵堂雇佣几名保镖护送。',
    category: 'special',
    realmRange: [1, 7],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-bodyguard-1-poor', text: '雇佣费用不足，无法雇佣', wheelLabel: '无力雇佣', weight: 100, conditions: [cond.spiritStonesBelow(100)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bodyguard-1-normal', text: '以 100 灵石雇佣普通保镖', wheelLabel: '普通保镖', weight: 80, conditions: [cond.spiritStonesAtLeast(100)], effects: [fx.spendSpiritStones(100), fx.setFlag('has-bodyguard', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bodyguard-1-elite', text: '以 400 灵石雇佣精锐保镖', wheelLabel: '精锐保镖', weight: 45, conditions: [cond.spiritStonesAtLeast(400)], effects: [fx.spendSpiritStones(400), fx.setFlag('has-elite-bodyguard', true), fx.setFlag('has-bodyguard', true), fx.addReputation(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bodyguard-1-master', text: '以 1000 灵石雇佣元婴级护卫', wheelLabel: '元婴护卫', weight: 15, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.setFlag('has-master-bodyguard', true), fx.setFlag('has-bodyguard', true), fx.addReputation(30), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bodyguard-1-betray', text: '保镖实为劫匪伪装', wheelLabel: '保镖变劫匪', weight: 18, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('robbed', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-bodyguard-2',
    title: '雇佣顶级保镖',
    description: '仙城佣兵堂有化神级护卫可供雇佣，价格惊人但实力非凡。',
    category: 'special',
    realmRange: [4, 10],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-bodyguard-2-poor', text: '顶级护卫价格天价，无力雇佣', wheelLabel: '无力雇佣', weight: 100, conditions: [cond.spiritStonesBelow(3000)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bodyguard-2-buy', text: '以 3000 灵石雇佣化神级护卫', wheelLabel: '化神护卫', weight: 30, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.setFlag('has-grandmaster-bodyguard', true), fx.setFlag('has-bodyguard', true), fx.addReputation(80), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bodyguard-2-decline', text: '价格过高，选择放弃', wheelLabel: '选择放弃', weight: 50, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bodyguard-2-insult', text: '讨价还价惹怒护卫，被教训', wheelLabel: '惹怒护卫', weight: 18, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 雇佣杀手 ===
  makeEvent({
    id: 'mk-assassin-1',
    title: '雇佣杀手',
    description: '魔道暗杀堂接受各类暗杀委托，价格依目标境界而定。',
    category: 'demonic',
    realmRange: [3, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.factionIs('demonic')],
    results: [
      makeResult({ id: 'mk-assassin-1-poor', text: '暗杀费用不足，无法委托', wheelLabel: '无力委托', weight: 100, conditions: [cond.spiritStonesBelow(500)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-assassin-1-low', text: '以 500 灵石委托暗杀低阶修士', wheelLabel: '低阶目标', weight: 60, conditions: [cond.spiritStonesAtLeast(500)], effects: [fx.spendSpiritStones(500), fx.addKarma(-50), fx.addReputation(-20), fx.setFlag('assassin-hired', true), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mk-assassin-1-mid', text: '以 2000 灵石委托暗杀金丹修士', wheelLabel: '金丹目标', weight: 30, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addKarma(-100), fx.addReputation(-50), fx.setFlag('assassin-hired', true), fx.setFlag('assassin-powerful', true), fx.advanceHumanTime(3)] }),
      makeResult({ id: 'mk-assassin-1-high', text: '以 8000 灵石委托暗杀元婴老祖', wheelLabel: '元婴目标', weight: 10, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.addKarma(-200), fx.addReputation(-100), fx.setFlag('assassin-hired', true), fx.setFlag('assassin-grandmaster', true), fx.advanceHumanTime(5)] }),
      makeResult({ id: 'mk-assassin-1-leak', text: '暗杀堂泄露委托，目标反扑', wheelLabel: '委托泄露', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('hated-by-target', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-assassin-2',
    title: '暗杀雇主反扑',
    description: '此前暗杀的目标查到了你的头上，派人前来报复。',
    category: 'demonic',
    realmRange: [3, 10],
    triggerConditions: [cond.hasFlag('assassin-hired')],
    results: [
      makeResult({ id: 'mk-assassin-2-survive', text: '击退报复者', wheelLabel: '击退报复', weight: 50, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-assassin-2-severe', text: '被报复者重伤', wheelLabel: '重伤', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mk-assassin-2-robbed', text: '被报复者劫财', wheelLabel: '被劫财', weight: 25, effects: [fx.setFlag('robbed', true), fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-assassin-2-death', text: '不敌报复者，陨落', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于暗杀目标报复')], riskLevel: 'deadly' }),
    ],
  }),

  // === 假货陷阱 ===
  makeEvent({
    id: 'mk-fake-goods-1',
    title: '假丹药陷阱',
    description: '路边小贩兜售"极品筑基丹"，价格低得离谱，似乎有诈。',
    category: 'special',
    realmRange: [1, 5],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-fake-goods-1-buy', text: '贪便宜购入，发现是泥丸伪装', wheelLabel: '泥丸假丹', weight: 60, effects: [fx.spendSpiritStones(80), fx.setFlag('scammed', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-1-expose', text: '识破骗局，揭穿小贩', wheelLabel: '识破骗局', weight: 30, effects: [fx.addReputation(10), fx.addTalent({ talentId: 'sharp-mind' }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-1-skip', text: '不为所动，直接离开', wheelLabel: '不为所动', weight: 25, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-1-violent', text: '揭穿后小贩恼羞成怒动手', wheelLabel: '小贩动手', weight: 15, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-fake-goods-2',
    title: '假法器陷阱',
    description: '一名游商自称有"上古法宝"低价出售，引来不少人围观。',
    category: 'artifact',
    realmRange: [2, 7],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-fake-goods-2-buy', text: '购入"上古法宝"，发现是仿品', wheelLabel: '仿品假宝', weight: 55, effects: [fx.spendSpiritStones(300), fx.setFlag('scammed', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-2-expert', text: '凭眼力识破仿品', wheelLabel: '识破仿品', weight: 30, effects: [fx.addTrait('treasure-eye'), fx.addReputation(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-2-skip', text: '不感兴趣，离开', wheelLabel: '不感兴趣', weight: 25, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-2-gang', text: '游商同伙围上来强行推销', wheelLabel: '同伙围堵', weight: 18, effects: [fx.setFlag('robbed', true), fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-fake-goods-3',
    title: '假灵兽陷阱',
    description: '一名小贩兜售"神兽幼崽"，笼中却只是一只普通灵兽。',
    category: 'special',
    realmRange: [1, 6],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-fake-goods-3-buy', text: '高价购入，发现只是普通灵兽', wheelLabel: '普通灵兽', weight: 50, effects: [fx.spendSpiritStones(500), fx.addTrait('beast-affinity'), fx.setFlag('scammed', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-3-expose', text: '识破伪装，揭穿骗局', wheelLabel: '识破骗局', weight: 30, effects: [fx.addReputation(10), fx.addTalent({ talentId: 'beast-tamer' }), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-3-skip', text: '不为所动，离开', wheelLabel: '不为所动', weight: 25, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-fake-goods-3-beast', text: '假神兽暴起伤人', wheelLabel: '灵兽暴起', weight: 15, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 抢劫与冲突 ===
  makeEvent({
    id: 'mk-robbery-1',
    title: '路遇劫匪',
    description: '前往集市的路上遇到几名劫匪，他们要你交出所有灵石。',
    category: 'wild',
    realmRange: [1, 7],
    results: [
      makeResult({ id: 'mk-robbery-1-fight', text: '奋力反抗，击退劫匪', wheelLabel: '击退劫匪', weight: 50, effects: [fx.addSpiritStones(100), fx.addKarma(5), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-robbery-1-surrender', text: '交出灵石保命', wheelLabel: '交钱保命', weight: 35, effects: [fx.spendSpiritStones(100), fx.setFlag('robbed', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-robbery-1-hurt', text: '不敌劫匪，重伤被抢', wheelLabel: '重伤被抢', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('robbed', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mk-robbery-1-death', text: '反抗失败，陨落于劫匪之手', wheelLabel: '陨落', weight: 12, effects: [fx.death('陨落于路遇劫匪')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'mk-robbery-2',
    title: '拍卖会外遇伏击',
    description: '拍卖会结束后，几名蒙面修士在偏僻小巷伏击你，意图抢夺刚拍得的宝物。',
    category: 'wild',
    realmRange: [3, 9],
    results: [
      makeResult({ id: 'mk-robbery-2-fight', text: '奋力反击，击杀伏击者', wheelLabel: '击杀伏击', weight: 40, effects: [fx.addSpiritStones(300), fx.addKarma(10), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-robbery-2-escape', text: '险险逃脱，宝物保住', wheelLabel: '险险逃脱', weight: 35, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-robbery-2-robbed', text: '不敌伏击，宝物被抢', wheelLabel: '宝物被抢', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('robbed', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mk-robbery-2-death', text: '伏击者实力惊人，陨落', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于拍卖会外伏击')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'mk-conflict-1',
    title: '拍卖会抢拍冲突',
    description: '拍卖会上你与一名修士争抢同一件宝物，对方态度嚣张。',
    category: 'special',
    realmRange: [2, 7],
    results: [
      makeResult({ id: 'mk-conflict-1-outbid', text: '加价压倒对方，拍到宝物', wheelLabel: '加价压倒', weight: 50, effects: [fx.spendSpiritStones(300), fx.addArtifact({ artifact: { id: 'conflict-art', name: '抢拍宝物', grade: 'spirit', years: 400, skills: ['灵力'] } }), fx.setFlag('auction-enemy', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-conflict-1-giveup', text: '不愿加价，主动放弃', wheelLabel: '主动放弃', weight: 40, effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-conflict-1-fight', text: '口角升级为动手', wheelLabel: '当场动手', weight: 25, effects: [fx.setFlag('injured', true), fx.setFlag('auction-enemy', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
      makeResult({ id: 'mk-conflict-1-death', text: '对方实力惊人，当场陨落', wheelLabel: '陨落', weight: 8, effects: [fx.death('陨落于拍卖会抢拍冲突')], riskLevel: 'deadly' }),
    ],
  }),

  makeEvent({
    id: 'mk-conflict-2',
    title: '拍卖会豪门冲突',
    description: '一场顶级拍卖会上，你与豪门世家子弟争抢同一件重宝，对方背景深厚。',
    category: 'special',
    realmRange: [5, 11],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkConflict2Done')],
    results: [
      makeResult({ id: 'mk-conflict-2-poor', text: '豪门财力雄厚，无力竞争', wheelLabel: '无力竞争', weight: 100, conditions: [cond.spiritStonesBelow(3000)], effects: [fx.setFlag('mkConflict2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-conflict-2-outbid', text: '以 3000 灵石压倒豪门，拍到重宝', wheelLabel: '压倒豪门', weight: 30, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.addArtifact({ artifact: { id: 'noble-conflict-art', name: '豪门争宝', grade: 'treasure', years: 2000, skills: ['威压', '灵光护主'] } }), fx.setFlag('hated-by-noble', true), fx.addReputation(50), fx.setFlag('mkConflict2Done', true)] }),
      makeResult({ id: 'mk-conflict-2-crush', text: '以 10000 灵石碾压豪门', wheelLabel: '碾压豪门', weight: 10, conditions: [cond.spiritStonesAtLeast(10000)], effects: [fx.spendSpiritStones(10000), fx.addArtifact({ artifact: { id: 'noble-crushed-art', name: '豪门重宝', grade: 'treasure', years: 5000, skills: ['威压', '神识加成', '灵光护主', '通灵'] } }), fx.setFlag('hated-by-noble', true), fx.addTitle('noble-slayer'), fx.addReputation(150), fx.setFlag('mkConflict2Done', true)] }),
      makeResult({ id: 'mk-conflict-2-giveup', text: '识时务者为俊杰，主动让宝', wheelLabel: '主动让宝', weight: 40, effects: [fx.setFlag('mkConflict2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-conflict-2-ambush', text: '散场后被豪门刺客围杀', wheelLabel: '刺客围杀', weight: 20, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('hated-by-noble', true), fx.setFlag('mkConflict2Done', true), fx.advanceHumanTime(2)], riskLevel: 'deadly' }),
    ],
  }),

  // === 大宗交易 ===
  makeEvent({
    id: 'mk-bulk-trade-1',
    title: '灵材大宗交易',
    description: '一名灵材商人急于出手大宗灵材，价格远低于市价，但需一次性付清。',
    category: 'special',
    realmRange: [3, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-bulk-trade-1-poor', text: '大宗起价过高，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(1000)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bulk-trade-1-buy', text: '以 1000 灵石买入大宗灵材', wheelLabel: '大宗灵材', weight: 60, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('rare-herb'), fx.addHerb('millennium-herb'), fx.changeCultivationProgress(30)] }),
      makeResult({ id: 'mk-bulk-trade-1-premium', text: '以 3000 灵石买入极品大宗', wheelLabel: '极品大宗', weight: 25, conditions: [cond.spiritStonesAtLeast(3000)], effects: [fx.spendSpiritStones(3000), fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.addHerb('millennium-herb'), fx.addTechnique('herb-master-technique'), fx.addTalent({ talentId: 'alchemy-talent' }), fx.changeCultivationProgress(60)] }),
      makeResult({ id: 'mk-bulk-trade-1-stolen', text: '购入后发现是赃物，被原主追查', wheelLabel: '赃物追查', weight: 22, effects: [fx.setFlag('wanted-by-sect', true), fx.addKarma(-20), fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-bulk-trade-2',
    title: '丹药大宗交易',
    description: '一名丹师急于出手囤积的丹药，价格低于成本，但需要现金。',
    category: 'alchemy',
    realmRange: [3, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    results: [
      makeResult({ id: 'mk-bulk-trade-2-poor', text: '大宗丹药起价高，无力购买', wheelLabel: '无力购买', weight: 100, conditions: [cond.spiritStonesBelow(1500)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-bulk-trade-2-buy', text: '以 1500 灵石买入大宗丹药', wheelLabel: '大宗丹药', weight: 55, conditions: [cond.spiritStonesAtLeast(1500)], effects: [fx.spendSpiritStones(1500), fx.addPill('foundation-pill'), fx.addPill('foundation-pill'), fx.addPill('golden-core-pill'), fx.addPill('golden-core-pill'), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'mk-bulk-trade-2-premium', text: '以 4000 灵石买入极品丹药大宗', wheelLabel: '极品丹药', weight: 22, conditions: [cond.spiritStonesAtLeast(4000)], effects: [fx.spendSpiritStones(4000), fx.addPill('heaven-foundation-pill'), fx.addPill('premium-golden-pill'), fx.addPill('legendary-nascent-pill'), fx.addTrait('pill-resistance'), fx.changeCultivationProgress(100)] }),
      makeResult({ id: 'mk-bulk-trade-2-fake', text: '部分丹药是劣质品', wheelLabel: '劣质丹药', weight: 25, effects: [fx.setFlag('scammed', true), fx.setFlag('poisoned', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 正道专属拍卖 ===
  makeEvent({
    id: 'mk-righteous-auction-1',
    title: '正道专属拍卖',
    description: '正道联盟举办专属拍卖会，只对正道修士开放，货物来源清白。',
    category: 'righteous',
    realmRange: [2, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.factionIs('righteous')],
    results: [
      makeResult({ id: 'mk-righteous-auction-1-poor', text: '正道拍卖起价不低，无力参与', wheelLabel: '无力参与', weight: 100, conditions: [cond.spiritStonesBelow(200)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-righteous-auction-1-basic', text: '以 200 灵石拍到正道法器', wheelLabel: '正道法器', weight: 70, conditions: [cond.spiritStonesAtLeast(200)], effects: [fx.spendSpiritStones(200), fx.addArtifact({ artifact: { id: 'righteous-art', name: '正道法器', grade: 'spirit', years: 300, skills: ['正气', '灵力护体'] } }), fx.addKarma(10), fx.changeCultivationProgress(20)] }),
      makeResult({ id: 'mk-righteous-auction-1-premium', text: '以 800 灵石拍到正道宝器', wheelLabel: '正道宝器', weight: 35, conditions: [cond.spiritStonesAtLeast(800)], effects: [fx.spendSpiritStones(800), fx.addArtifact({ artifact: { id: 'righteous-treasure', name: '正道宝器', grade: 'treasure', years: 1000, skills: ['正气', '神识加成', '灵光护主'] } }), fx.addKarma(25), fx.addReputation(30), fx.changeCultivationProgress(45)] }),
      makeResult({ id: 'mk-righteous-auction-1-top', text: '以 2500 灵石拍到正道重宝', wheelLabel: '正道重宝', weight: 12, conditions: [cond.spiritStonesAtLeast(2500)], effects: [fx.spendSpiritStones(2500), fx.addArtifact({ artifact: { id: 'righteous-grand-treasure', name: '正道重宝', grade: 'treasure', years: 3000, skills: ['正气凛然', '神识加成', '灵光护主', '通灵'] } }), fx.addKarma(50), fx.addReputation(80), fx.addTitle('righteous-buyer'), fx.changeCultivationProgress(80)] }),
      makeResult({ id: 'mk-righteous-auction-1-leave', text: '今日缘法未至，默默离去', wheelLabel: '默默离去', weight: 60, effects: [fx.advanceHumanTime(1)] }),
    ],
  }),

  makeEvent({
    id: 'mk-righteous-auction-2',
    title: '正道法器拍卖',
    description: '正道联盟百年一次的顶级法器拍卖会，传说有仙家法宝现世。',
    category: 'righteous',
    realmRange: [4, 10],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.allOf(cond.factionIs('righteous'), cond.lacksFlag('mkRighteousAuction2Done'))],
    results: [
      makeResult({ id: 'mk-righteous-auction-2-poor', text: '顶级法器起拍天价，无力参与', wheelLabel: '无力参与', weight: 100, conditions: [cond.spiritStonesBelow(2000)], effects: [fx.setFlag('mkRighteousAuction2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-righteous-auction-2-buy', text: '以 2000 灵石拍到正道古宝', wheelLabel: '正道古宝', weight: 40, conditions: [cond.spiritStonesAtLeast(2000)], effects: [fx.spendSpiritStones(2000), fx.addArtifact({ artifact: { id: 'righteous-ancient-art', name: '正道古宝', grade: 'treasure', years: 5000, skills: ['正气凛然', '远古威压', '神识加成'] } }), fx.addKarma(60), fx.addReputation(100), fx.setFlag('mkRighteousAuction2Done', true)] }),
      makeResult({ id: 'mk-righteous-auction-2-immortal', text: '以 8000 灵石拍到正道仙器', wheelLabel: '正道仙器', weight: 12, conditions: [cond.spiritStonesAtLeast(8000)], effects: [fx.spendSpiritStones(8000), fx.addArtifact({ artifact: { id: 'righteous-immortal-art', name: '正道仙器', grade: 'immortal', years: 20000, skills: ['正气凛然', '仙气环绕', '神威', '通灵'] } }), fx.addKarma(120), fx.addReputation(300), fx.addTitle('righteous-chosen'), fx.addLifespan(500), fx.setFlag('mkRighteousAuction2Done', true)] }),
      makeResult({ id: 'mk-righteous-auction-2-watch', text: '识时务者为俊杰，仅观摩', wheelLabel: '仅观摩', weight: 30, effects: [fx.changeCultivationProgress(15), fx.setFlag('mkRighteousAuction2Done', true), fx.advanceHumanTime(1)] }),
    ],
  }),

  // === 魔道拍卖 ===
  makeEvent({
    id: 'mk-demonic-auction-1',
    title: '魔道拍卖',
    description: '魔道私下举办拍卖会，售有禁丹、邪器、活人奴隶等违禁之物。',
    category: 'demonic',
    realmRange: [3, 10],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.factionIs('demonic')],
    results: [
      makeResult({ id: 'mk-demonic-auction-1-poor', text: '魔道拍卖起价高，无力参与', wheelLabel: '无力参与', weight: 100, conditions: [cond.spiritStonesBelow(300)], effects: [fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-demonic-auction-1-pill', text: '以 300 灵石拍到禁丹', wheelLabel: '魔道禁丹', weight: 60, conditions: [cond.spiritStonesAtLeast(300)], effects: [fx.spendSpiritStones(300), fx.addPill('forbidden-pill'), fx.addKarma(-50), fx.setFlag('forbidden-pill-taken', true), fx.changeCultivationProgress(50)] }),
      makeResult({ id: 'mk-demonic-auction-1-art', text: '以 1200 灵石拍到邪器', wheelLabel: '魔道邪器', weight: 30, conditions: [cond.spiritStonesAtLeast(1200)], effects: [fx.spendSpiritStones(1200), fx.addArtifact({ artifact: { id: 'demonic-evil-art', name: '魔道邪器', grade: 'treasure', years: 1500, skills: ['魔气', '嗜血', '邪威'] } }), fx.addKarma(-80), fx.addTrait('evil-aura'), fx.changeCultivationProgress(70)] }),
      makeResult({ id: 'mk-demonic-auction-1-immortal', text: '以 4000 灵石拍到魔道古宝', wheelLabel: '魔道古宝', weight: 12, conditions: [cond.spiritStonesAtLeast(4000)], effects: [fx.spendSpiritStones(4000), fx.addArtifact({ artifact: { id: 'demonic-ancient-art', name: '魔道古宝', grade: 'immortal', years: 8000, skills: ['魔气滔天', '嗜血', '邪威', '通灵'] } }), fx.addKarma(-150), fx.addTrait('evil-aura'), fx.addTitle('demonic-buyer'), fx.changeCultivationProgress(120)] }),
      makeResult({ id: 'mk-demonic-auction-1-betray', text: '拍卖方暗中盯上你，欲图谋财', wheelLabel: '魔道图谋', weight: 18, effects: [fx.setFlag('hated-by-demonic', true), fx.setFlag('injured', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  // === 仙城大拍卖 ===
  makeEvent({
    id: 'mk-immortal-city-1',
    title: '仙城大拍卖',
    description: '仙城百年一次的大拍卖，整个修真界的强者齐聚一堂。',
    category: 'special',
    realmRange: [4, 9],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkImmortalCity1Done')],
    results: [
      makeResult({ id: 'mk-immortal-city-1-poor', text: '仙城拍卖起拍惊人，无力参与', wheelLabel: '无力参与', weight: 100, conditions: [cond.spiritStonesBelow(1000)], effects: [fx.setFlag('mkImmortalCity1Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-immortal-city-1-treasure', text: '以 1000 灵石拍到珍品宝器', wheelLabel: '珍品宝器', weight: 55, conditions: [cond.spiritStonesAtLeast(1000)], effects: [fx.spendSpiritStones(1000), fx.addArtifact({ artifact: { id: 'immortal-city-treasure', name: '仙城宝器', grade: 'treasure', years: 2000, skills: ['威压', '神识加成', '灵光护主'] } }), fx.changeCultivationProgress(50), fx.setFlag('mkImmortalCity1Done', true)] }),
      makeResult({ id: 'mk-immortal-city-1-premium', text: '以 3500 灵石拍到上品古宝', wheelLabel: '上品古宝', weight: 28, conditions: [cond.spiritStonesAtLeast(3500)], effects: [fx.spendSpiritStones(3500), fx.addArtifact({ artifact: { id: 'immortal-city-ancient', name: '仙城古宝', grade: 'treasure', years: 6000, skills: ['远古威压', '神识加成', '灵光护主', '通灵'] } }), fx.addReputation(50), fx.changeCultivationProgress(90), fx.setFlag('mkImmortalCity1Done', true)] }),
      makeResult({ id: 'mk-immortal-city-1-immortal', text: '以 9000 灵石拍到仙家遗物', wheelLabel: '仙家遗物', weight: 10, conditions: [cond.spiritStonesAtLeast(9000)], effects: [fx.spendSpiritStones(9000), fx.addArtifact({ artifact: { id: 'immortal-city-relic', name: '仙家遗物', grade: 'immortal', years: 15000, skills: ['仙气环绕', '神威', '不灭', '通灵'] } }), fx.addTrait('immortal-fate'), fx.addLifespan(300), fx.addReputation(150), fx.changeCultivationProgress(180), fx.setFlag('mkImmortalCity1Done', true)] }),
      makeResult({ id: 'mk-immortal-city-1-conflict', text: '与豪门争宝，结下梁子', wheelLabel: '结下梁子', weight: 20, effects: [fx.setFlag('hated-by-noble', true), fx.setFlag('mkImmortalCity1Done', true), fx.advanceHumanTime(1)], riskLevel: 'risky' }),
    ],
  }),

  makeEvent({
    id: 'mk-immortal-city-2',
    title: '仙城珍宝阁',
    description: '仙城最高规格的珍宝阁开放，传闻有混沌级法宝现世。',
    category: 'special',
    realmRange: [6, 12],
    worldTypes: ['cultivation', 'xuanhuan'],
    oneShot: true,
    triggerConditions: [cond.lacksFlag('mkImmortalCity2Done')],
    results: [
      makeResult({ id: 'mk-immortal-city-2-poor', text: '珍宝阁起拍天价，无力参与', wheelLabel: '无力参与', weight: 100, conditions: [cond.spiritStonesBelow(5000)], effects: [fx.setFlag('mkImmortalCity2Done', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-immortal-city-2-immortal', text: '以 5000 灵石拍到仙器', wheelLabel: '仙器', weight: 35, conditions: [cond.spiritStonesAtLeast(5000)], effects: [fx.spendSpiritStones(5000), fx.addArtifact({ artifact: { id: 'treasure-pavilion-immortal', name: '珍宝阁仙器', grade: 'immortal', years: 20000, skills: ['仙气环绕', '神威', '不灭', '通灵'] } }), fx.addTrait('immortal-fate'), fx.changeCultivationProgress(150), fx.setFlag('mkImmortalCity2Done', true)] }),
      makeResult({ id: 'mk-immortal-city-2-divine', text: '以 15000 灵石拍到神物', wheelLabel: '神物', weight: 15, conditions: [cond.spiritStonesAtLeast(15000)], effects: [fx.spendSpiritStones(15000), fx.addArtifact({ artifact: { id: 'treasure-pavilion-divine', name: '珍宝阁神物', grade: 'divine', years: 50000, skills: ['神威', '不灭', '通灵', '识主', '神识共鸣'] } }), fx.addTrait('immortal-fate'), fx.addLifespan(800), fx.addReputation(200), fx.changeCultivationProgress(280), fx.setFlag('mkImmortalCity2Done', true)] }),
      makeResult({ id: 'mk-immortal-city-2-chaos', text: '以 40000 灵石拍到混沌法宝', wheelLabel: '混沌法宝', weight: 5, conditions: [cond.spiritStonesAtLeast(40000)], effects: [fx.spendSpiritStones(40000), fx.addArtifact({ artifact: { id: 'chaos-art', name: '混沌法宝', grade: 'chaos', years: 100000, skills: ['混沌之力', '不灭', '通灵', '识主', '神识共鸣', '万法归一'] } }), fx.addTrait('immortal-fate'), fx.addLifespan(2000), fx.addReputation(500), fx.addTitle('chaos-master'), fx.changeCultivationProgress(500), fx.setFlag('mkImmortalCity2Done', true)] }),
      makeResult({ id: 'mk-immortal-city-2-ambush', text: '拍得重宝后被大能围杀', wheelLabel: '大能围杀', weight: 25, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('hated-by-immortals', true), fx.setFlag('mkImmortalCity2Done', true), fx.advanceHumanTime(2)], riskLevel: 'deadly' }),
      makeResult({ id: 'mk-immortal-city-2-death', text: '在珍宝阁外陨落于伏击', wheelLabel: '陨落', weight: 12, effects: [fx.death('陨落于仙城珍宝阁外伏击'), fx.setFlag('mkImmortalCity2Done', true)], riskLevel: 'deadly' }),
    ],
  }),

  // === 拍卖会内伏击 ===
  makeEvent({
    id: 'mk-auction-house-ambush',
    title: '拍卖会内伏击',
    description: '拍卖会中场休息时，几名蒙面修士突然冲向你，目标似乎是刚才拍得的重宝。',
    category: 'combat',
    realmRange: [3, 10],
    results: [
      makeResult({ id: 'mk-auction-house-ambush-fight', text: '当众反击，击杀蒙面修士', wheelLabel: '当众反击', weight: 40, effects: [fx.addSpiritStones(500), fx.addReputation(40), fx.addKarma(15), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-house-ambush-flee', text: '借助人群掩护逃脱', wheelLabel: '掩护逃脱', weight: 35, effects: [fx.setFlag('injured', true), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-auction-house-ambush-robbed', text: '不敌蒙面修士，重宝被抢', wheelLabel: '重宝被抢', weight: 22, effects: [fx.setFlag('severelyInjured', true), fx.setFlag('robbed', true), fx.advanceHumanTime(2)], riskLevel: 'risky' }),
      makeResult({ id: 'mk-auction-house-ambush-death', text: '蒙面修士实力惊人，当场陨落', wheelLabel: '陨落', weight: 15, effects: [fx.death('陨落于拍卖会内伏击')], riskLevel: 'deadly' }),
    ],
  }),

  // === 假丹炸炉 ===
  makeEvent({
    id: 'mk-counterfeit-explosion',
    title: '假丹炸炉',
    description: '服用之前在集市购入的"丹药"后，丹田一阵剧痛，似乎丹药是劣质伪造品。',
    category: 'alchemy',
    realmRange: [1, 8],
    worldTypes: ['cultivation', 'xuanhuan'],
    triggerConditions: [cond.anyOf(cond.hasFlag('scammed'), cond.hasFlag('forbidden-pill-taken'))],
    results: [
      makeResult({ id: 'mk-counterfeit-explosion-survive', text: '强忍剧痛，险险保住性命', wheelLabel: '险险保命', weight: 40, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-30), fx.clearFlag('scammed'), fx.advanceHumanTime(2)] }),
      makeResult({ id: 'mk-counterfeit-explosion-damage', text: '经脉受损，修为大跌', wheelLabel: '修为大跌', weight: 35, effects: [fx.setFlag('severelyInjured', true), fx.changeCultivationProgress(-60), fx.clearFlag('scammed'), fx.advanceHumanTime(3)], riskLevel: 'risky' }),
      makeResult({ id: 'mk-counterfeit-explosion-cleanse', text: '以深厚修为化解丹毒', wheelLabel: '化解丹毒', weight: 20, effects: [fx.changeCultivationProgress(-10), fx.clearFlag('scammed'), fx.clearFlag('forbidden-pill-taken'), fx.clearNegativeFlags(), fx.advanceHumanTime(1)] }),
      makeResult({ id: 'mk-counterfeit-explosion-death', text: '丹药炸炉，经脉寸断而亡', wheelLabel: '炸炉而亡', weight: 15, effects: [fx.death('陨落于假丹炸炉')], riskLevel: 'deadly' }),
    ],
  }),
];
