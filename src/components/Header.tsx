import { useEffect, useState } from 'react';
import { Dices, Gamepad2, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  soundEnabled: boolean;
  onRandom: () => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
}

const links = [
  { href: '#arcade', label: '游戏厅' },
  { href: '#guide', label: '收录说明' },
  { href: '#about', label: '关于本站' },
];

export default function Header({ isDark, soundEnabled, onRandom, onToggleTheme, onToggleSound }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const handleRandom = () => {
    setMenuOpen(false);
    onRandom();
  };

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="汉堡游戏首页" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark"><Gamepad2 size={25} strokeWidth={2.4} /></span>
        <span className="brand-copy">
          <strong>汉堡游戏</strong>
          <small>BURGER GAMES</small>
        </span>
      </a>
      <nav id="main-nav" className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="主导航">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
        ))}
        <button className="mobile-random" onClick={handleRandom}><Dices size={18} />随机选一款</button>
        <button className="mobile-sound" onClick={onToggleSound}>
          {soundEnabled ? <VolumeX size={18} /> : <Volume2 size={18} />}
          {soundEnabled ? '关闭界面音效' : '开启界面音效'}
        </button>
      </nav>
      <div className="header-actions">
        <button className="random-nav" onClick={handleRandom} aria-label="随机选一款游戏">
          <Dices size={18} /><span>随机一款</span>
        </button>
        <button className="icon-button desktop-action" onClick={onToggleSound} aria-label={soundEnabled ? '关闭音效' : '开启音效'} title={soundEnabled ? '关闭音效' : '开启音效'}>
          {soundEnabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
        </button>
        <button className="icon-button" onClick={onToggleTheme} aria-label={isDark ? '切换浅色主题' : '切换深色主题'} title={isDark ? '浅色主题' : '深色主题'}>
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <button className="icon-button menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? '关闭菜单' : '打开菜单'}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
