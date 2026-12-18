export type CoverArtKind = 'orbit' | 'maze' | 'moon' | 'gravity' | 'deep' | 'racing';
export type CoverAccent = 'lime' | 'yellow' | 'coral' | 'sky' | 'violet' | 'pink';

export interface GameDefinition {
  id: string;
  title: string;
  englishTitle: string;
  description: string;
  introduction: string[];
  highlights: string[];
  category: string;
  tags: string[];
  cover?: string;
  url?: string;
  featured?: boolean;
  art: CoverArtKind;
  accent: CoverAccent;
}

// 版式演示条目：收到真实游戏资料后，直接替换此数组即可。
export const games: GameDefinition[] = [
  {
    id: 'demo-orbit',
    title: '星港来信',
    englishTitle: 'LETTERS FROM ORBIT',
    description: '一段穿越星际的奇妙旅程。这里将放置你的游戏故事与最吸引人的一句话。',
    introduction: [
      '在群星之间投递一封没有地址的信，沿着轨道寻找失落的坐标。每一次靠近行星，都会揭开下一段旅程。',
      '这里是完整游戏介绍的展示区域。正式使用时，可以写下世界观、核心玩法，以及这款游戏最值得体验的地方。',
    ],
    highlights: ['值得探索的星际故事', '轻松上手的操作方式', '适合碎片时间的旅程'],
    category: '冒险',
    tags: ['像素', '剧情'],
    art: 'orbit',
    accent: 'lime',
    featured: true,
  },
  {
    id: 'demo-maze',
    title: '纸片迷宫',
    englishTitle: 'PAPER MAZE',
    description: '每一次转弯都藏着新可能。用简短介绍告诉玩家，这个谜题世界有何不同。',
    introduction: [
      '一座画在纸上的迷宫，每一次转弯都可能改变出口的位置。观察路线、记住线索，在有限的空间里找到答案。',
      '你可以在这里继续补充关卡设计、解谜规则和挑战目标，让玩家在进入游戏前就理解它的独特之处。',
    ],
    highlights: ['层层递进的谜题设计', '清晰直观的操作规则', '每次尝试都有新发现'],
    category: '解谜',
    tags: ['迷宫', '脑洞'],
    art: 'maze',
    accent: 'yellow',
  },
  {
    id: 'demo-moon',
    title: '月球便利店',
    englishTitle: 'LUNAR STORE',
    description: '在安静轨道旁经营一间小店。封面、经营玩法与治愈瞬间，都由你来定义。',
    introduction: [
      '在安静轨道旁经营一间不打烊的小店，为往来旅人准备食物、补给和一个短暂休息的地方。',
      '详细介绍可以记录经营玩法、顾客故事和成长目标，也可以分享游戏里那些值得停留的治愈瞬间。',
    ],
    highlights: ['轻松自在的经营节奏', '各具故事的星际顾客', '可以慢慢打造的小店'],
    category: '模拟',
    tags: ['经营', '治愈'],
    art: 'moon',
    accent: 'coral',
  },
  {
    id: 'demo-gravity',
    title: '重力画家',
    englishTitle: 'GRAVITY PAINTER',
    description: '让规则成为画笔，让每次尝试留下痕迹。这里适合放下游戏的创意亮点。',
    introduction: [
      '把重力当作画笔，让每一次移动、碰撞和坠落都留下独一无二的轨迹，在规则之中完成自己的作品。',
      '这里适合解释核心机制、创作工具和分享方式，帮助玩家快速理解“我可以在这里创造什么”。',
    ],
    highlights: ['直观有趣的物理规则', '自由开放的创作空间', '每次结果都独一无二'],
    category: '创意',
    tags: ['物理', '沙盒'],
    art: 'gravity',
    accent: 'sky',
  },
  {
    id: 'demo-deep',
    title: '深海频率',
    englishTitle: 'DEEP FREQUENCY',
    description: '潜入声音与色彩交织的水下世界。用一段短文案，传达游戏独特的氛围。',
    introduction: [
      '潜入声音与色彩交织的水下世界，跟随频率穿过海流，在逐渐展开的声景里寻找隐藏的回应。',
      '你可以在这里介绍音乐机制、关卡节奏与视听设计，让玩家在进入游戏前感受到它的氛围。',
    ],
    highlights: ['声音驱动的互动体验', '层次丰富的水下场景', '沉浸而放松的节奏'],
    category: '音乐',
    tags: ['节奏', '氛围'],
    art: 'deep',
    accent: 'violet',
  },
  {
    id: 'demo-racing',
    title: '像素飞行日志',
    englishTitle: 'PIXEL FLIGHT LOG',
    description: '穿过云层，刷新自己的飞行路线。这里将留下你的游戏入口与挑战目标。',
    introduction: [
      '穿过云层与像素风暴，在不断变化的航道里选择自己的路线，把每一次飞行写进新的日志。',
      '详情区域可以补充操作方式、计分规则与挑战目标，也可以告诉玩家怎样刷新自己的最佳纪录。',
    ],
    highlights: ['容易上手的飞行操作', '不断变化的空中航道', '可以反复挑战的纪录'],
    category: '休闲',
    tags: ['飞行', '挑战'],
    art: 'racing',
    accent: 'pink',
  },
];

export const categories = ['全部', ...new Set(games.map((game) => game.category))];

export function isValidGameUrl(url?: string): boolean {
  if (!url?.trim()) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function filterGames(list: GameDefinition[], category: string, query: string) {
  const keyword = query.trim().toLocaleLowerCase('zh-CN');
  return list.filter((game) => {
    const inCategory = category === '全部' || game.category === category;
    if (!inCategory) return false;
    if (!keyword) return true;
    const content = [game.title, game.englishTitle, game.description, game.category, ...game.tags]
      .join(' ')
      .toLocaleLowerCase('zh-CN');
    return content.includes(keyword);
  });
}

export function getLinkedGames(list: GameDefinition[]) {
  return list.filter((game) => isValidGameUrl(game.url));
}
