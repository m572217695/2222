const items = ['冒险', '解谜', '模拟', '创意', '音乐', '休闲', '只放链接', '封面与介绍', '随时开局'];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item) => <span key={item}><i />{item}</span>)}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label="游戏分类与网站特色">
      <div className="marquee-track"><MarqueeGroup /><MarqueeGroup hidden /></div>
    </div>
  );
}
