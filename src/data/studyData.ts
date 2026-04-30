export interface SubjectPhase {
  phase: string;
  timeframe: string;
  tasks: string[];
  focus: string;
}

export interface SubjectData {
  id: string;
  name: string;
  color: string;
  icon: string;
  phases: SubjectPhase[];
  materials: StudyMaterial[];
}

export interface StudyMaterial {
  id: string;
  title: string;
  author: string;
  rating: number;
  category: string;
  description: string;
}

export const subjectsData: SubjectData[] = [
  {
    id: 'english',
    name: '英语一',
    color: '#6A0DAD',
    icon: 'BookOpen',
    phases: [
      {
        phase: '基础夯实期',
        timeframe: '3月 - 6月',
        tasks: ['5500考纲词汇一轮背诵', '长难句每日精析2句', '2005-2010年真题阅读精读', '语法体系全面梳理'],
        focus: '词汇量 + 句子理解能力',
      },
      {
        phase: '强化突破期',
        timeframe: '7月 - 9月',
        tasks: ['真题词汇二轮记忆', '2011-2019年阅读精做+精析', '翻译题型专项训练', '大/小作文模板积累'],
        focus: '阅读准确率 + 写作输出',
      },
      {
        phase: '冲刺提分期',
        timeframe: '10月 - 12月',
        tasks: ['2020-2025年真题全真模拟', '完型与新题型技巧训练', '作文独立写作与批改', '高频词组与固定搭配'],
        focus: '全真模拟 + 弱项突破',
      },
    ],
    materials: [
      { id: 'e1', title: '考研英语词汇红宝书', author: '考研英语命题研究组', rating: 4.8, category: '词汇', description: '考纲词汇全覆盖，例句经典' },
      { id: 'e2', title: '历年考研英语真题解析', author: '张剑', rating: 4.9, category: '真题', description: '黄皮书系列，解析详尽透彻' },
      { id: 'e3', title: '考研英语长难句解密', author: '何凯文', rating: 4.6, category: '语法', description: '长难句分析方法论' },
      { id: 'e4', title: '考研英语高分写作', author: '王江涛', rating: 4.7, category: '写作', description: '高分范文与写作思路' },
    ],
  },
  {
    id: 'politics',
    name: '政治一',
    color: '#FF4500',
    icon: 'Landmark',
    phases: [
      {
        phase: '基础预热期',
        timeframe: '6月 - 8月',
        tasks: ['马原核心概念理解', '毛中特框架搭建', '史纲时间轴梳理', '思修法基基础概念'],
        focus: '理解为主，建立知识框架',
      },
      {
        phase: '强化刷题期',
        timeframe: '9月 - 10月',
        tasks: ['1000题精刷+错题整理', '重要会议与政策梳理', '时政热点每日积累', '多选题专项突破'],
        focus: '刷题训练 + 时政敏感',
      },
      {
        phase: '冲刺背诵期',
        timeframe: '11月 - 12月',
        tasks: ['肖四肖八模拟与背诵', '主观题答题模板', '时政终极汇总', '选择题手感保持'],
        focus: '背诵 + 模拟实战',
      },
    ],
    materials: [
      { id: 'p1', title: '肖秀荣考研政治1000题', author: '肖秀荣', rating: 4.9, category: '刷题', description: '必刷题库，覆盖全面' },
      { id: 'p2', title: '肖秀荣冲刺8套卷', author: '肖秀荣', rating: 4.9, category: '模拟', description: '冲刺阶段必做模拟' },
      { id: 'p3', title: '肖秀荣终极预测4套卷', author: '肖秀荣', rating: 4.9, category: '押题', description: '主观题背诵核心资料' },
      { id: 'p4', title: '徐涛核心考案', author: '徐涛', rating: 4.7, category: '教材', description: '系统讲解，适合基础阶段' },
    ],
  },
  {
    id: 'faji',
    name: '法基（刑法+民法）',
    color: '#BF40BF',
    icon: 'Scale',
    phases: [
      {
        phase: '基础精学期',
        timeframe: '3月 - 6月',
        tasks: ['刑法总论+分论系统学习', '民法总论+物权+债权+人身权', '基础概念逐条理解', '配套章节真题'],
        focus: '法条理解 + 体系构建',
      },
      {
        phase: '强化巩固期',
        timeframe: '7月 - 9月',
        tasks: ['刑法+民法二轮精学', '真题分章节精做', '主观题初步训练', '法条背诵启动'],
        focus: '真题实战 + 背诵启动',
      },
      {
        phase: '冲刺背诵期',
        timeframe: '10月 - 12月',
        tasks: ['全面背诵刑法民法要点', '主观题专项突破', '法条分析题训练', '全真模拟考试'],
        focus: '背诵 + 输出能力',
      },
    ],
    materials: [
      { id: 'fj1', title: '考试分析（法硕非法学）', author: '教育部考试中心', rating: 4.9, category: '教材', description: '官方指定教材，一切的根本' },
      { id: 'fj2', title: '刑法分则深度解读', author: '车润海', rating: 4.8, category: '刑法', description: '刑法分则讲解深入浅出' },
      { id: 'fj3', title: '民法典精讲', author: '岳业鹏', rating: 4.8, category: '民法', description: '民法体系化讲解' },
      { id: 'fj4', title: '法律硕士历年真题详解', author: '文运法硕', rating: 4.7, category: '真题', description: '分章节真题详解' },
    ],
  },
  {
    id: 'fazong',
    name: '法综（法理学+宪法+法制史）',
    color: '#FFD700',
    icon: 'Scroll',
    phases: [
      {
        phase: '基础精学期',
        timeframe: '4月 - 7月',
        tasks: ['法理学五论系统学习', '宪法学知识体系搭建', '中国法制史时间线梳理', '配套章节真题'],
        focus: '理论理解 + 历史脉络',
      },
      {
        phase: '强化背诵期',
        timeframe: '8月 - 10月',
        tasks: ['法综全面背诵启动', '法理学主观题训练', '宪法法条精准记忆', '法制史专题对比'],
        focus: '背诵 + 主观题训练',
      },
      {
        phase: '冲刺整合期',
        timeframe: '11月 - 12月',
        tasks: ['法综冲刺背诵', '论述题写作训练', '跨学科知识串联', '全真模拟考试'],
        focus: '输出能力 + 知识整合',
      },
    ],
    materials: [
      { id: 'fz1', title: '法理学精讲', author: '马峰', rating: 4.8, category: '法理', description: '法理学五论体系化讲解' },
      { id: 'fz2', title: '宪法学精讲', author: '马峰', rating: 4.7, category: '宪法', description: '宪法条文精讲精析' },
      { id: 'fz3', title: '中国法制史精讲', author: '龚成思', rating: 4.7, category: '法制史', description: '历史脉络清晰梳理' },
      { id: 'fz4', title: '法硕主观题必备', author: '文运法硕', rating: 4.6, category: '主观题', description: '主观题答题模板汇总' },
    ],
  },
];

