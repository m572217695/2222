import { useEffect } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, ExternalLink, Gamepad2, Link2, Moon, Sun } from 'lucide-react';
import { isValidGameUrl, type GameDefinition } from '@/data/games';
import { useGameStore } from '@/store/useGameStore';
import { playSound } from '@/utils/sound';
import Footer from './Footer';
import GameCover from './GameCover';

interface GameDetailProps {
  game?: GameDefinition;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function GameDetail({ game, isDark, onToggleTheme }: GameDetailProps) {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const hasLink = isValidGameUrl(game?.url);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = game ? `${game.title} · 汉堡游戏` : '游戏未找到 · 汉堡游戏';
    return () => { document.title = previousTitle; };
  }, [game]);

  return (
    <div className="app-shell detail-page" id="top">
      <header className="site-header detail-header">
        <a className="brand" href="/" aria-label="返回汉堡游戏首页">
          <span className="brand-mark"><Gamepad2 size={25} /></span>
          <span className="brand-copy"><strong>汉堡游戏</strong><small>BURGER GAMES</small></span>
        </a>
        <div className="detail-actions-nav">
          <a className="detail-back" href="/"><ArrowLeft size={18} /><span>返回游戏厅</span></a>
          <button className="icon-button" onClick={onToggleTheme} aria-label={isDark ? '切换浅色主题' : '切换深色主题'}>
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </header>
      <main className="game-detail section-shell">
        {!game ? (
          <section className="detail-not-found">
            <p className="section-kicker">404 / GAME NOT FOUND</p>
            <h1>没有找到这款游戏</h1>
            <p>这条游戏档案可能已被移除，回游戏厅看看其他内容吧。</p>
            <a className="button button--primary" href="/"><ArrowLeft size={18} />返回游戏厅</a>
          </section>
        ) : (
          <>
            <p className="detail-breadcrumb"><a href="/">游戏厅</a><span>/</span>{game.category}<span>/</span>{game.title}</p>
            <section className="detail-hero" aria-labelledby="game-title">
              <div className="detail-cover"><GameCover game={game} /></div>
              <div className="detail-summary">
                <p className="section-kicker"><span>{game.category}</span> / GAME INTRODUCTION</p>
                <h1 id="game-title">{game.title}</h1>
                <p className="detail-english">{game.englishTitle}</p>
                <p className="detail-lead">{game.description}</p>
                <ul className="game-tags" aria-label="游戏标签">
                  {game.tags.map((tag) => <li key={tag}>#{tag}</li>)}
                </ul>
                <div className="detail-actions">
                  {hasLink ? (
                    <a className="button button--primary" href={game.url} target="_blank" rel="noopener noreferrer" onClick={() => playSound('open', soundEnabled)}>
                      打开游戏<ArrowUpRight size={19} />
                    </a>
                  ) : (
                    <span className="button button--disabled"><Link2 size={18} />等待游戏链接</span>
                  )}
                  <a className="button button--paper" href="#game-intro">阅读介绍<ArrowDown size={18} /></a>
                </div>
                <p className="detail-open-note"><ExternalLink size={14} />{hasLink ? '游戏将在新标签页打开' : '当前为版式演示，尚未配置游戏外链'}</p>
              </div>
            </section>
            <div className="detail-body">
              <article className="detail-story" id="game-intro">
                <p className="section-kicker"><span>01</span> / ABOUT THE GAME</p>
                <h2>关于这款游戏</h2>
                {game.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </article>
              <aside className="detail-sidebar">
                <section className="detail-highlights">
                  <p className="section-kicker">02 / HIGHLIGHTS</p>
                  <h2>玩法亮点</h2>
                  <ul>{game.highlights.map((item) => <li key={item}><Check size={18} />{item}</li>)}</ul>
                </section>
                <section className="detail-link-panel">
                  <Link2 size={22} />
                  <div><span>游戏入口</span>{hasLink ? <a href={game.url} target="_blank" rel="noopener noreferrer">{game.url}</a> : <p>链接尚未配置</p>}</div>
                </section>
              </aside>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
