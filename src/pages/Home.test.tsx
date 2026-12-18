import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import Home from './Home';
import { useGameStore } from '@/store/useGameStore';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.dataset.theme = 'light';
  window.history.replaceState({}, '', '/');
  useGameStore.setState({ query: '', category: '全部', soundEnabled: false });
});

describe('首页交互', () => {
  it('没有有效链接时，随机选择会显示明确提示', async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole('button', { name: '随机选一款游戏' }));
    expect(screen.getByText(/当前筛选下还没有已配置链接的游戏/)).toBeInTheDocument();
  });

  it('可以切换明暗主题与展开移动菜单', async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole('button', { name: '切换深色主题' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByRole('button', { name: '切换浅色主题' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '打开菜单' }));
    expect(screen.getByRole('button', { name: '关闭菜单' })).toHaveAttribute('aria-expanded', 'true');
  });
});
