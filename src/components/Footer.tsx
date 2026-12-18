import { ArrowUp, Gamepad2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-main">
        <a className="brand brand--footer" href="/" aria-label="返回汉堡游戏首页">
          <span className="brand-mark"><Gamepad2 size={25} /></span>
          <span className="brand-copy"><strong>汉堡游戏</strong><small>BURGER GAMES</small></span>
        </a>
        <p>把喜欢的游戏放在这里，<br />把下一次冒险留给玩家。</p>
        <a className="back-top" href="#top">回到顶部<ArrowUp size={18} /></a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} BURGER GAMES</span>
        <span>STATIC GAME DIRECTORY · MADE FOR YOUR OWN GAMES</span>
        <span>NO FILES. JUST GOOD LINKS.</span>
      </div>
    </footer>
  );
}
