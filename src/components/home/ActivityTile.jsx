import { useMemo } from 'react'
import { useHA } from '../../hooks/useHA'
import { ROOMS } from '../../layout'
import { Tile } from './shared'
import { cn } from '../../lib/utils'

const WATCHED = Object.values(ROOMS).flatMap(({ label, entities }) => {
  const e = entities
  return [
    ...(e.lights || []).map((id) => [id, label, 'Light']),
    ...(e.switches || []).map((id) => [id, label, 'Switch']),
    ...(e.fan ? [[e.fan, label, 'Fan']] : []),
    ...(e.occupancy ? [[e.occupancy, label, 'Presence']] : []),
    ...(e.media ? [[e.media, label, 'Media']] : []),
  ]
})

export function ActivityTile() {
  const { states } = useHA()
  // most recent state changes; HA resets these times when it restarts
  const items = useMemo(() => WATCHED
    .filter(([id]) => states[id] && states[id].state !== 'unavailable')
    .map(([id, room, kind]) => ({ id, room, kind, state: states[id].state, at: new Date(states[id].last_changed) }))
    .sort((a, b) => b.at - a.at)
    .slice(0, 20), [states])

  return (
    <Tile className="flex flex-col p-5 h-[340px]">
      <h2 className="text-lg font-bold mb-3">Activity</h2>
      <ul className="flex-1 overflow-y-auto pr-1">
        {items.map((i) => (
          <li key={i.id} className="relative flex gap-3 pb-4">
            <span className="absolute left-[3px] top-4 bottom-0 w-px bg-white/10" />
            <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', ['on', 'playing'].includes(i.state) ? 'bg-amber-400' : 'bg-zinc-500')} />
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-2 text-sm font-semibold">
                <span className="truncate">{states[i.id].attributes?.friendly_name || i.room}</span>
                <span className="font-normal text-muted-foreground">{i.state}</span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{i.kind} · {i.room}</span>
                <span className="tabular-nums">{i.at.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Tile>
  )
}
