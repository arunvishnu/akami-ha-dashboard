import { SkipBack, SkipForward, Play, Pause, Volume2, VolumeX, Music } from 'lucide-react'
import { useHA } from '../../hooks/useHA'
import { MEDIA_PLAYERS } from '../../layout'
import { getHaUrl } from '../../config'
import { Tile } from './shared'

export function MediaTile({ onNavigate }) {
  const { states, callService } = useHA()
  const player = MEDIA_PLAYERS.find((p) => states[p.id]?.state === 'playing')
    || MEDIA_PLAYERS.find((p) => states[p.id]?.state === 'paused')
    || MEDIA_PLAYERS[0]
  const e = states[player.id]
  const a = e?.attributes || {}
  const art = a.entity_picture && (a.entity_picture.startsWith('http') ? a.entity_picture : `${getHaUrl()}${a.entity_picture}`)
  const call = (service, data) => callService('media_player', service, { entity_id: player.id, ...data })
    .catch((err) => console.error(`${service} failed`, err))
  const control = 'p-3 text-muted-foreground hover:text-foreground transition'

  return (
    <Tile className="flex flex-col min-h-[300px]">
      <button onClick={() => onNavigate('media')} className="relative flex-1 m-2 rounded-[22px] overflow-hidden bg-[#0b0d1f] text-left">
        {art
          ? <img src={art} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          : <Music size={56} className="absolute inset-0 m-auto text-white/15" />}
        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent p-4">
          <div className="text-sm text-white/70 truncate">{a.media_artist || a.app_name || player.label}</div>
          <div className="text-lg font-bold truncate">{a.media_title || (e?.state ? e.state.replace(/^\w/, (c) => c.toUpperCase()) : 'Unavailable')}</div>
        </div>
      </button>
      <div className="flex items-center justify-center gap-6 pb-3">
        <button aria-label="Previous" className={control} onClick={() => call('media_previous_track')}><SkipBack fill="currentColor" /></button>
        <button aria-label="Play or pause" className={control} onClick={() => call('media_play_pause')}>
          {e?.state === 'playing' ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
        </button>
        <button aria-label="Next" className={control} onClick={() => call('media_next_track')}><SkipForward fill="currentColor" /></button>
        <button aria-label="Mute" className={control} onClick={() => call('volume_mute', { is_volume_muted: !a.is_volume_muted })}>
          {a.is_volume_muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </Tile>
  )
}
