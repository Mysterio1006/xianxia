// src/engine/effects.ts
// 效果处理器 - 处理所有 EventEffect 类型

import type { EventEffect } from '../types/event';
import type { CharacterState, Artifact, SpiritBone, HistoryEntry } from '../types/state';
import type { CultivationRoute, Gender, Faction } from '../types/core';
import { REALMS, getRealmByIndex, isLifespanExceeded, getWorldLifespanCap, getMaxRealmIndex } from '../data/realms';
import { ALL_ROOTS, rollSpiritualRoot } from '../data/spiritual-roots';
import { DAO_BODIES } from '../data/dao-bodies';
import { TALENTS, rollTalent } from '../data/talents';
import { BLOODLINES } from '../data/bloodlines';
import { BEAST_SPECIES } from '../data/beast-species';
import { IMMORTAL_POSITIONS } from '../data/immortal-positions';
import { ENDINGS } from '../data/endings';
import { SECTS } from '../data/sects';
import { TRANSMIGRATION_MODES } from '../data/transmigration';
import { WORLD_TYPES } from '../data/world-types';

const FLAG_DESC: Record<string, string> = {
  injured: '躯体受损',
  severelyInjured: '身受重伤',
  poisoned: '身中剧毒',
  deviation: '灵力逆行，走火入魔',
  minorDeviation: '灵力运转不岔',
  'heart-demon-risk': '心魔暗生',
  hasEnemy: '结下生死仇敌',
  hasCave: '辟得一处洞府',
  hasHerbGarden: '筑造一方灵药园',
  hasCompanion: '缔结修仙道侣',
  hasDisciple: '开门收授弟子',
  sectChildhood: '托生修仙世家',
  orphanChildhood: '自幼孤苦无依',
  wealthyChildhood: '凡俗家境殷实',
  mortalWarResolved: '平息凡间战火',
  beastKing: '登临百兽之王',
  beastEvolved100: '突破百年大关',
  beastEvolved1000: '突破千年大关',
  beastEvolved10000: '突破万年大关',
  beastTransformed: '历劫化形为人',
  beastBloodlineAwakened: '远古血脉复苏',
  beastAscended: '破碎虚空飞升',
  metMysteriousOldMan: '得逢高人指点',
  hasSpiritBeast: '收服灵宠',
  enemyResolved: '了结仇敌',
  metConfidante: '邂逅红颜',
  'sect-declined': '宗门势微',
  'sect-disgrace': '宗门颜面受损',
  'butterfly-effect': '引发时空蝴蝶效应',
  
  characterSetupComplete: '', routeSelected: '', transmigrationSelected: '',
  worldSelected: '', genderSelected: '', innateFoundationSet: '',
  childhoodBegan: '', cultivationStarted: '', initRootAwakened: '',
  initAppearanceSet: '', initTalentAwakened: '', sectDecision: '', 
  guardianDecision: '', ancestorDecision: '', 'dominator-decision': '', 
  'seclusion-decision': '', 'seclusion-couple-decision': '', bloodlineAwakened: '', 
  daoBodyAwakened: '', refinedArtifact: '', possessionCrisisResolved: '', 
  greatCalamityResolved: '', redDustExperienced: '经历红尘', companionConflictResolved: '',
  companionDeathResolved: '', discipleTreasonResolved: '', daoHeartTested: '',
  lifespanWorried: '', immortalRealmArrived: '', ascended: '',
  tribulationPrepared: '', domainFormed: '', domainMastered: '',
  lawComprehended: '', bloodlineUpgraded: '', secluded: '', transcended: '',
  swordEmperorTrial: '', swordAncestorTrial: '', demonEmperorTrial: '',
  dragonEmperorTrial: '', beastEmperorTrial: '妖帝之试', emperorTrialStarted: '',
  scriptureStudied: '', visitedSenior: '', beastTideResolved: '',
  goldenCoreMutated: '', stoneTabletResolved: '', wildAllianceResolved: '',
  mortalFamilyResolved: '', 'helped-village': '', 'aged-out': '寿元将尽',
  'breakthrough-fail': '', 'crossRealmFought': '', 'foreknowledgeUsed': '', 
  'modernKnowledgeUsed': '', 'pastLifeTechnique': '', 'pastLifeRecalled': '',
  'preTransformReady': '', 'minorTribulationPassed': '', 'heartDemonTribulationPassed': '',
  'isInnateDaoBody': '', 'isChaosRoot': '', 'isHongmengRoot': '',
  'deityChosen': '', 'becameElder': '',
  alchemyFailure: '炼丹失败', 'ancient-cave-locus': '掌握古洞府位置',
  'ancient-heritage-detailed': '掌握古传承详情', 'ancient-heritage-locus': '掌握古传承位置', artifactShattered: '法宝碎裂',
  'ascension-priority': '飞升在即', 'assassin-grandmaster': '雇佣宗师杀手', 'assassin-hired': '雇佣杀手',
  'assassin-powerful': '雇佣顶级杀手', 'auction-enemy': '拍卖会结仇', 'beast-acquired': '获得灵兽',
  'beast-contracted': '与灵兽契约', 'beast-displeased': '灵兽不悦', 'beast-fed': '喂食灵兽',
  'beast-tamed': '驯服灵兽', beastAlliance: '妖兽联盟', beastBloodlineBaihu: '白虎血脉',
  beastBloodlineKunpeng: '鲲鹏血脉', beastBloodlineXuanwu: '玄武血脉', beastEvolved100000Form: '十万年化形',
  beastEvolved1000Tribulation: '千年渡劫', beastEvolved100Rebirth: '百年涅槃', beastEvolvedMillion: '百万年道行',
  beastKingChallenge: '妖王挑战', beastLawComprehended: '领悟妖族法则', beastNatureLawComprehended: '领悟自然法则',
  beastPosthumousTransform: '死后化形', beastPrepareTransform: '准备化形', beastSacredLand: '占据妖族圣地',
  beastSecretInheritance: '获得妖族秘传', beastSpeciesSelected: '选定妖兽种类', beastTransformChoice: '化形抉择',
  beastTransformStable: '化形稳固', 'blackmarket-access': '拥有黑市门路', 'blackmarket-enemy': '得罪黑市',
  'breakthrough-aided': '受辅助突破', 'breakthrough-risk': '突破凶险', childGrown: '子嗣长成',
  corrupted: '魔根深种', cultivationMethod: '功法已定', cursed: '身中诅咒',
  daoCompanionBetrayed: '道侣背叛', daoCompanionDeceased: '道侣陨落', daoCompanionMarried: '与道侣缔约',
  daoCompanionSectAssigned: '宗门指派道侣', daoCompanionSeparated: '与道侣分离', dcResurrectQuest: '逆天救徒之念',
  demonReleased: '释放魔物', demonicTaint: '染魔气', discipleAscended: '弟子飞升',
  discipleBetrayed: '弟子背叛', discipleBloodlineHeir: '弟子承血脉', discipleCoMaster: '弟子任副师',
  discipleDeceased: '弟子陨落', discipleDeviation: '弟子走火入魔', discipleElderElsewhere: '弟子外任长老',
  discipleExpelled: '逐出师门', discipleFinalDisciple: '弟子为关门弟子', discipleFoundSect: '弟子自立门户',
  discipleGraduated: '弟子出师', discipleHandedOver: '弟子被移交', discipleKarmicBond: '与弟子结因果',
  discipleMarried: '弟子成婚', discipleOrigin: '弟子来历已定', discipleRealm: '弟子修为已察',
  discipleResent: '弟子心生怨恨', discipleRivalry: '弟子争宠', discipleTalent: '弟子天赋已显',
  discipleTested: '弟子已受考验', 'enemy-eliminated': '了结仇敌', 'enemy-resentment': '仇怨加深',
  'forbidden-pill-taken': '服下禁丹', furnaceDirty: '丹炉积垢', furnaceExcellent: '丹炉状态极佳',
  gaveUpCultivation: '放弃修仙', 'has-beast-pet': '收服灵宠', 'has-bodyguard': '雇佣护卫',
  'has-elite-bodyguard': '雇佣精锐护卫', 'has-grandmaster-bodyguard': '雇佣宗师护卫', 'has-master-bodyguard': '雇佣高手护卫',
  hasAlchemyMaster: '炼丹宗师认可', hasCaveArray: '布设洞府阵', hasChild: '诞下子嗣',
  hasCraftMaster: '炼器宗师认可', hasFormationMaster: '阵法宗师认可', hasFormationSect: '阵法宗门出身',
  hasGrandCaveArray: '布设大阵守护', hasSpiritGatheringArray: '布设聚灵阵', 'hated-by-alchemist': '为炼丹师所忌',
  'hated-by-demonic': '为魔修所忌', 'hated-by-fake-seller': '为奸商所忌', 'hated-by-immortals': '为仙人所忌',
  'hated-by-mortals': '为凡人所忌', 'hated-by-noble': '为权贵所忌', 'hated-by-senior': '为前辈所忌',
  'hated-by-target': '为目标所忌', 'hated-by-thief': '为盗贼所忌', heartDemonStirring: '心魔骚动',
  herbGardenFailed: '灵药园荒废', 'hunted-by-enemy': '遭仇敌追杀', 'immortal-citizen': '仙界居民',
  keBlessingReceived: '获得天道赐福', keTrueSelfAnswered: '识得真我', 'key-intel': '掌握关键情报',
  lineageInherited: '道统传承', 'major-intel': '掌握重大情报', 'mid-realm-info': '持有秘境详情',
  'minor-realm-map': '持有秘境略图', moBeggarToken: '乞者令牌', moBrothelPatron: '青楼常客',
  moCanalBuilt: '开凿运河', moClanDisciple: '收族人弟子', moClanProtected: '庇护家族',
  moCoupFoiled: '粉碎宫廷政变', moCoupSupported: '参与宫廷政变', moDamBuilt: '修堤治水',
  moElopement: '与凡人私奔', moForbiddenMagic: '施展禁术', moGamblerCheat: '出千诈赌',
  moHomeVisit1: '归乡探亲', moHomeVisit2: '再返故里', moHomeVisit3: '三度归乡',
  moHomeVisit4: '故园不再', moHomelandProtected: '庇护故土', moKingAudience: '受帝王召见',
  moKingLifespan: '帝王求长生', moKnightAscended: '武林神话崛起', moLanternFated: '花灯节命中缘分',
  moMerchantGuild: '商盟身份', moMortalDisciple: '凡人弟子', moMortalRomance: '凡间情缘',
  moMortalRomanceEnd: '凡间情缘已了', moPestArray: '布设驱虫阵', moPlagueCleansed: '瘟疫平息',
  moRainMade: '祈雨成功', moRoyalMarriage: '皇室联姻', moScholarFunded: '资助寒门学子',
  moSecularReturn: '重返凡间', moTyrantAlly: '与暴君为伍', moVillageBlessed: '凡间福泽',
  moVillageFeudFuelled: '凡间仇怨', moVillagePlagueHelped: '施药救疫', moWaterArray: '布设水利阵',
  pillPoisoned: '丹毒入体', qiDeviation: '气机逆乱', 'realm-detailed-info': '掌握秘境精图',
  rmChildProdigy: '子嗣天赋异禀', rmCompanionArgued: '与道侣争吵', rmCompanionSlighted: '冷落道侣',
  rmMetFemaleConfidante: '结识红颜知己', rmMetMaleConfidante: '结识蓝颜知己', rmMetMortalLove: '邂逅凡人情缘',
  rmMetOldFlame: '重逢旧情', rmMortalLoveActive: '凡间情缘正炽', rmMortalLoveAscended: '携凡人飞升',
  rmMortalLoveEnded: '凡间情缘了断', rmSectAssignDeclined: '婉拒宗门指派', robbed: '遭遇劫掠',
  scammed: '被人欺骗', 'secret-realm-advanced-info': '掌握秘境深图', 'secret-realm-clue': '掌握秘境线索',
  'secret-realm-core-info': '掌握秘境核心', 'secret-realm-ticket': '持有秘境令', 'sect-alliance': '宗门联盟',
  'sect-enmity': '宗门结怨', 'sect-pact': '宗门结盟', 'sect-punishment': '受宗门责罚',
  'sect-recommendation': '获宗门举荐', 'sect-war': '宗门开战', slAllianceFormed: '缔结宗门联盟',
  slElderPromoted: '晋升长老', slHasDisciple: '宗门弟子身份', slLeftSect: '离宗而去',
  slLibraryRareFound: '藏经阁奇遇', slMasterInherited: '继承师承', slPeakMaster: '执掌一峰',
  slSectSecretKnown: '知晓宗门秘辛', spiritRootDamaged: '灵根受损', spiritualRootAwakened: '灵根已显',
  tianmoCultivated: '修炼天魔功', tribulationIllPrepared: '渡劫准备不足', 'wanted-by-sect': '为宗门通缉',
  weakCaveArray: '洞府阵法薄弱', 'world-shaking-intel': '掌握震世情报'
};

