import { Search, X } from 'lucide-react';
import { categories, filterGames, games } from '@/data/games';
import { useGameStore } from '@/store/useGameStore';
import Empty from './Empty';
import GameCard from './GameCard';

export default function Arcade() {
  const query = useGameStore((state) => state.query);
  const category = useGameStore((state) => state.category);
  const setQuery = useGameStore((state) => state.setQuery);
  const setCategory = useGameStore((state) => state.setCategory);
  const resetFilters = useGameStore((state) => state.resetFilters);
  const filteredGames = filterGames(games, category, query);

  return (
    <section className="arcade section-shell" id="arcade" aria-labelledby="arcade-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker"><span>STAGE 01</span> / GAME LIBRARY</p>
          <h2 id="arcade-title">选一款，<em>去逛逛。</em></h2>
        </div>
        <p className="result-count" role="status"><strong>{String(filteredGames.length).padStart(2, '0')}</strong><span>/ {String(games.length).padStart(2, '0')}<br />当前展示</span></p>
      </div>
      <div className="arcade-toolbar">
        <label className="search-box">
          <Search size={20} />
          <span className="sr-only">搜索游戏</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索名称、介绍或标签…" type="search" />
          {query && <button onClick={() => setQuery('')} aria-label="清空搜索"><X size={17} /></button>}
        </label>
        <div className="category-list" role="group" aria-label="按分类筛选">
          {categories.map((item) => (
            <button key={item} className={category === item ? 'category-pill category-pill--active' : 'category-pill'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>
          ))}
        </div>
      </div>
      {filteredGames.length > 0 ? (
        <div className="game-grid">
          {filteredGames.map((game, index) => <GameCard key={game.id} game={game} index={index} />)}
        </div>
      ) : <Empty onReset={resetFilters} />}
    </section>
  );
}
