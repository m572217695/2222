import { ArrowUpRight, BookOpen, ExternalLink, Images } from 'lucide-react';

const steps = [
  { number: '01', icon: Images, title: '看看封面', text: '先从一张封面和一句介绍，认识这款游戏。' },
  { number: '02', icon: BookOpen, title: '查看介绍', text: '点击卡片进入详情页，了解完整内容与玩法亮点。' },
  { number: '03', icon: ExternalLink, title: '前往开玩', text: '点击打开游戏，在新标签页前往站主提供的地址。' },
];

export default function Guide() {
  return (
    <section className="guide section-shell" id="guide" aria-labelledby="guide-title">
      <div className="guide-heading">
        <div>
          <p className="section-kicker"><span>STAGE 02</span> / HOW IT WORKS</p>
          <h2 id="guide-title">简单三步，<br /><em>找到新大陆。</em></h2>
        </div>
        <p>一个专注内容本身的游戏目录。<br />没有复杂流程，也不需要注册账号。</p>
      </div>
      <div className="guide-layout">
        <ol className="guide-steps">
          {steps.map(({ number, icon: Icon, title, text }) => (
            <li key={number}>
              <span className="guide-number">{number}</span>
              <span className="guide-step-icon"><Icon size={24} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <aside className="guide-ticket">
          <span className="ticket-label">BURGER GAMES · POLICY</span>
          <strong>LINK<br />ONLY.</strong>
          <p>你的游戏，你的链接。<br />这里只负责好好展示。</p>
          <div className="ticket-rule" />
          <small>不接收游戏压缩包<br />不上传游戏文件<br />当前演示卡片不含真实游戏</small>
          <a href="#arcade">返回游戏厅<ArrowUpRight size={18} /></a>
        </aside>
      </div>
    </section>
  );
}