const TRAIT_DESC: Record<string, string> = {
  'righteous-act': '行侠仗义', 'evil-act': '心狠手辣', 'has-disciple': '为人师表',
  'warlike': '好战之徒', 'merciful': '心慈手软', 'ruthless': '杀伐果断',
  'corrupted': '魔根深种', 'guardian': '一方守护', 'opportunist': '投机取巧',
  'filial-piety': '孝感动天', 'ancient-technique': '古法传承', 'reconciled': '化干戈为玉帛',
  'deep-bond': '情比金坚', 'heartbroken': '心如死灰', 'revenge': '复仇执念',
  'grief': '痛失所爱', 'revive-quest': '逆天改命之念', 'beast-king': '百兽之威',
  'tribulation-buff': '天道庇护', 'native-luck': '天地眷顾', 'sect-leader': '一派之尊',
  'immortal-trial': '天道试炼', 'couple-conflict': '道侣生隙', 'has-companion': '比翼双飞',
  'spirit-fruit': '灵果淬体', 'savior': '普度众生',
  // 武侠/高武世界特质
  'wanderer': '江湖游侠', 'hermit': '避世高人', 'iron-will': '钢铁意志',
  'martial-master': '武学宗师', 'sword-saint': '剑圣', 'blade-king': '刀王',
  'internal-energy': '内功深厚', 'body-tempering': '横练金身', 'lightness': '轻功卓绝',
  'sect-disciple': '门派弟子', 'lone-knight': '独行侠客', 'famed': '名动江湖',
  // 妖兽/灵宠
  'beast-wisdom': '妖灵初启', 'beast-tamer-trait': '驯兽之能', 'spirit-pet-bond': '灵宠契约',
};

