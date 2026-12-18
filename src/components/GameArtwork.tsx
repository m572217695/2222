import type { CSSProperties } from 'react';
import type { CoverAccent, CoverArtKind } from '@/data/games';

interface GameArtworkProps {
  art: CoverArtKind;
  accent: CoverAccent;
}

const accents: Record<CoverAccent, string> = {
  lime: '#c7f464', yellow: '#ffc93c', coral: '#ff7657',
  sky: '#7dd8e8', violet: '#b9a1f2', pink: '#ff9eb5',
};

export default function GameArtwork({ art, accent }: GameArtworkProps) {
  const style = { '--art-accent': accents[accent] } as CSSProperties;
  return (
    <svg className={`game-art game-art--${art}`} style={style} viewBox="0 0 480 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="480" height="300" className="art-background" />
      {art === 'orbit' && (
        <g>
          <g fill="#fff8e8"><rect x="52" y="48" width="5" height="5" /><rect x="393" y="62" width="4" height="4" /><rect x="96" y="244" width="4" height="4" /><rect x="362" y="230" width="6" height="6" /></g>
          <circle cx="246" cy="147" r="64" fill="var(--art-accent)" stroke="#fff8e8" strokeWidth="3" />
          <path d="M202 119c28 8 58 7 87-3M194 157c34 12 72 12 106-1M213 190c22 4 44 3 65-3" fill="none" stroke="#17151d" strokeWidth="5" />
          <ellipse cx="246" cy="147" rx="151" ry="62" fill="none" stroke="#fff8e8" strokeWidth="3" transform="rotate(-18 246 147)" />
          <ellipse cx="246" cy="147" rx="172" ry="83" fill="none" stroke="var(--art-accent)" strokeWidth="2" strokeDasharray="7 9" transform="rotate(23 246 147)" />
          <circle cx="112" cy="188" r="15" fill="#ff7657" stroke="#fff8e8" strokeWidth="3" />
          <path d="M361 88l24 9-19 18-4-12-12-5z" fill="#fff8e8" stroke="#17151d" strokeWidth="3" />
          <text x="24" y="28" className="art-text" fill="#fff8e8">ORBITAL POST / 01</text>
          <text x="359" y="278" className="art-text" fill="var(--art-accent)">DEMO</text>
        </g>
      )}
      {art === 'maze' && (
        <g fill="none" stroke="#17151d" strokeWidth="9" strokeLinecap="square">
          <path d="M55 50h355v202H55zM55 102h75V50m52 0v104h104V50m52 0v52h72M55 154h77v98m50-148v96h-52m156-96v148m52-100v100M130 202h104v50m52-98h124" />
          <path d="M37 34h18M46 25v18M417 260h18M426 251v18" strokeWidth="4" />
          <circle cx="157" cy="178" r="13" fill="var(--art-accent)" strokeWidth="4" />
          <path d="M347 119l15 15 28-34" stroke="var(--art-accent)" strokeWidth="7" />
          <text x="60" y="282" className="art-text" fill="#17151d" stroke="none">FIND YOUR OWN WAY</text>
        </g>
      )}
      {art === 'moon' && (
        <g>
          <path d="M298 39c-65 9-85 100-26 137 25 16 58 12 77-5-70 7-93-85-51-132z" fill="#fff8e8" stroke="#17151d" strokeWidth="4" />
          <g fill="#17151d"><rect x="60" y="52" width="5" height="5" /><rect x="409" y="80" width="5" height="5" /><rect x="90" y="151" width="4" height="4" /></g>
          <path d="M0 243c104-37 203-32 287 5 66 29 131 26 193 4v48H0z" fill="#17151d" />
          <g transform="translate(83 128)" stroke="#17151d" strokeWidth="4">
            <path d="M0 36h134l-15-30H15z" fill="var(--art-accent)" /><path d="M14 36h106v103H14z" fill="#fff8e8" />
            <path d="M32 72h70v67H32z" fill="#7dd8e8" /><path d="M42 6v30m30-30v30m30-30v30" />
            <circle cx="111" cy="57" r="5" fill="#ff7657" stroke="none" />
          </g>
          <text x="26" y="31" className="art-text" fill="#17151d">OPEN ALL NIGHT</text>
        </g>
      )}
      {art === 'gravity' && (
        <g>
          <path d="M240 0v64M96 0v105M384 0v125" stroke="#17151d" strokeWidth="3" strokeDasharray="6 6" />
          <path d="M38 244c105-112 274 40 405-87" fill="none" stroke="#17151d" strokeWidth="4" strokeDasharray="9 10" />
          <circle cx="240" cy="105" r="43" fill="var(--art-accent)" stroke="#17151d" strokeWidth="4" />
          <circle cx="96" cy="151" r="29" fill="#fff8e8" stroke="#17151d" strokeWidth="4" />
          <circle cx="384" cy="169" r="36" fill="#ff7657" stroke="#17151d" strokeWidth="4" />
          <path d="M223 105h34M240 88v34" stroke="#17151d" strokeWidth="4" />
          <path d="M177 249h126l-18 24H195z" fill="#17151d" />
          <text x="24" y="31" className="art-text" fill="#17151d">RULES ARE YOUR BRUSH</text>
          <text x="355" y="282" className="art-text" fill="#17151d">PLAY / 04</text>
        </g>
      )}
      {art === 'deep' && (
        <g fill="none">
          <circle cx="241" cy="150" r="102" stroke="var(--art-accent)" strokeWidth="3" /><circle cx="241" cy="150" r="73" stroke="var(--art-accent)" strokeWidth="3" opacity=".65" /><circle cx="241" cy="150" r="43" stroke="#fff8e8" strokeWidth="3" />
          <path d="M0 151h45l17-41 23 83 25-113 25 139 24-68h34m144 0h33l18-52 23 105 25-79 19 26h45" stroke="#fff8e8" strokeWidth="4" />
          <path d="M0 239c68-36 109 31 175 0s112 30 176 0 87 9 129-2" stroke="var(--art-accent)" strokeWidth="4" />
          <circle cx="241" cy="150" r="10" fill="var(--art-accent)" stroke="none" />
          <text x="23" y="30" className="art-text" fill="#fff8e8">TUNE INTO THE DEEP</text>
          <text x="357" y="280" className="art-text" fill="var(--art-accent)">132 BPM</text>
        </g>
      )}
      {art === 'racing' && (
        <g>
          <path d="M157 300l46-300h98l80 300z" fill="#fff8e8" stroke="#17151d" strokeWidth="4" />
          <path d="M250 0h25l-4 52h-28zM238 83h32l-5 66h-37zM220 190h47l-8 110h-62z" fill="#17151d" />
          <path d="M0 47h118M352 47h128M0 238h105M391 238h89" stroke="#17151d" strokeWidth="3" strokeDasharray="12 10" />
          <g transform="translate(304 62) rotate(17)" fill="var(--art-accent)" stroke="#17151d" strokeWidth="4"><path d="M0 24L70 0 52 72 33 45z" /><path d="M33 45L12 66" fill="none" /></g>
          <path d="M43 91l15 15 29-35" fill="none" stroke="#17151d" strokeWidth="6" />
          <text x="22" y="29" className="art-text" fill="#17151d">FLIGHT LOG / 06</text>
          <text x="28" y="280" className="art-text" fill="#17151d">GO YOUR OWN WAY</text>
        </g>
      )}
    </svg>
  );
}
