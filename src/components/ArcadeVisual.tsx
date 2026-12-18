import { Link2, Sparkles } from 'lucide-react';
import GameArtwork from './GameArtwork';

export default function ArcadeVisual() {
  return (
    <div className="hero-visual hero-enter hero-enter--3" aria-label="原创像素街机装饰">
      <div className="visual-cross visual-cross--one">+</div>
      <div className="visual-cross visual-cross--two">+</div>
      <div className="cabinet-shadow" />
      <div className="arcade-cabinet">
        <div className="cabinet-top"><span>PS—01 / SELECT</span><span className="cabinet-lights"><i /><i /><i /></span></div>
        <div className="cabinet-screen">
          <GameArtwork art="orbit" accent="lime" />
          <span className="screen-scan" />
          <span className="screen-hint"><span />YOUR NEXT GAME</span>
          <span className="screen-demo">LAYOUT DEMO</span>
        </div>
        <div className="cabinet-controls">
          <div className="cabinet-stick"><span /><i /></div>
          <div className="cabinet-label"><strong>BURGER GAMES</strong><small>INSERT A GOOD LINK</small></div>
          <div className="cabinet-buttons"><i /><i /></div>
        </div>
        <div className="cabinet-base"><span>LINK DIRECTORY</span><Link2 size={16} /></div>
      </div>
      <div className="floating-sticker"><Sparkles size={19} /><span>PICK</span><strong>&amp; PLAY!</strong></div>
      <div className="visual-note"><span>06</span><p>EMPTY SLOTS<br />FULL OF IDEAS</p></div>
    </div>
  );
}