/** 称号文本字典 - 修复称号只显示 ID 的问题 */
const TITLE_DESC: Record<string, string> = {
  'centenarian': '百岁寿翁',
  'lineage-master': '道统传承者',
  'millennial-sage': '千载古贤',
  'reincarnation-sage': '轮回悟道者',
  'ten-millennium-ancestor': '万古老祖',
  'sect-elder': '宗门长老',
  'peak-master': '一峰之主',
  'sect-leader-title': '一派掌门',
  'alchemy-grandmaster': '炼丹宗师',
  'refining-grandmaster': '炼器宗师',
  'formation-grandmaster': '阵法宗师',
  'beast-king-title': '万妖之王',
  'sword-emperor': '剑帝',
  'demon-emperor': '魔帝',
  'dragon-emperor': '龙帝',
  'martial-myth': '武林神话',
  'void-breaker': '破碎虚空者',
  'war-god': '武神',
  'jianghu-leader': '武林盟主',
  'lone-sword': '孤剑客',
  'righteous-sage': '正道圣君',
  'demonic-lord': '魔道巨擘',
  'immortal-descendant': '仙人后裔',
  'heaven-pride': '天之骄子',
  'dao-companion-title': '比翼道侣',
  'master-of-disciples': '桃李满门',
  'beast-tamer-title': '驯兽大师',
  'spirit-beast-master': '灵宠之主',
  'treasure-hunter': '寻宝奇才',
  'fortune-favored': '气运之子',
};

