export interface SpecialProject {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  description: string;
  cover: string;
  tags: string[];
  date: string;
  client: string;
  role: string;
  tools: string[];
  sections: {
    background: string;
    challenge: string;
    solution: string;
    result: string;
  };
  gallery: string[];
  processImages: string[];
  demoVideo?: {
    src: string;
    poster: string;
    caption?: string;
  };
}

const P = '/portfolio-2026/images/works';

export const specialProjects: SpecialProject[] = [
  {
    id: 'jinrishi-board',
    title: '今日史 APP · 从原型到展板的完整设计',
    category: 'UI/UX',
    shortDesc: '以「历史上的今天」为线索，把年表、日历与名人名言编织成轻盈可读的时间叙事。',
    description: '围绕「今日史」完成的文化类移动应用设计：以米白纸感与绛红纹样建立东方气质，形成从草图、低保真、高保真到展示长图与综合展板的完整交付。',
    cover: `${P}/jinrishi-board.jpg`,
    tags: ['UI 设计', '信息架构', '视觉规范', '文化产品'],
    date: '2026',
    client: '董天斐',
    role: '界面与视觉设计',
    tools: ['Figma', 'Photoshop', 'Illustrator', '原型设计'],
    sections: {
      background: '「今日史」是一款以「历史上的今天」为入口的文化类 APP，希望让用户在每日打开应用时，与一段历史不期而遇。项目涵盖首页、历史年表、日历、名人名言、栏目与个人主页等核心场景。',
      challenge: '历史文化内容往往信息密度高、阅读负担重。设计需要在「知识的可信感」与「日常的轻盈感」之间找到平衡，同时让多级分类、年表与卡片在不同屏幕尺寸下保持清晰的层级关系。',
      solution: '以米白纸感为底，绛红作为印章与强调色，辅以传统纹样建立识别度；图标采用简洁线稿，内容卡片以留白分隔。交互上以日期为锚点串联「历史今日」「历史年表」与「名人名言」，并补全加载、无网络等状态设计，形成低保真到高保真的连续演进。',
      result: '完成 42 张界面与展板设计稿，包含低保真原型、高保真界面、三张展示长图与综合展板，形成一套视觉统一、可直接用于演示与评审的完整方案。',
    },
    gallery: [
      `${P}/jinrishi-home.jpg`,
      `${P}/jinrishi-loading.jpg`,
      `${P}/jinrishi-timeline.jpg`,
      `${P}/jinrishi-web.jpg`,
    ],
    processImages: [`${P}/jinrishi-long.jpg`],
    demoVideo: {
      src: '/portfolio-2026/videos/jinrishi-demo.mp4',
      poster: `${P}/jinrishi-video-poster.jpg`,
      caption: '今日史 APP 动态交互演示 · AE 输出',
    },
  },
  {
    id: 'lingshan-identity',
    title: '灵山心生活 IP · 踏灵山石阶，听古制梵音',
    category: 'IP 形象',
    shortDesc: '以灵小禅、灵小僧、灵小龙三位角色，把古寺的静与茶园的青转译为可延展的文旅 IP。',
    description: '灵山旅游 IP 形象设计：从角色设定、表情包、三视图与标准色，延伸到邮票插画、建筑徽章、主题海报与日常文创，共四套完整视觉排版。',
    cover: `${P}/lingshan-01.jpg`,
    tags: ['IP 形象', '角色设定', '插画海报', '衍生文创'],
    date: '2025',
    client: '灵山旅游 IP 设计',
    role: 'IP 形象与视觉延展设计',
    tools: ['Illustrator', 'Photoshop', 'Procreate', '手绘'],
    sections: {
      background: '项目以「踏灵山石阶，听古制梵音」为题，灵感来自青火缭绕的古寺、层叠的生态茶园、山间鸟鸣与傍晚山风，希望让灵山不只是风景，而成为一段能慢下来的治愈之旅。',
      challenge: '如何把厚重的佛教文化与山林灵气转译为年轻、亲切且不失庄重的 IP 形象，并让这套形象在表情包、海报、建筑徽章与实体文创之间保持统一识别度，是本次设计的核心课题。',
      solution: '设定「灵小禅」「灵小僧」「灵小龙」三位性格互补的角色：慈悲大度、沉静内敛、活泼灵动。以暖金、赭红、松绿与墨黑构成标准色体系，先完成三视图与表情包，再延伸邮票式插画、四款主题海报、建筑徽章与鼠标垫、挂绳、杯具、帆布袋、拼图、贴纸、毛绒公仔等文创应用。',
      result: '形成四套结构清晰、语言统一的排版提案：IP 介绍与标准色、插画延伸与建筑海报、IP 衍生文创等，构建了从平面到实物的完整视觉资产。',
    },
    gallery: [
      `${P}/lingshan-02.jpg`,
      `${P}/lingshan-03.jpg`,
      `${P}/lingshan-04.jpg`,
    ],
    processImages: [`${P}/lingshan-01.jpg`],
  },
  {
    id: 'little-prince',
    title: '小王子的星愿 · 主题海报',
    category: '视觉海报',
    shortDesc: '用薄荷蓝与奶油黄托住童话想象，让线条自由地弯、颜色轻轻地撞。',
    description: '《小王子》主题视觉海报：以手绘感轮廓串联星球、玫瑰、狐狸、酒杯与金色发丝，在留白与节奏之间呈现纯净的童话叙事。',
    cover: `${P}/little-prince.jpg`,
    tags: ['海报设计', '插画', '色彩构成', '文字编排'],
    date: '2025',
    client: 'Le Petit Prince · 主题海报',
    role: '海报与插画设计',
    tools: ['Illustrator', 'Photoshop', '手绘'],
    sections: {
      background: '以《小王子》中「真正重要的东西，用眼睛是看不见的」为情绪起点，尝试把文学中的纯真、孤独与温柔转译为一张无需过多解释的视觉海报。',
      challenge: '经典文本已被无数视觉化演绎，因此需要避开具象复刻，用更轻盈的图形语言与克制的色彩关系，重新传达童话的想象力与温度。',
      solution: '薄荷蓝作为安静的底色，奶油黄铺陈小王子的金色发丝与星体意象，珊瑚、雾绿与淡紫点缀酒杯、玫瑰、星星与行星。粗黑的手绘线条串联全部元素，形成自由而有序的视觉流动；「Le petit prince / 小王子」以大小对比的字体编排 anchors 画面上方。',
      result: '完成一张兼具叙事性与装饰性的主题海报，图形、文字与留白相互呼吸，形成可延展为系列插画的视觉基调。',
    },
    gallery: [`${P}/little-prince.jpg`],
    processImages: [],
  },
];

export const getSpecialProjectById = (id: string): SpecialProject | undefined => {
  return specialProjects.find((p) => p.id === id);
};

export const getAdjacentProjects = (currentId: string): { prev: SpecialProject | null; next: SpecialProject | null } => {
  const index = specialProjects.findIndex((p) => p.id === currentId);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? specialProjects[index - 1] : null,
    next: index < specialProjects.length - 1 ? specialProjects[index + 1] : null,
  };
};
