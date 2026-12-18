import { describe, expect, it } from 'vitest';
import { filterGames, games, getLinkedGames, isValidGameUrl } from './games';

describe('游戏链接校验', () => {
  it('只接受有效的 HTTP 与 HTTPS 地址', () => {
    expect(isValidGameUrl('https://example.com/game')).toBe(true);
    expect(isValidGameUrl('http://localhost:5173')).toBe(true);
    expect(isValidGameUrl('javascript:alert(1)')).toBe(false);
    expect(isValidGameUrl('ftp://example.com/game')).toBe(false);
    expect(isValidGameUrl('not a url')).toBe(false);
    expect(isValidGameUrl('  ')).toBe(false);
    expect(isValidGameUrl()).toBe(false);
  });

  it('随机候选只保留链接有效的游戏', () => {
    const candidates = getLinkedGames([
      { ...games[0], url: 'https://example.com/orbit' },
      { ...games[1], url: 'javascript:alert(1)' },
      games[2],
    ]);
    expect(candidates.map((game) => game.id)).toEqual(['demo-orbit']);
  });
});

describe('游戏搜索与筛选', () => {
  it('可按分类筛选', () => {
    expect(filterGames(games, '解谜', '').map((game) => game.title)).toEqual(['纸片迷宫']);
  });

  it('搜索覆盖名称、英文名称、介绍和标签', () => {
    expect(filterGames(games, '全部', 'ORBIT')).toHaveLength(1);
    expect(filterGames(games, '全部', '脑洞')).toHaveLength(1);
    expect(filterGames(games, '全部', '水下世界')).toHaveLength(1);
    expect(filterGames(games, '全部', '月球')).toHaveLength(1);
  });

  it('分类与关键词同时生效，无结果时返回空数组', () => {
    expect(filterGames(games, '解谜', '月球')).toEqual([]);
    expect(filterGames(games, '全部', '不存在的游戏')).toEqual([]);
    expect(filterGames(games, '全部', '  ')).toHaveLength(games.length);
  });
});
