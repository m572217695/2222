import { useEffect, useState } from 'react';
import { ArrowDown, Dices, MousePointer2 } from 'lucide-react';
import ArcadeVisual from './ArcadeVisual';

interface HeroProps {
  gameCount: number;
  categoryCount: number;
  linkedCount: number;
  onRandom: () => void;
}

const phrases = ['把喜欢的游戏，收进同一份目录。', '一张封面，一个链接，一次新冒险。', '不必下载，下一站直达快乐。'];
const count = (value: number) => String(value).padStart(2, '0');

export default function Hero({ gameCount, categoryCount, linkedCount, onRandom }: HeroProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setPhraseIndex((index) => (index + 1) % phrases.length), 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow hero-enter"><span className="status-dot" />YOUR GAMES · YOUR LINKS</div>
        <h1 className="hero-enter hero-enter--2">下一站，<br /><span>快乐开局。</span></h1>
        <p className="hero-phrase hero-enter hero-enter--3" key={phraseIndex}>{phrases[phraseIndex]}</p>
        <p className="hero-description hero-enter hero-enter--3">这里不存放游戏文件，只陈列你提供的链接、封面与故事。像翻一本街机目录，找到喜欢的就出发。</p>
        <div className="hero-actions hero-enter hero-enter--4">
          <a className="button button--primary" href="#arcade"><ArrowDown size={19} />进入游戏厅</a>
          <button className="button button--paper" onClick={onRandom}><Dices size={19} />随机选一款</button>
        </div>
        <div className="hero-note hero-enter hero-enter--4"><MousePointer2 size={15} />NO ARCHIVE · NO ACCOUNT · JUST LINKS</div>
        <dl className="hero-stats hero-enter hero-enter--4">
          <div><dt>游戏条目</dt><dd>{count(gameCount)}</dd></div>
          <div><dt>游戏分类</dt><dd>{count(categoryCount)}</dd></div>
          <div><dt>有效链接</dt><dd>{count(linkedCount)}</dd></div>
        </dl>
      </div>
      <ArcadeVisual />
    </section>
  );
}