/** 特质文本查表（供 UI 与效果描述共用） */
export function getTraitText(traitId: string): string {
  return TRAIT_DESC[traitId] || traitId;
}

/** 称号文本查表（供 UI 与效果描述共用） */
export function getTitleText(titleId: string): string {
  return TITLE_DESC[titleId] || titleId;
}

export interface AppliedEffect {
  description: string;
  type: string;
}

function cloneState(state: CharacterState): CharacterState {
  return JSON.parse(JSON.stringify(state));
}

export function applyEffect(state: CharacterState, effect: EventEffect): { state: CharacterState; description: string } {
  const s = cloneState(state);
  let description = '';

  switch (effect.type) {
    case 'setName':
      s.name = effect.name;
      description = `你的名字是 ${effect.name}`;
      break;

    case 'setGender': {
      const gender: Gender = effect.selection?.gender ?? effect.selection;
      s.gender = gender;
      description = `性别定源: ${gender === 'male' ? '男' : gender === 'female' ? '女' : '未知'}`;
      break;
    }

    case 'setRoute': {
      s.route = effect.route;
      s.age = 0;
      s.realmIndex = effect.route === 'beast' ? 0 : 1;
      s.beast = effect.route === 'beast' ? createInitialBeast() : null;
      s.beastOrigin = null;
      s.flags = { ...s.flags, routeSelected: true };
      description = effect.route === 'beast' ? '你将以妖兽之身降生' : '你将以人身降生';
      break;
    }

    case 'setFaction': {
      const faction: Faction = effect.selection?.faction ?? effect.selection;
      s.faction = faction;
      description = `阵营抉择: ${faction === 'righteous' ? '正道' : faction === 'demonic' ? '魔道' : faction === 'neutral' ? '中立' : faction === 'wild' ? '散修' : '妖族'}`;
      break;
    }

    case 'setWorldType':
      s.worldType = effect.worldType;
      description = `降生世界: ${WORLD_TYPES.find((w) => w.id === effect.worldType)?.name ?? '未知'}`;
      break;

    case 'setTransmigration':
      s.transmigration = effect.mode;
      description = `穿越法则: ${TRANSMIGRATION_MODES.find((t) => t.id === effect.mode)?.name ?? '原住民'}`;
      break;

    case 'setPastLife':
      s.pastLife = effect.pastLife ?? null;
      description = '前世记忆宿慧觉醒';
      break;

    case 'setSpiritualRoot': {
      const rootDef = effect.selection?.root ?? effect.selection;
      const rootObj = typeof rootDef === 'string' ? ALL_ROOTS.find((r) => r.name === rootDef) : rootDef;
      if (rootObj) {
        s.spiritualRoot = {
          grade: rootObj.grade,
          elements: rootObj.elements,
          purity: 100,
          mutated: rootObj.grade === 'mutant' || rootObj.grade === 'special',
        };
        description = `觉醒灵根: ${rootObj.name}`;
      } else {
        description = '灵根未曾显化';
      }
      break;
    }

    case 'setInnateFoundation': {
      const value = effect.value;
      s.innateFoundation = {
        level: value,
        perfect: value >= 20,
        none: value === 0,
      };
      if (value === 0) {
        s.realmIndex = 0;
      } else {
        const root = s.spiritualRoot;
        if (root && (root.grade === 'heaven' || root.grade === 'special')) {
          s.realmIndex = Math.max(s.realmIndex, 2);
        } else if (root && root.grade === 'mutant') {
          s.realmIndex = Math.max(s.realmIndex, 2);
        } else {
          s.realmIndex = Math.max(s.realmIndex, 1);
        }
      }
      description = `测定先天道基: ${value === 0 ? '一介凡体' : value >= 20 ? '先天道体（圆满）' : value + ' 阶'}`;
      break;
    }

    case 'setDaoBody': {
      const bodyId = effect.selection?.bodyId ?? effect.selection?.id;
      const bodyDef = DAO_BODIES.find((b) => b.id === bodyId);
      if (bodyDef) {
        s.daoBody = {
          id: bodyDef.id,
          name: bodyDef.name,
          category: bodyDef.category,
          rank: effect.rank ?? bodyDef.rank,
          tags: bodyDef.tags,
        };
        description = `觉醒道体: ${bodyDef.name}`;
      }
      break;
    }

    case 'setAppearance': {
      const desc = effect.selection?.description ?? effect.selection;
      s.appearance = {
        description: typeof desc === 'string' ? desc : '相貌平平',
        rank: effect.rank,
      };
      description = `容貌已定: ${s.appearance.description}`;
      break;
    }

    case 'changeAppearanceRank':
      if (s.appearance) {
        s.appearance.rank = Math.max(0, Math.min(7, s.appearance.rank + effect.amount));
      }
      description = `容貌变化: ${effect.amount > 0 ? '+' : ''}${effect.amount}`;
      break;

    case 'setAge':
      s.age = Math.max(0, effect.value);
      description = '';
      break;

    case 'advanceHumanTime':
      s.age = Math.max(0, s.age + effect.years);
      s.timelineAge = (s.timelineAge ?? 0) + effect.years;
      s.elapsedYears = (s.elapsedYears ?? 0) + effect.years;
      description = `岁月流转，度过 ${effect.years} 载`;
      break;

    case 'setTimelineEra':
      s.timelineEra = effect.selection?.era ?? effect.selection;
      description = `天地进入: ${s.timelineEra ?? '未知纪元'}`;
      break;

    case 'setStoryTime':
      s.storyTime = effect.value;
      s.timelineAge = effect.value?.xianxiaAge ?? s.timelineAge;
      description = '';
      break;

    case 'setStoryBranch':
      s.storyBranch = effect.branch;
      s.branchStartTimelineAge = s.timelineAge;
      description = effect.branch === 1 ? '拜入正道仙宗' : effect.branch === 2 ? '遁入魔门大宗' : '成为游荡散修';
      break;

    case 'changeRealm': {
      // 使用动态世界观最高物理界限
      const maxIndex = getMaxRealmIndex(s.worldType);
      const newRealm = Math.max(0, Math.min(maxIndex, s.realmIndex + effect.amount));
      
      if (newRealm !== s.realmIndex) {
        s.realmIndex = newRealm;
        s.cultivationProgress = 0;
        description = effect.amount > 0 ? `勘破造化: 突破至全新大境界` : `大道受损: 境界跌落`;
      } else {
        description = effect.amount > 0 ? '已达当前世界天地桎梏，无法继续突破' : '境界已坠落至凡俗底线';
      }
      break;
    }

    case 'changeRealmUnlessTraits': {
      const hasTrait = effect.traitIds.some((id) => s.traits.includes(id));
      if (!hasTrait) {
        return applyEffect(s, { type: 'changeRealm', amount: effect.amount });
      }
      description = '受特质庇护，境界未落';
      break;
    }

    case 'changeRealmWithFloor': {
      const hasTrait = effect.unlessTraitIds?.some((id) => s.traits.includes(id)) ?? false;
      if (hasTrait) {
        description = '特质庇佑，境界稳固';
        break;
      }
      const maxIndex = getMaxRealmIndex(s.worldType);
      const newRealm = Math.max(effect.floor, Math.min(maxIndex, s.realmIndex + effect.amount));
      if (newRealm !== s.realmIndex) {
        const oldRealm = getRealmByIndex(s.realmIndex);
        const nextRealm = getRealmByIndex(newRealm);
        s.realmIndex = newRealm;
        s.cultivationProgress = 0;
        description = `境界变幻: ${oldRealm?.name} 变更为 ${nextRealm?.name}`;
      } else {
        description = '';
      }
      break;
    }

    case 'setRealm':
      if (effect.value >= 0 && effect.value < REALMS.length) {
        s.realmIndex = effect.value;
        s.cultivationProgress = 0;
        description = `境界跨入: ${REALMS[effect.value].name}`;
      }
      break;

    case 'changeCultivationProgress': {
      let amount = effect.amount;
      if (amount > 0) amount = Math.max(1, Math.floor(amount * 0.25)); 
      
      s.cultivationProgress = Math.max(0, Math.min(100, s.cultivationProgress + amount));
      description = `道行修为: ${amount > 0 ? '+' : ''}${amount}%`;
      break;
    }

    case 'setCultivationProgress':
      s.cultivationProgress = Math.max(0, Math.min(100, effect.value));
      description = `道行重塑为 ${s.cultivationProgress}%`;
      break;

    case 'breakthrough':
      description = `强行冲击 ${effect.realm} 境`;
      break;

    case 'changeBeastYears':
      if (s.beast) {
        s.beast.years = Math.max(0, s.beast.years + effect.amount);
        description = `妖力道行 ${effect.amount > 0 ? '+' : ''}${effect.amount} 年`;
      }
      break;

    case 'setBeastYears':
      if (s.beast) {
        s.beast.years = Math.max(0, effect.value);
        description = `妖力重塑为 ${s.beast.years} 年`;
      }
      break;

    case 'setBeastSpecies': {
      const speciesId = effect.selection?.speciesId ?? effect.selection?.id;
      const species = BEAST_SPECIES.find((b) => b.id === speciesId);
      if (species) {
        s.beast = {
          species: species.id,
          speciesName: species.name,
          bloodline: species.bloodline,
          years: species.startingYears,
          elements: species.elements,
          evolutionStage: 0,
          laws: [],
          lawPrototypes: [],
        };
        description = `凝化妖躯: ${species.name}`;
      }
      break;
    }

    case 'beastEvolve': {
      const speciesId = effect.selection?.speciesId;
      const species = BEAST_SPECIES.find((b) => b.id === speciesId);
      if (species && s.beast) {
        s.beast.species = species.id;
        s.beast.speciesName = species.name;
        s.beast.bloodline = species.bloodline;
        s.beast.elements = species.elements;
        s.beast.evolutionStage = (s.beast.evolutionStage ?? 0) + 1;
        description = `血脉蜕变: ${species.name}`;
      }
      break;
    }

    case 'beastTransform': {
      s.route = 'human';
      s.beast = null;
      s.flags = { ...s.flags, beastTransformedToHuman: true };
      description = '渡过雷劫，褪去妖身化为人形';
      break;
    }

    case 'addArtifact': {
      const artDef = effect.selection?.artifact ?? effect.selection;
      if (artDef) {
        const art: Artifact = {
          id: artDef.id ?? `art-${Date.now()}`,
          name: artDef.name ?? '无名法宝',
          grade: artDef.grade ?? 'spirit',
          years: artDef.years ?? 100,
          element: artDef.element,
          skills: artDef.skills ?? [],
          origin: artDef.origin,
        };
        if (!s.artifacts.some((a) => a.id === art.id)) {
          s.artifacts.push(art);
        }
        description = `将【${art.name}】收入囊中`;
      }
      break;
    }

    case 'addArtifactToSlot': {
      const artDef = effect.selection?.artifact ?? effect.selection;
      if (artDef) {
        const art: Artifact = {
          id: artDef.id ?? `art-${Date.now()}`,
          name: artDef.name ?? '无名法宝',
          grade: artDef.grade ?? 'spirit',
          years: artDef.years ?? 100,
          element: artDef.element,
          skills: artDef.skills ?? [],
          origin: artDef.origin,
        } as any;
        s.artifacts = s.artifacts.filter((a) => (a as any).slot !== effect.slot);
        (art as any).slot = effect.slot;
        s.artifacts.push(art);
        description = `将【${art.name}】收入囊中`;
      }
      break;
    }

    case 'addSpiritBone': {
      const boneDef = effect.spiritBone;
      if (boneDef && !s.spiritBones.some((b) => b.id === boneDef.id)) {
        const bone: SpiritBone = {
          id: boneDef.id,
          name: boneDef.name ?? '未知灵骨',
          slot: boneDef.slot ?? 'weapon',
          years: boneDef.years ?? 100,
          skill: boneDef.skill ?? '未卜绝技',
          element: boneDef.element,
        };
        s.spiritBones.push(bone);
        description = `炼化灵骨: ${bone.name}`;
      }
      break;
    }

    case 'changeAllArtifactYears':
      for (const art of s.artifacts) {
        art.years = Math.max(0, art.years + effect.amount);
      }
      description = `温养法宝，威能 ${effect.amount > 0 ? '+' : ''}${effect.amount}`;
      break;

    case 'changeAllSpiritBoneYears':
      for (const bone of s.spiritBones) {
        bone.years = Math.max(0, bone.years + effect.amount);
      }
      description = `灵骨温养，威能 ${effect.amount > 0 ? '+' : ''}${effect.amount}`;
      break;

    case 'refineArtifact': {
      const slot = effect.slot;
      const target = s.artifacts.find((a) => (a as any).slot === slot);
      if (target && effect.gradeUp) {
        const grades = ['mortal', 'spirit', 'treasure', 'immortal', 'divine', 'chaos'];
        const idx = grades.indexOf(target.grade);
        if (idx >= 0 && idx < grades.length - 1) {
          target.grade = grades[idx + 1] as any;
          description = `【${target.name}】蜕变升阶`;
        }
      }
      break;
    }

    case 'addTalent': {
      const talentId = effect.selection?.talentId ?? effect.selection?.id;
      if (talentId && !s.talents.includes(talentId)) {
        const def = TALENTS.find((t) => t.id === talentId);
        if (def) {
          s.talents.push(talentId);
          description = `觉醒天赋: ${def.name}`;
        } else {
          // 防御性编程：如果没有找到真实天赋，将幽灵天赋降级成特质文本记录
          if (!s.traits.includes(talentId)) {
            s.traits.push(talentId);
            description = `获得特质: ${talentId}`;
          }
        }
      }
      break;
    }

    case 'addTrait':
      if (!s.traits.includes(effect.traitId)) {
        s.traits.push(effect.traitId);
        const traitName = getTraitText(effect.traitId);
        description = `感悟心境: ${traitName}`;
      }
      break;

    case 'addTitle':
      if (!s.titles.includes(effect.titleId)) {
        s.titles.push(effect.titleId);
        const titleName = getTitleText(effect.titleId);
        description = `威名远扬，得号: ${titleName}`;
      }
      break;

    case 'removeTitle':
      s.titles = s.titles.filter((t) => t !== effect.titleId);
      description = `威名不再: ${getTitleText(effect.titleId)}`;
      break;

    case 'addBloodline':
      if (!s.bloodlines.includes(effect.bloodlineId)) {
        s.bloodlines.push(effect.bloodlineId);
        const def = BLOODLINES.find((b) => b.id === effect.bloodlineId);
        description = `真血复苏: ${def?.name ?? effect.bloodlineId}`;
      }
      break;

    case 'addAttribute':
      if (!s.attributes.includes(effect.attributeId)) {
        s.attributes.push(effect.attributeId);
        description = `凝聚属性: ${effect.attributeId}`;
      }
      break;

    case 'addDomain': {
      const domDef = effect.selection?.domain ?? effect.selection;
      if (domDef) {
        const id = domDef.id ?? domDef;
        if (!s.domains.includes(id)) {
          s.domains.push(id);
          description = `领悟大道领域: ${domDef.name ?? id}`;
        }
      }
      break;
    }

    case 'changeDomainRank':
      description = `道域凝实: 品阶+${effect.amount}`;
      break;

    case 'addSpiritStones':
      s.spiritStones = Math.max(0, (s.spiritStones ?? 0) + effect.amount);
      description = `灵石变动: ${effect.amount > 0 ? '+' : ''}${effect.amount}`;
      break;

    case 'addHerb':
      if (!s.herbs.includes(effect.herbId)) {
        s.herbs.push(effect.herbId);
        description = `采得灵草: ${effect.herbId}`;
      }
      break;

    case 'addPill':
      if (!s.pills.includes(effect.pillId)) {
        s.pills.push(effect.pillId);
        description = `获得丹药: ${effect.pillId}`;
      }
      break;

    case 'addTechnique':
      if (!s.techniques.includes(effect.techniqueId)) {
        s.techniques.push(effect.techniqueId);
        description = `习得秘籍: ${effect.techniqueId}`;
      }
      break;

    case 'setFlag':
      s.flags = { ...s.flags, [effect.key]: effect.value };
      const flagName = FLAG_DESC[effect.key];
      if (flagName !== undefined) {
        if (flagName !== '') {
          description = effect.value === true ? `遭遇变故: ${flagName}` : (effect.value === false ? `解除因果: ${flagName}` : `命运更易: ${flagName}`);
        }
      }
      break;

    case 'clearFlag':
      const newFlags = { ...s.flags };
      delete newFlags[effect.key];
      s.flags = newFlags;
      const clearName = FLAG_DESC[effect.key];
      if (clearName) {
        description = `斩断因果: ${clearName}`;
      }
      break;

    case 'startImmortalTrial':
      s.immortalTrial = {
        tier: effect.tier as any,
        trialId: undefined,
        deityId: null,
        deityName: null,
        currentStage: 0,
        totalStages: effect.total,
        completedStages: [],
        claimedRewardStages: [],
        status: 'active',
      };
      description = `天道感应，降下 ${effect.tier === 1 ? '三级' : effect.tier === 2 ? '二级' : effect.tier === 3 ? '一级' : '神王'}仙考`;
      break;

    case 'setImmortalTrialDeity':
      if (s.immortalTrial) {
        s.immortalTrial.deityId = effect.deityId;
        s.immortalTrial.deityName = effect.deityName;
        const pos = IMMORTAL_POSITIONS.find((p) => p.id === effect.deityId);
        description = `仙考确立神祇: ${effect.deityName}${pos ? ' - ' + pos.description : ''}`;
      }
      break;

    case 'advanceImmortalTrialStage':
      if (s.immortalTrial) {
        s.immortalTrial.currentStage++;
        s.immortalTrial.completedStages.push(s.immortalTrial.currentStage);
        if (s.immortalTrial.currentStage >= s.immortalTrial.totalStages) {
          s.immortalTrial.status = 'completed';
        }
        description = `仙考推进，通过第 ${s.immortalTrial.currentStage} 重试炼`;
      }
      break;

    case 'claimImmortalTrialReward':
      if (s.immortalTrial) {
        s.immortalTrial.claimedRewardStages.push(effect.stage);
        description = `天道赐福，获取第 ${effect.stage} 关神赐`;
      }
      break;

    case 'grantImmortalPosition': {
      const pos = IMMORTAL_POSITIONS.find((p) => p.id === effect.godhoodId);
      if (pos) {
        s.immortalPosition = {
          id: pos.id,
          name: pos.name,
          tier: pos.tier === 'earth' ? 1 : pos.tier === 'heaven' ? 2 : pos.tier === 'golden' ? 3 : 4,
          category: pos.tier,
        };
        description = `证道飞升，继承【${pos.name}】之位`;
      }
      break;
    }

    case 'startProfoundTrial':
      s.profoundTrial = {
        tier: effect.tier as any,
        trialId: undefined,
        deityId: null,
        deityName: null,
        currentStage: 0,
        totalStages: effect.total,
        completedStages: [],
        claimedRewardStages: [],
        status: 'active',
      };
      description = `开启玄黄大道试炼`;
      break;

    case 'setProfoundTrialDeity':
      if (s.profoundTrial) {
        s.profoundTrial.deityId = effect.deityId;
        s.profoundTrial.deityName = effect.deityName;
        description = `玄黄大道锚定: ${effect.deityName}`;
      }
      break;

    case 'advanceTimeline':
      s.timelineAge = (s.timelineAge ?? 0) + effect.years;
      description = `修仙纪元更迭 ${effect.years} 载`;
      break;

    case 'death':
      s.dead = true;
      s.deathReason = effect.reason;
      description = `命绝于此: ${effect.reason}`;
      break;

    case 'ending':
      s.endings = [...(s.endings ?? []), effect.endingId];
      const ending = ENDINGS.find((e) => e.id === effect.endingId);
      description = `命途尽头: ${ending?.title ?? effect.title}`;
      break;

    case 'custom':
      description = `[造化变数: ${effect.handler}]`;
      break;

    case 'spendSpiritStones': {
      const cost = Math.max(0, effect.amount);
      const before = s.spiritStones ?? 0;
      s.spiritStones = Math.max(0, before - cost);
      description = `耗用灵石 ${cost} 块`;
      break;
    }

    case 'restoreHealth': {
      const cleared: string[] = [];
      if (s.flags?.injured) { delete s.flags.injured; cleared.push('轻伤'); }
      if (s.flags?.poisoned && effect.clearPoison !== false) { delete s.flags.poisoned; cleared.push('剧毒'); }
      if (s.flags?.minorDeviation) { delete s.flags.minorDeviation; cleared.push('气岔'); }
      if (effect.clearSevere !== false && s.flags?.severelyInjured) {
        delete s.flags.severelyInjured;
        cleared.push('重伤');
      }
      description = cleared.length > 0 ? `疗伤复原，解除：${cleared.join('、')}` : '调息安神，元气略复';
      break;
    }

    case 'clearNegativeFlags': {
      const keys = ['injured', 'severelyInjured', 'poisoned', 'deviation', 'minorDeviation', 'breakthrough-fail', 'heart-demon-risk'];
      const removed = keys.filter((k) => s.flags?.[k]);
      for (const k of removed) delete s.flags[k];
      description = removed.length > 0 ? '涤荡诸般晦气，诸恙皆除' : '道心澄明，无所滞碍';
      break;
    }

    case 'clearBreakthroughFail':
      if (s.flags?.['breakthrough-fail']) {
        delete s.flags['breakthrough-fail'];
        description = '突破阴影消散';
      }
      break;

    case 'clearRecentPill':
      if (s.flags?.recentPill) {
        delete s.flags.recentPill;
        description = '丹药之力已化尽，可再服丹';
      }
      break;

    case 'addKarma':
      s.karma = (s.karma ?? 0) + effect.amount;
      description = effect.amount > 0
        ? `善业增加 ${effect.amount}`
        : `恶业增加 ${-effect.amount}`;
      break;

    case 'addLifespan':
      s.bonusLifespan = (s.bonusLifespan ?? 0) + effect.years;
      description = `寿元增加 ${effect.years} 载`;
      break;

    case 'addReputation':
      s.reputation = (s.reputation ?? 0) + effect.amount;
      description = `声望变动 ${effect.amount > 0 ? '+' : ''}${effect.amount}`;
      break;

    case 'changeAllArtifactGrades': {
      const grades = ['mortal', 'spirit', 'treasure', 'immortal', 'divine', 'chaos'];
      let changed = 0;
      for (const art of s.artifacts) {
        const idx = grades.indexOf(art.grade);
        if (idx >= 0) {
          const newIdx = Math.max(0, Math.min(grades.length - 1, idx + effect.delta));
          if (newIdx !== idx) {
            art.grade = grades[newIdx] as any;
            changed++;
          }
        }
      }
      description = changed > 0 ? `共 ${changed} 件法宝品阶变化` : '法宝品阶不变';
      break;
    }

    case 'setFlagIfLacks':
      if (!s.flags?.[effect.key]) {
        s.flags = { ...s.flags, [effect.key]: effect.value };
        const flagName = FLAG_DESC[effect.key];
        description = flagName && flagName !== '' ? `触发：${flagName}` : '';
      }
      break;

    default:
      description = ``;
  }

  if (!s.dead && isLifespanExceeded(s.age, s.realmIndex, s.bonusLifespan, s.worldType)) {
    s.dead = true;
    s.deathReason = '寿元耗尽';
    description += ' 天人五衰，大限已至。';
  }

  return { state: s, description };
}

export function applyEffects(state: CharacterState, effects?: EventEffect[]): { state: CharacterState; descriptions: string[] } {
  if (!effects || effects.length === 0) return { state, descriptions: [] };
  let s = state;
  const descriptions: string[] = [];
  for (const effect of effects) {
    const result = applyEffect(s, effect);
    s = result.state;
    if (result.description && result.description.trim() !== '') {
      descriptions.push(result.description);
    }
  }
  return { state: s, descriptions };
}

function createInitialBeast(): any {
  const species = BEAST_SPECIES[0];
  return {
    species: species.id,
    speciesName: species.name,
    bloodline: species.bloodline,
    years: species.startingYears,
    elements: species.elements,
    evolutionStage: 0,
    laws: [],
    lawPrototypes: [],
  };
}