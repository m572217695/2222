import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Arcade from '@/components/Arcade';
import Footer from '@/components/Footer';
import GameDetail from '@/components/GameDetail';
import Guide from '@/components/Guide';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import { categories, filterGames, games, getLinkedGames } from '@/data/games';
import { useTheme } from '@/hooks/useTheme';
import { useGameStore } from '@/store/useGameStore';
import { playSound } from '@/utils/sound';

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);
  const query = useGameStore((state) => state.query);
  const category = useGameStore((state) => state.category);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleRandom = () => {
    const candidates = getLinkedGames(filterGames(games, category, query));
    if (!candidates.length) {
      playSound('notice', soundEnabled);
      setNotice('当前筛选下还没有已配置链接的游戏，先逛逛封面与介绍吧。');
      return;
    }
    const game = candidates[Math.floor(Math.random() * candidates.length)];
    playSound('open', soundEnabled);
    window.open(game.url, '_blank', 'noopener,noreferrer');
    setNotice(`正在新标签页打开「${game.title}」`);
  };

  const handleToggleSound = () => {
    playSound('click', !soundEnabled);
    toggleSound();
  };

  const handleToggleTheme = () => {
    playSound('click', soundEnabled);
    toggleTheme();
  };

  const detailId = new URLSearchParams(window.location.search).get('game');
  if (detailId) {
    return <GameDetail game={games.find((game) => game.id === detailId)} isDark={theme === 'dark'} onToggleTheme={handleToggleTheme} />;
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#arcade">跳到游戏列表</a>
      <Header isDark={theme === 'dark'} soundEnabled={soundEnabled} onRandom={handleRandom} onToggleTheme={handleToggleTheme} onToggleSound={handleToggleSound} />
      <main>
        <Hero gameCount={games.length} categoryCount={categories.length - 1} linkedCount={getLinkedGames(games).length} onRandom={handleRandom} />
        <Marquee />
        <Arcade />
        <Guide />
      </main>
      <Footer />
      {notice && (
        <div className="toast" role="status">
          <span className="toast-light" />
          <p>{notice}</p>
          <button onClick={() => setNotice('')} aria-label="关闭提示"><X size={17} /></button>
        </div>
      )}
    </div>
  );
}