export const quotes: string[] = [
  '你背不下来的书，总有人能背下来。那么不好意思，你想去的学校也只能别人去了。',
  '考研就像在黑屋子里洗衣服，你不知道洗干净没有，只能一遍一遍去洗。',
  '不是因为看到希望才坚持，而是坚持了才看到希望。',
  '今天你做别人不愿意做的事，明天你就能做别人做不到的事。',
  '星光不问赶路人，时光不负有心人。',
  '你的努力，终将让你成为别人的光。',
  '法硕之路虽艰，但你比想象中更强大。',
  '每一页书都是通往未来的阶梯。',
  '相信自己，你比你以为的更有力量。',
  '成功的路上并不拥挤，因为坚持的人不多。',
  '每天进步一点点，考场超越一大片。',
  '现在的苦，是未来回忆里的甜。',
  '法律人的使命：以所学，致所用，以所信，行所事。',
  '你的竞争对手不是别人，而是昨天的自己。',
  '来得及，考得上，你可以。',
];

export interface QAItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const qaData: QAItem[] = [
  {
    id: 'qa1',
    question: '什么时候开始背诵法综最合适？',
    answer: '建议法综背诵从8月启动。法理学和宪法需要精准记忆的内容较多，法制史则需要时间线串联。7月前以理解为主，8月开始系统背诵，12月进入冲刺背诵。注意：背诵的前提是理解，切忌死记硬背。',
    category: '背诵规划',
  },
  {
    id: 'qa2',
    question: '非法本跨考法硕，专业课需要报班吗？',
    answer: '取决于个人基础和自律程度。如果你是自学能力强、善于整理框架的人，可以通过网课+教材+真题完成备考。如果基础薄弱或需要外部监督，可以选择性报班。建议：无论是否报班，考试分析+真题都是核心，不能替代。',
    category: '备考策略',
  },
  {
    id: 'qa3',
    question: '英语基础很差，怎么开始准备英语一？',
    answer: '首先不要畏惧。建议从三步走：(1) 用1-2个月狂背单词，达到看到认识的程度；(2) 配合长难句课程，理解句子结构；(3) 从早期的真题开始精读，每篇阅读逐句翻译。重点是：坚持！英语提升是渐进的过程。',
    category: '英语备考',
  },
  {
    id: 'qa4',
    question: '政治需要什么时候开始准备？',
    answer: '政治建议6月开始，不宜过早也不宜过晚。6-8月听课理解马原、毛中特等重点，9-10月刷1000题，11-12月做肖八肖四并背诵主观题。时政部分11月集中突击即可。',
    category: '政治备考',
  },
  {
    id: 'qa5',
    question: '法硕非法学和法学有什么区别？',
    answer: '主要区别：(1) 学制：非法学通常3年，法学通常2-3年；(2) 考试内容：非法学考专业基础课(刑法+民法)+专业综合课(法理+宪法+法制史)，法学考试深度更大；(3) 招生对象：非法学限本科非法学专业报考。',
    category: '考试政策',
  },
  {
    id: 'qa6',
    question: '如何平衡四科的学习时间？',
    answer: '建议时间分配比例：法基30%、法综25%、英语25%、政治20%。具体可根据个人强弱调整。3-6月重法基英语，6-8月加入政治，8月后四科并进。每天保证至少2-3科的学习轮换，避免单科疲劳。',
    category: '时间规划',
  },
];

export const hotTags = [
  '背诵规划', '备考策略', '英语备考', '政治备考', '考试政策',
  '时间规划', '择校建议', '复试准备', '调剂信息', '心态调整',
];
