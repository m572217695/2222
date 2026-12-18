import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import Arcade from './Arcade';
import GameCard from './GameCard';
import { games } from '@/data/games';
import { useGameStore } from '@/store/useGameStore';

beforeEach(() => {
  localStorage.clear();
  useGameStore.setState({ query: '', category: '全部', soundEnabled: true });
});

describe('游戏厅', () => {
  it('展示全部演示卡片，且列表不直接提供外部游戏跳转', () => {
    render(<Arcade />);
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(screen.getAllByRole('link', { name: /介绍页/ })).toHaveLength(6);
    expect(screen.queryByRole('link', { name: /在新标签页打开/ })).not.toBeInTheDocument();
  });

  it('分类筛选和清空搜索可以恢复结果', async () => {
    const user = userEvent.setup();
    render(<Arcade />);
    await user.click(screen.getByRole('button', { name: '解谜' }));
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: '纸片迷宫' })).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox', { name: '搜索游戏' }), '月球');
    expect(screen.getByText('这一格还没有游戏')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '清除筛选' }));
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(screen.getByRole('searchbox', { name: '搜索游戏' })).toHaveValue('');
  });
});

describe('游戏卡片', () => {
  it('卡片与按钮进入对应的游戏介绍页', () => {
    const game = { ...games[0], url: 'https://example.com/play' };
    render(<GameCard game={game} index={0} />);
    const cardLink = screen.getByRole('link', { name: '查看星港来信详细介绍' });
    const detailLink = screen.getByRole('link', { name: '进入星港来信介绍页' });
    expect(cardLink).toHaveAttribute('href', '/?game=demo-orbit');
    expect(detailLink).toHaveAttribute('href', '/?game=demo-orbit');
    expect(detailLink).not.toHaveAttribute('target');
  });

  it('封面加载失败时回退到原创占位插画', () => {
    const game = { ...games[0], cover: '/covers/missing.png' };
    const { container } = render(<GameCard game={game} index={0} />);
    fireEvent.error(screen.getByAltText('星港来信游戏封面'));
    expect(container.querySelector('.game-art')).toBeInTheDocument();
    expect(screen.queryByAltText('星港来信游戏封面')).not.toBeInTheDocument();
  });
});
