import { useState } from 'react'
import { ChevronLeft, ChevronRight, Fan, Lightbulb, AudioLines, Thermometer } from 'lucide-react'
import { useHA } from '../../hooks/useHA'
import { ROOMS } from '../../layout'
import { RoomDetail } from '../RoomDetail'
import { RoomArt } from './RoomArt'
import { Tile, Pill } from './shared'
import { cn } from '../../lib/utils'

const FEATURED = Object.entries(ROOMS).filter(([, r]) => ['first_floor', 'second_floor'].includes(r.floor) && r.entities.lights)
const VARIANTS = { kitchen: 'kitchen', office: 'desk', master_bedroom: 'bed', akshit_bedroom: 'bed', ami_bedroom: 'bed', guest_bedroom: 'bed' }
const STORE = 'home_featured_room'

export function HeroRoom() {
  const { states, callService } = useHA()
  const [index, setIndex] = useState(() => Math.max(0, FEATURED.findIndex(([id]) => id === localStorage.getItem(STORE))))
  const [detail, setDetail] = useState(false)
  const [roomId, room] = FEATURED[index]
  const { lights = [], switches = [], fan, temperature, occupancy, media, scenes = [] } = room.entities

  const power = [...lights, ...switches].filter((id) => states[id] && states[id].state !== 'unavailable')
  const lit = power.some((id) => states[id].state === 'on')
  const fanOn = states[fan]?.state === 'on'
  const temp = parseFloat(states[temperature]?.state)
  const deviceCount = [...lights, ...switches, fan, media, temperature, occupancy, ...scenes].filter((id) => id && states[id]).length

  const step = (d) => {
    const next = (index + d + FEATURED.length) % FEATURED.length
    setIndex(next)
    localStorage.setItem(STORE, FEATURED[next][0])
  }
  const set = (ids, on) => callService('homeassistant', on ? 'turn_on' : 'turn_off', { entity_id: ids })
    .catch((e) => console.error('power change failed', e))

  const chip = 'rounded-full bg-white/[0.08] px-4 py-2 text-sm font-medium flex items-center gap-1.5'

  return (
    <Tile className="min-h-[440px] flex flex-col justify-between md:col-span-2 xl:row-span-2">
      <RoomArt variant={VARIANTS[roomId]} lit={lit} />
      <div className="relative flex flex-wrap items-start justify-between gap-3 p-6">
        <div>
          <div className="flex items-center gap-1">
            <button onClick={() => step(-1)} aria-label="Previous room" className="-ml-2 p-1 text-muted-foreground hover:text-foreground"><ChevronLeft size={20} /></button>
            <h2 className="text-2xl font-bold tracking-tight">{room.label}</h2>
            <button onClick={() => step(1)} aria-label="Next room" className="p-1 text-muted-foreground hover:text-foreground"><ChevronRight size={20} /></button>
          </div>
          <p className="text-sm text-muted-foreground">{deviceCount} devices</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {Number.isFinite(temp) && <span className={chip}><Thermometer size={15} />{Math.round(temp)}°</span>}
          {states[occupancy] && <span className={cn(chip, states[occupancy].state === 'on' && 'text-emerald-400')}>{states[occupancy].state === 'on' ? 'Occupied' : 'Vacant'}</span>}
        </div>
      </div>
      <div className="relative flex flex-wrap items-center gap-2 p-5">
        <Pill on={lit} disabled={!power.length} onClick={() => set(power, !lit)}><Lightbulb size={17} />{lit ? 'Lights on' : 'Lights off'}</Pill>
        {states[fan] && <Pill on={fanOn} onClick={() => set([fan], !fanOn)}><Fan size={17} />{fanOn ? 'Fan on' : 'Fan off'}</Pill>}
        {states[media] && <Pill onClick={() => setDetail(true)}><AudioLines size={17} />{states[media].state.replace(/^\w/, (c) => c.toUpperCase())}</Pill>}
        <button onClick={() => setDetail(true)} className="ml-auto flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">More <ChevronRight size={16} /></button>
      </div>
      {detail && <RoomDetail roomId={roomId} onClose={() => setDetail(false)} />}
    </Tile>
  )
}
