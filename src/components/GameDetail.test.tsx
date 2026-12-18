import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import GameDetail from './GameDetail';
import { games } from '@/data/games';

const props = { isDark: false, onToggleTheme: vi.fn() };

describe('游戏详情页', () => {
  it('展示完整介绍、玩法亮点与安全外链', () => {
    const game = { ...games[0], url: 'https://example.com/play' };
    render(<GameDetail {...props} game={game} />);
    expect(screen.getByRole('heading', { name: '星港来信', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('关于这款游戏')).toBeInTheDocument();
    expect(screen.getByText(game.introduction[0])).toBeInTheDocument();
    expect(screen.getByText(game.highlights[0])).toBeInTheDocument();
    const openLink = screen.getByRole('link', { name: '打开游戏' });
    expect(openLink).toHaveAttribute('href', 'https://example.com/play');
    expect(openLink).toHaveAttribute('target', '_blank');
    expect(openLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('未配置链接时保留介绍但不提供虚假跳转', () => {
    render(<GameDetail {...props} game={games[0]} />);
    expect(screen.getByText('等待游戏链接')).toBeInTheDocument();
    expect(screen.getByText('当前为版式演示，尚未配置游戏外链')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: '打开游戏' })).not.toBeInTheDocument();
  });

  it('游戏不存在时提供返回入口', () => {
    render(<GameDetail {...props} />);
    expect(screen.getByRole('heading', { name: '没有找到这款游戏' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: '返回游戏厅' })[0]).toHaveAttribute('href', '/');
  });
});
