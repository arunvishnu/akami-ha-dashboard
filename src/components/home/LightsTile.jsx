import { Power } from 'lucide-react'
import { useHA } from '../../hooks/useHA'
import { HOME_ENTITIES } from '../../layout'
import { Tile, RoundButton } from './shared'

export function LightsTile({ count }) {
  const { callService } = useHA()
  const allOff = () => {
    callService('light', 'turn_off', { entity_id: HOME_ENTITIES.allLights }).catch((e) => console.error(e))
    callService('switch', 'turn_off', { entity_id: HOME_ENTITIES.allSwitches }).catch((e) => console.error(e))
  }
  const lit = count > 0

  return (
    <Tile className="h-[340px] bg-gradient-to-br from-[#2a333d] to-[#14181d]">
      <svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M100 0v36" stroke={lit ? '#ff7a1a' : '#555'} strokeWidth="6" />
        <rect x="70" y="34" width="60" height="70" rx="8" fill="#14161a" />
        <path
          d="M82 108h36c-4 38 34 62 34 100a52 46 0 01-104 0c0-38 38-62 34-100z"
          fill="none" strokeWidth="6" strokeLinejoin="round"
          stroke={lit ? '#ffb13b' : '#5b6068'}
          style={lit ? { filter: 'drop-shadow(0 0 6px #ff6a00) drop-shadow(0 0 18px #ff3d00)' } : undefined}
        />
      </svg>
      <div className="relative flex items-start justify-between p-5">
        <div>
          <div className="text-xs text-muted-foreground">{lit ? `${count} on` : 'All off'}</div>
          <h2 className="text-lg font-bold">All Lights</h2>
        </div>
        <RoundButton aria-label="Turn all lights off" title="Turn all lights off" on={lit} disabled={!lit} onClick={allOff}><Power size={18} /></RoundButton>
      </div>
    </Tile>
  )
}
