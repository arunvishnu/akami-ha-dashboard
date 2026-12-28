// Flat illustrations for the featured room. The lamp glows when the room is lit.
const LEAVES = [[0, -96, -8], [-30, -74, -48], [30, -70, 44], [-22, -44, -70], [24, -38, 66], [-4, -60, 8]]

function Plant({ x }) {
  return (
    <g transform={`translate(${x} 430)`}>
      {LEAVES.map(([dx, dy, r]) => (
        <ellipse key={`${dx}${dy}`} cx={dx} cy={dy} rx="13" ry="30" fill="#3f6b45" transform={`rotate(${r} ${dx} ${dy})`} />
      ))}
      <path d="M-24 -14h48l-7 54h-34z" fill="#26262a" />
    </g>
  )
}

const SCENES = {
  sofa: (
    <g>
      <rect x="175" y="300" width="360" height="92" rx="18" fill="#b9b7b3" />
      <rect x="160" y="368" width="390" height="62" rx="20" fill="#cfccc7" />
      <rect x="160" y="338" width="44" height="92" rx="16" fill="#c4c1bc" />
      <rect x="506" y="338" width="44" height="92" rx="16" fill="#c4c1bc" />
      <rect x="220" y="312" width="76" height="66" rx="14" fill="#e6e3de" transform="rotate(-9 258 345)" />
      <rect x="425" y="312" width="76" height="66" rx="14" fill="#d98a4c" transform="rotate(9 463 345)" />
      <path d="M190 430l-8 34M520 430l8 34" stroke="#8a5a36" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="360" cy="432" rx="100" ry="15" fill="#b9895c" />
      <path d="M300 440l-18 50M420 440l18 50M360 446v48" stroke="#9a6a42" strokeWidth="8" strokeLinecap="round" />
      <rect x="338" y="404" width="24" height="24" rx="5" fill="#f2eee6" />
    </g>
  ),
  bed: (
    <g>
      <rect x="160" y="260" width="30" height="190" rx="10" fill="#6e4a2e" />
      <rect x="180" y="370" width="390" height="70" rx="14" fill="#e8e3da" />
      <rect x="300" y="362" width="275" height="66" rx="14" fill="#5d6f8c" />
      <rect x="196" y="338" width="88" height="40" rx="16" fill="#fbf9f5" />
      <rect x="180" y="432" width="390" height="18" rx="6" fill="#8a5a36" />
      <path d="M196 450v28M555 450v28" stroke="#6e4a2e" strokeWidth="10" strokeLinecap="round" />
      <rect x="592" y="405" width="62" height="60" rx="8" fill="#7a5234" />
    </g>
  ),
  kitchen: (
    <g>
      <rect x="170" y="190" width="170" height="90" rx="8" fill="#d9d5ce" />
      <rect x="430" y="190" width="120" height="90" rx="8" fill="#d9d5ce" />
      <rect x="160" y="350" width="400" height="16" rx="5" fill="#e9e5de" />
      <rect x="170" y="366" width="380" height="110" rx="8" fill="#4f6158" />
      <path d="M297 366v110M424 366v110" stroke="#3b4a43" strokeWidth="4" />
      <path d="M368 120v100" stroke="#111" strokeWidth="4" />
      <path d="M344 244q24-52 48 0z" fill="#c9ad74" />
      <rect x="200" y="322" width="34" height="28" rx="6" fill="#c56a43" />
    </g>
  ),
  desk: (
    <g>
      <rect x="180" y="362" width="360" height="18" rx="6" fill="#9a6a42" />
      <path d="M200 380v98M520 380v98" stroke="#6e4a2e" strokeWidth="14" strokeLinecap="round" />
      <rect x="292" y="250" width="160" height="94" rx="8" fill="#111216" stroke="#4a4d55" strokeWidth="5" />
      <rect x="364" y="344" width="16" height="18" fill="#4a4d55" />
      <rect x="452" y="344" width="30" height="18" rx="4" fill="#e6e3de" />
      <rect x="214" y="318" width="56" height="112" rx="20" fill="#3d4c66" />
      <path d="M242 430v45M218 478h50" stroke="#2b2d33" strokeWidth="9" strokeLinecap="round" />
    </g>
  ),
}

export function RoomArt({ variant = 'sofa', lit }) {
  return (
    <svg viewBox="0 0 700 520" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="room-glow"><stop offset="0" stopColor="#ffb454" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb454" stopOpacity="0" /></radialGradient>
        <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2b2e" /><stop offset="1" stopColor="#3a3a3c" /></linearGradient>
      </defs>
      <rect width="700" height="520" fill="url(#room-wall)" />
      <rect y="440" width="700" height="80" fill="#242427" />
      {lit && <ellipse cx="165" cy="270" rx="230" ry="200" fill="url(#room-glow)" />}
      <path d="M80 478V205l62-42" fill="none" stroke="#0d0d0f" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="80" cy="480" rx="30" ry="6" fill="#0d0d0f" />
      <path d="M128 148l46 8 10 48-60-30z" fill="#141416" />
      <ellipse cx="153" cy="190" rx="31" ry="10" transform="rotate(27 153 190)" fill={lit ? '#fff1cf' : '#55534f'} />
      {SCENES[variant]}
      <Plant x={634} />
      {!lit && <rect width="700" height="520" fill="#000" opacity="0.28" />}
    </svg>
  )
}
