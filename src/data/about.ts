export interface Experience {
  id: string;
  year: string;
  company: string;
  position: string;
  description: string;
}

export interface Education {
  id: string;
  year: string;
  school: string;
  degree: string;
  description: string;
}

export interface SkillTag {
  id: string;
  label: string;
  category: 'design' | 'dev' | 'tool';
}

/** 项目实践（替代原有虚构履历，可按真实经历继续补充） */
export const experiences: Experience[] = [
  {
    id: 'exp-1',
    year: '2026',
    company: '今日史 APP 设计',
    position: 'UI / UX 设计 · 董天斐',
    description: '围绕「历史上的今天」完成从草图、低保真原型到高保真界面的完整设计，输出色彩与图标规范、展示长图及综合展板，共 42 张设计稿。',
  },
  {
    id: 'exp-2',
    year: '2025',
    company: '踏灵山石阶 · 听古制梵音',
    position: '灵山旅游 IP 形象设计',
    description: '构建灵小禅、灵小僧、灵小龙三位角色，完成三视图、标准色、表情包、插画海报、建筑徽章及衍生文创，形成 4 套完整视觉排版。',
  },
  {
    id: 'exp-3',
    year: '2025',
    company: '小王子的星愿',
    position: '主题海报与视觉插画',
    description: '以薄荷蓝与奶油黄为主调，用自由手绘线条重组星球、玫瑰、狐狸等经典意象，完成主题视觉海报的版式与色彩设计。',
  },
];

/** 学习与方法训练 */
export const educations: Education[] = [
  {
    id: 'edu-1',
    year: '设计实践',
    school: '移动界面与交互设计',
    degree: '信息架构 · 原型 · 视觉规范',
    description: '以文化类应用为对象，训练从用户动线与内容层级出发的界面设计方法，并逐步沉淀可复用的色彩、图标与组件规范。',
  },
  {
    id: 'edu-2',
    year: '设计实践',
    school: 'IP 形象与视觉叙事',
    degree: '角色设定 · 插画延展 · 版式编排',
    description: '围绕文化主题进行角色性格、图形语言与展板叙事的综合训练，探索传统文化在年轻化视觉语境中的表达方式。',
  },
];

export const skillTags: SkillTag[] = [
  { id: 'sk-1', label: 'UI 设计', category: 'design' },
  { id: 'sk-2', label: '交互原型', category: 'design' },
  { id: 'sk-3', label: 'IP 形象设定', category: 'design' },
  { id: 'sk-4', label: '角色三视图', category: 'design' },
  { id: 'sk-5', label: '视觉海报', category: 'design' },
  { id: 'sk-6', label: '插画与图形', category: 'design' },
  { id: 'sk-7', label: '版式编排', category: 'design' },
  { id: 'sk-8', label: '色彩体系', category: 'design' },
  { id: 'sk-9', label: 'Figma', category: 'dev' },
  { id: 'sk-10', label: 'Photoshop', category: 'dev' },
  { id: 'sk-11', label: 'Illustrator', category: 'dev' },
  { id: 'sk-12', label: 'AE (After Effects)', category: 'dev' },
  { id: 'sk-13', label: 'Procreate', category: 'tool' },
  { id: 'sk-14', label: '手绘草图', category: 'tool' },
  { id: 'sk-15', label: '情绪板', category: 'tool' },
  { id: 'sk-16', label: '展板呈现', category: 'tool' },
];

/** 与已交付素材对应的真实统计 */
export const stats = {
  projects: 3,
  boards: 4,
  screens: 42,
  posters: 1,
};

/** 个人联系方式 */
export const contactInfo = {
  phone: '17671680571',
  email: '1639961250@qq.com',
};

export interface Award {
  id: string;
  title: string;
  level: string;
  prize: string;
  role: string;
  date: string;
  work: string;
  description: string;
  certificate: string;
}

/** 竞赛与获奖（依据简历与获奖证书） */
export const awards: Award[] = [
  {
    id: 'award-lingshan',
    title: '米兰设计周 · 中国高校设计学科师生优秀作品展',
    level: '省级 · 湖北赛区',
    prize: '三等奖',
    role: '视觉设计负责人',
    date: '2026.6',
    work: '踏灵山石阶，听古制梵音（灵山心生活 IP）',
    description:
      '打造灵山风景旅游区 IP 形象，整体视觉提取灵山大佛、天下第一掌、百子戏弥勒等地域文化符号，将山水灵韵融入 IP 形象设计，使传统文化通过当代语言走进年轻人视野。',
    certificate: '/portfolio-2026/images/awards/lingshan-award.jpg',
  },
  {
    id: 'award-little-prince',
    title: '米兰设计周 · 中国高校设计学科师生优秀作品展',
    level: '省级 · 湖北赛区',
    prize: '三等奖',
    role: '视觉设计负责人',
    date: '2026.6',
    work: '小王子的星愿',
    description:
      '以扁平化插画风格绘出小王子的轮廓形象，串联起玫瑰、狐狸、星球等经典物品，保留原作诗意哲思，以现代设计赋予全新生命力。',
    certificate: '/portfolio-2026/images/awards/little-prince-award.jpg',
  },
];
