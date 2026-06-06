import '../styles/animations.css';

const DancingCat = ({ isPlaying, speed }) => {
  const playState = isPlaying ? 'running' : 'paused';

  const baseStyle = (duration, delay = '0s', direction = 'normal') => ({
    animationPlayState: playState,
    animationDuration: duration,
    animationDelay: delay,
    animationDirection: direction,
  });

  return (
    <div className={`dancing-cat-wrapper speed-${speed}`} style={{ '--play-state': playState }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 220 320"
        className="dancing-cat-svg"
        aria-label="춤추는 고양이"
      >
        {/* Whole body bounce */}
        <g className="cat-body-group" style={baseStyle('0.55s')}>

          {/* Tail — behind body, rotates from base */}
          <g className="cat-tail" style={baseStyle('0.45s', '0s', 'alternate')}>
            <path
              d="M 155 248 Q 200 225 195 270 Q 190 308 162 295"
              stroke="#FF8C42" strokeWidth="18" fill="none" strokeLinecap="round"
            />
            <path
              d="M 155 248 Q 200 225 195 270 Q 190 308 162 295"
              stroke="#FFD9A8" strokeWidth="8" fill="none" strokeLinecap="round"
            />
          </g>

          {/* Body */}
          <ellipse cx="110" cy="222" rx="60" ry="70" fill="#FF8C42" />
          {/* Belly */}
          <ellipse cx="110" cy="220" rx="32" ry="48" fill="#FFE4C4" />

          {/* Left arm */}
          <g className="cat-left-arm" style={baseStyle('0.5s', '0s', 'alternate')}>
            <ellipse cx="55" cy="195" rx="18" ry="30" fill="#FF8C42" transform="rotate(-20 55 195)" />
            <ellipse cx="44" cy="218" rx="15" ry="10" fill="#FF8C42" />
            <ellipse cx="44" cy="218" rx="9" ry="6" fill="#FFD9A8" />
          </g>

          {/* Right arm */}
          <g className="cat-right-arm" style={baseStyle('0.5s', '0s', 'alternate')}>
            <ellipse cx="165" cy="195" rx="18" ry="30" fill="#FF8C42" transform="rotate(20 165 195)" />
            <ellipse cx="176" cy="218" rx="15" ry="10" fill="#FF8C42" />
            <ellipse cx="176" cy="218" rx="9" ry="6" fill="#FFD9A8" />
          </g>

          {/* Paws */}
          <ellipse cx="82" cy="288" rx="23" ry="13" fill="#FF8C42" />
          <ellipse cx="82" cy="288" rx="14" ry="8" fill="#FFD9A8" />
          <ellipse cx="138" cy="288" rx="23" ry="13" fill="#FF8C42" />
          <ellipse cx="138" cy="288" rx="14" ry="8" fill="#FFD9A8" />

          {/* Head group */}
          <g className="cat-head-group" style={baseStyle('0.3s', '0s', 'alternate')}>
            {/* Ears */}
            <polygon points="62,82 50,42 86,72" fill="#FF8C42" />
            <polygon points="64,78 57,55 82,70" fill="#FFADB5" />
            <polygon points="158,82 170,42 134,72" fill="#FF8C42" />
            <polygon points="156,78 163,55 138,70" fill="#FFADB5" />

            {/* Head */}
            <circle cx="110" cy="110" r="58" fill="#FF8C42" />

            {/* Eyes */}
            <ellipse cx="88" cy="105" rx="12" ry="14" fill="#2C1810" />
            <ellipse cx="132" cy="105" rx="12" ry="14" fill="#2C1810" />
            <circle cx="92" cy="100" r="4.5" fill="white" />
            <circle cx="136" cy="100" r="4.5" fill="white" />
            <circle cx="86" cy="108" r="2" fill="white" opacity="0.6" />
            <circle cx="130" cy="108" r="2" fill="white" opacity="0.6" />

            {/* Nose */}
            <path d="M 105 125 L 110 120 L 115 125 Z" fill="#E8827D" />
            {/* Mouth */}
            <path d="M 102 130 Q 110 138 118 130" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />

            {/* Cheek blush */}
            <ellipse cx="76" cy="119" rx="13" ry="7" fill="#FFB6C1" opacity="0.45" />
            <ellipse cx="144" cy="119" rx="13" ry="7" fill="#FFB6C1" opacity="0.45" />

            {/* Whiskers */}
            <line x1="18" y1="117" x2="93" y2="124" stroke="#9B9B9B" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="128" x2="93" y2="129" stroke="#9B9B9B" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="127" y1="124" x2="202" y2="117" stroke="#9B9B9B" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="127" y1="129" x2="204" y2="128" stroke="#9B9B9B" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </g>
      </svg>

      {/* Floating musical notes */}
      {isPlaying && (
        <div className="music-notes" aria-hidden="true">
          <span className="note note-1">♪</span>
          <span className="note note-2">♫</span>
          <span className="note note-3">♩</span>
          <span className="note note-4">♬</span>
        </div>
      )}
    </div>
  );
};

export default DancingCat;
