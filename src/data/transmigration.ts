// src/data/transmigration.ts
// 穿越方式 - 决定角色起点与先天优势

import type { TransmigrationDef } from '../types/data';
import type { TransmigrationMode } from '../types/core';

export const TRANSMIGRATION_MODES: TransmigrationDef[] = [
  {
    id: 'native',
    name: '原住民',
    description: '土生土长的本世界居民，对世界规则了如指掌。没有穿越者的金手指，但根基扎实，与世界气运相连。',
    advantages: [
      '与世界气运相连，渡劫成功率+10%',
      '人脉根基深厚，宗门接纳度高',
      '心魔较弱，修炼稳固',
      '掌握本地语言、习俗、地理',
    ],
    disadvantages: [
      '无前世记忆，难以预知剧情',
      '无特殊血脉加成',
      '需要按部就班修炼',
    ],
    initialEffects: ['渡劫成功率+10%', '心魔值-20'],
  },
  {
    id: 'soul',
    name: '魂穿附身',
    description: '灵魂穿越异界，附身于刚刚死亡的原住民身上。继承肉身记忆与身份，但灵魂强度与肉身需重新磨合。',
    advantages: [
      '拥有前世记忆，知晓剧情走向',
      '灵魂强度高，神识远超同阶',
      '可继承原主部分人脉资源',
      '心智成熟，少走弯路',
    ],
    disadvantages: [
      '肉身磨合期长，初期修炼受限',
      '原主仇家可能找上门',
      '灵魂与肉身排斥，渡劫危险+15%',
      '可能被原主残魂反噬',
    ],
    initialEffects: ['神识+50%', '渡劫成功率-15%', '拥有前世记忆碎片'],
  },
  {
    id: 'body',
    name: '肉体穿越',
    description: '肉身与灵魂一同穿越，降临异界。保留原本的肉身强度与修炼根基，但需要适应新世界的灵气法则。',
    advantages: [
      '保留原本身躯，肉身强度高',
      '修炼根基扎实，无需重头开始',
      '灵魂与肉身契合，渡劫无碍',
      '前世功法可继续修炼',
    ],
    disadvantages: [
      '世界法则排斥，初期修炼减速',
      '人脉归零，需要重新建立',
      '前世功法可能因法则不同而失效',
      '可能被本地强者视为异端',
    ],
    initialEffects: ['肉身强度+30%', '初期修炼速度-20%', '法则排斥需要适应'],
  },
  {
    id: 'rebirth',
    name: '时光重生',
    description: '时光倒流，回到自己年轻时期。带着前世记忆与遗憾重来一世，每一步都心中有数。',
    advantages: [
      '知晓未来大势，可提前布局',
      '保留前世修炼感悟',
      '可弥补前世遗憾',
      '人脉根基依旧',
    ],
    disadvantages: [
      '蝴蝶效应改变剧情，预知可能失效',
      '心境不稳，容易执念',
      '前世仇敌依旧存在',
      '若与前世不同则心境崩溃',
    ],
    initialEffects: ['预知未来大势', '心境+10', '修炼感悟+30%'],
  },
];

export function getTransmigrationDef(id: TransmigrationMode): TransmigrationDef {
  return TRANSMIGRATION_MODES.find((t) => t.id === id) ?? TRANSMIGRATION_MODES[0];
}
