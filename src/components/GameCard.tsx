import { ArrowUpRight } from 'lucide-react';
import { isValidGameUrl, type GameDefinition } from '@/data/games';
import GameCover from './GameCover';

interface GameCardProps {
  game: GameDefinition;
  index: number;
}

export default function GameCard({ game, index }: GameCardProps) {
  const hasLink = isValidGameUrl(game.url);
  const detailUrl = `/?game=${encodeURIComponent(game.id)}`;

  return (
    <article className={`game-card ${game.featured ? 'game-card--featured' : ''}`}>
      <a className="game-card__main" href={detailUrl} aria-label={`查看${game.title}详细介绍`}>
        <GameCover game={game} />
        <div className="game-card__body">
          <div className="game-card__meta">
            <span>{String(index + 1).padStart(2, '0')} / {game.category}</span>
            {game.featured && <span className="featured-label">编辑推荐</span>}
          </div>
          <h3>{game.title}</h3>
          <p className="game-card__english">{game.englishTitle}</p>
          <p className="game-card__description">{game.description}</p>
          <ul className="game-tags" aria-label="游戏标签">
            {game.tags.map((tag) => <li key={tag}>#{tag}</li>)}
          </ul>
        </div>
      </a>
      <div className="game-card__footer">
        <span className={`link-status ${hasLink ? 'link-status--ready' : ''}`}><i />{hasLink ? '游戏链接已就绪' : '游戏链接待配置'}</span>
        <a className="game-link" href={detailUrl} aria-label={`进入${game.title}介绍页`}>
          查看介绍<ArrowUpRight size={18} />
        </a>
      </div>
    </article>
  );
}
