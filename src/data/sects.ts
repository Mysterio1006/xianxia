// src/data/sects.ts
// 修仙宗门 - 参考原版的史莱克/武魂殿

import type { SectDef } from '../types/data';

export const SECTS: SectDef[] = [
  // ===== 正道大宗门 (storyBranch = 1) =====
  {
    id: 'tai-vu-sect',
    name: '太虚宗',
    description: '正道第一大宗，传承万年，门下弟子数万。以剑道闻名，宗主太虚真人乃化神期大能。',
    faction: 'righteous',
    specialties: ['剑道', '阵法', '炼丹'],
    entryRequirement: '筑基期以上，灵根至少真灵根',
    famousMembers: ['太虚真人', '青莲剑仙', '玄机长老'],
  },
  {
    id: 'xuan-tian-sect',
    name: '玄天宗',
    description: '正道三大宗之一，以雷法闻名。宗门建于九天之上，雷电环绕。',
    faction: 'righteous',
    specialties: ['雷法', '剑道', '炼器'],
    entryRequirement: '筑基期以上，雷灵根或金灵根',
    famousMembers: ['玄天老祖', '雷霄真人', '九霄剑君'],
  },
  {
    id: 'qing-yun-sect',
    name: '青云宗',
    description: '正道三大宗之一，以风法与符箓闻名。宗门建于云海之上。',
    faction: 'righteous',
    specialties: ['风法', '符箓', '阵法'],
    entryRequirement: '筑基期以上，风灵根或水灵根',
    famousMembers: ['青云老祖', '云霄真人', '风灵子'],
  },
  {
    id: 'wu-liang-sect',
    name: '无量宗',
    description: '佛门正宗，以佛法普度众生。门下僧众皆是慈悲为怀，但战力极强。',
    faction: 'righteous',
    specialties: ['佛法', '炼体', '阵法'],
    entryRequirement: '筑基期以上，光灵根或土灵根',
    famousMembers: ['无量佛祖', '金刚上人', '普贤尊者'],
  },
  {
    id: 'bai-hua-sect',
    name: '百花谷',
    description: '只收女弟子的宗门，以木法与丹道闻名。谷主百花仙子美艳无双。',
    faction: 'righteous',
    specialties: ['木法', '炼丹', '魅惑'],
    entryRequirement: '筑基期以上女修，木灵根或水灵根',
    famousMembers: ['百花仙子', '月华仙子', '青鸾仙子'],
  },
  // ===== 魔道大宗门 (storyBranch = 2) =====
  {
    id: 'xue-he-sect',
    name: '血河宗',
    description: '魔道第一大宗，以血法闻名。宗门建于血海之上，万年来血海不枯。',
    faction: 'demonic',
    specialties: ['血法', '炼魂', '阵法'],
    entryRequirement: '筑基期以上，无灵根限制',
    famousMembers: ['血河老祖', '血煞真人', '血影魔君'],
  },
  {
    id: 'wan-du-sect',
    name: '万毒门',
    description: '魔道三大宗之一，以毒法闻名。门下弟子皆精通毒术。',
    faction: 'demonic',
    specialties: ['毒法', '炼尸', '阵法'],
    entryRequirement: '筑基期以上，木灵根或暗灵根',
    famousMembers: ['万毒老祖', '五毒真人', '百毒魔君'],
  },
  {
    id: 'hun-yuan-sect',
    name: '魂殿',
    description: '魔道三大宗之一，以魂法闻名。专收魂魄炼制魂器，邪异无比。',
    faction: 'demonic',
    specialties: ['魂法', '炼魂', '阵法'],
    entryRequirement: '筑基期以上，暗灵根或雷灵根',
    famousMembers: ['魂殿之主', '魂煞真人', '万魂魔君'],
  },
  {
    id: 'tian-mo-sect',
    name: '天魔宗',
    description: '魔道第一大宗（与血河宗并列），以天魔大法闻名。门下弟子皆精通魅惑。',
    faction: 'demonic',
    specialties: ['天魔大法', '魅惑', '幻术'],
    entryRequirement: '筑基期以上，无灵根限制',
    famousMembers: ['天魔老祖', '天魔女', '幻魔真人'],
  },
  {
    id: 'jiu-you-sect',
    name: '九幽宗',
    description: '魔道神秘宗门，专修九幽之力。门下弟子多隐匿行事，神出鬼没。',
    faction: 'demonic',
    specialties: ['九幽之力', '隐匿', '暗杀'],
    entryRequirement: '筑基期以上，暗灵根',
    famousMembers: ['九幽老祖', '幽冥真人', '暗影魔君'],
  },
  // ===== 中立宗门 =====
  {
    id: 'wan-bao-ge',
    name: '万宝阁',
    description: '中立的商会组织，以炼器与贸易闻名。门下弟子皆精通炼器与商道。',
    faction: 'neutral',
    specialties: ['炼器', '商道', '阵法'],
    entryRequirement: '筑基期以上，无灵根限制',
    famousMembers: ['万宝阁主', '炼器大师', '商道真人'],
  },
  {
    id: 'tian-ji-ge',
    name: '天机阁',
    description: '中立的情报组织，以天机术闻名。门下弟子皆精通天机术。',
    faction: 'neutral',
    specialties: ['天机术', '阵法', '卜算'],
    entryRequirement: '筑基期以上，无灵根限制',
    famousMembers: ['天机老祖', '天机真人', '卜算子'],
  },
];

export function getSectById(id: string): SectDef | undefined {
  return SECTS.find((s) => s.id === id);
}

export function getSectsByFaction(faction: string): SectDef[] {
  return SECTS.filter((s) => s.faction === faction);
}
