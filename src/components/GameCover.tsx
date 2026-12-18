import { useEffect, useState } from 'react';
import type { GameDefinition } from '@/data/games';
import GameArtwork from './GameArtwork';

interface GameCoverProps {
  game: GameDefinition;
}

export default function GameCover({ game }: GameCoverProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [game.cover]);

  return (
    <div className={`game-cover game-cover--${game.accent}`}>
      {game.cover && !failed ? (
        <img src={game.cover} alt={`${game.title}游戏封面`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <GameArtwork art={game.art} accent={game.accent} />
      )}
      <span className="cover-index">{game.englishTitle}</span>
      {game.id.startsWith('demo-') && <span className="demo-badge">版式演示</span>}
    </div>
  );
}
