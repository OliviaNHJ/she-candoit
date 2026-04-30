export interface WomanNode {
  id: string;
  name: string;
  era: string;
  quote: string;
  subject: string;
  insight: string;
  x: number;
  y: number;
  avatarIndex: number;
}

export const womenNodes: WomanNode[] = [
  {
    id: 'banzhao',
    name: '班昭',
    era: '东汉 · 中国',
    quote: '夫智者不倍时而弃利，勇士不却死而灭名。',
    subject: '政治',
    insight: '时机与决断：考研择校如同治国，需审时度势，不可盲目跟风。',
    x: 200,
    y: 100,
    avatarIndex: 0,
  },
  {
    id: 'sappho',
    name: '萨福',
    era: '古希腊 · 莱斯博斯岛',
    quote: 'Raise high the roof beam, carpenters. Like Ares comes the bridegroom.',
    subject: '英语一',
    insight: '语言之美：英语不仅是考试科目，更是通往另一世界的钥匙。',
    x: 600,
    y: 300,
    avatarIndex: 1,
  },
  {
    id: 'wuzetian',
    name: '武则天',
    era: '唐 · 中国',
    quote: '君子虽殒，善名不灭；小人虽贵，恶名不消。',
    subject: '法基',
    insight: '规则与突破：法律是秩序的基石，而真正的智慧在于理解规则背后的精神。',
    x: 200,
    y: 500,
    avatarIndex: 2,
  },
  {
    id: 'hildegard',
    name: '希尔德加德',
    era: '中世纪 · 德意志',
    quote: 'The fire has its flame and praises God.',
    subject: '法综',
    insight: '综合视野：法理学如同信仰体系，需要多维度的理解与内化。',
    x: 600,
    y: 700,
    avatarIndex: 3,
  },
  {
    id: 'mirabai',
    name: '米拉拜',
    era: '16世纪 · 印度',
    quote: 'I am mad with love, and no one understands my plight.',
    subject: '英语一',
    insight: ' passionate persistence: 坚持所爱，阅读与写作终将得心应手。',
    x: 200,
    y: 900,
    avatarIndex: 4,
  },
  {
    id: 'emilydickinson',
    name: '艾米莉·狄金森',
    era: '19世纪 · 美国',
    quote: 'I dwell in possibility.',
    subject: '政治',
    insight: '可能性思维：政治理论不是死记硬背，而是理解社会运行的多种可能。',
    x: 600,
    y: 1100,
    avatarIndex: 5,
  },
  {
    id: 'mariecurie',
    name: '玛丽·居里',
    era: '现代 · 波兰/法国',
    quote: 'Life is not easy for any of us. But what of that? We must have perseverance.',
    subject: '政治',
    insight: '理想信念：考研是一场持久战，唯有坚韧不拔方能抵达终点。',
    x: 200,
    y: 1300,
    avatarIndex: 6,
  },
  {
    id: 'frida',
    name: '弗里达·卡罗',
    era: '20世纪 · 墨西哥',
    quote: 'Pies, para que los quiero si tengo alas para volar.',
    subject: '法基',
    insight: '自我超越：法律的严谨与艺术的自由并不矛盾，二者皆需深度思考。',
    x: 600,
    y: 1500,
    avatarIndex: 7,
  },
  {
    id: 'qjin',
    name: '秋瑾',
    era: '清末 · 中国',
    quote: '一腔热血勤珍重，洒去犹能化碧涛。',
    subject: '法综',
    insight: '变革精神：法律人当有改变社会的勇气与担当，此乃法治之魂。',
    x: 200,
    y: 1700,
    avatarIndex: 8,
  },
  {
    id: 'simone',
    name: '西蒙娜·德·波伏瓦',
    era: '20世纪 · 法国',
    quote: 'On ne nait pas femme, on le devient.',
    subject: '英语一',
    insight: '建构与成长：考研不是天生的能力，而是日复一日的建构与积累。',
    x: 600,
    y: 1900,
    avatarIndex: 9,
  },
];

export const thresholds = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];

export const svgPathD = womenNodes.reduce((path, node, i) => {
  if (i === 0) return `M ${node.x} ${node.y}`;
  const prev = womenNodes[i - 1];
  const cpx1 = prev.x + (node.x - prev.x) * 0.5;
  const cpy1 = prev.y + 80;
  const cpx2 = prev.x + (node.x - prev.x) * 0.5;
  const cpy2 = node.y - 80;
  return `${path} C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${node.x} ${node.y}`;
}, '');
