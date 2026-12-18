import { SearchX } from 'lucide-react';

interface EmptyProps {
  onReset: () => void;
}

export default function Empty({ onReset }: EmptyProps) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-icon"><SearchX size={37} /></div>
      <p className="section-kicker">NO MATCH / TRY AGAIN</p>
      <h3>这一格还没有游戏</h3>
      <p>换个关键词或分类看看，也许下一款喜欢的就是它。</p>
      <button className="button button--primary" onClick={onReset}>清除筛选</button>
    </div>
  );
}
