import {
  Sofa, ChefHat, Layers, BedDouble, Sparkles, Lamp, Leaf, Sun,
} from 'lucide-react'
import { useHA } from '../../hooks/useHA'
import { HOME_ENTITIES } from '../../layout'
import { cn } from '../../lib/utils'
import { Tile, Pill } from '../home/shared'
import { HeroRoom } from '../home/HeroRoom'
import { MediaTile } from '../home/MediaTile'
import { ActivityTile } from '../home/ActivityTile'
import { ClimateTile } from '../home/ClimateTile'
import { LightsTile } from '../home/LightsTile'
import { useOnCount } from '../Shell'

const CONTROL_ICONS = { Sofa, ChefHat, Layers, BedDouble, Sparkles, Lamp, Leaf, Sun }

// ── People ─────────────────────────────────────────────────────────────

function People() {
  const { states } = useHA()
  return (
    <section>
      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Who's Home</h2>
      <div className="flex flex-col gap-2">
        {HOME_ENTITIES.people.map((id) => {
          const e      = states[id]
          const isHome = e?.state === 'home'
          const name   = e?.attributes?.friendly_name || id.replace('person.', '')
          return (
            <div key={id} className="flex items-center gap-3">
              <div className={cn(
                'h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0',
                isHome ? 'bg-on/20 text-on' : 'bg-secondary text-muted-foreground'
              )}>
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium">{name}</div>
                <div className={cn('text-xs', isHome ? 'text-on' : 'text-muted-foreground')}>
                  {isHome ? '● Home' : '○ Away'}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

// ── Occupancy ──────────────────────────────────────────────────────────

function Occupancy() {
  const { states } = useHA()
  return (
    <section>
      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Rooms</h2>
      <div className="flex flex-wrap gap-2">
        {HOME_ENTITIES.occupancy.map(({ roomId, label, entity }) => {
          const on = states[entity]?.state === 'on'
          return (
            <div
              key={roomId}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                on
                  ? 'bg-on/15 text-on'
                  : 'bg-secondary text-muted-foreground'
              )}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', on ? 'bg-on' : 'bg-muted-foreground')} />
              {label}
            </div>
          )
        })}
      </div>
    </section>
  )
}

// ── Quick controls ─────────────────────────────────────────────────────

function QuickControls() {
  const { states, callService } = useHA()

  return (
    <section>
      <h2 className="text-lg font-bold mb-3">Quick Controls</h2>
      <div className="flex flex-wrap gap-2">
        {HOME_ENTITIES.quickControls.map((control) => {
          const Icon = CONTROL_ICONS[control.icon]
          const isOn = control.entities.some(e => states[e.id]?.state === 'on')
          const toggle = () => {
            const action = isOn ? 'turn_off' : 'turn_on'
            control.entities.forEach(({ id, domain }) =>
              callService(domain, action, { entity_id: id })
            )
          }
          return (
            <Pill key={control.label} on={isOn} onClick={toggle}>
              {Icon && <Icon size={16} />}
              {control.label}
            </Pill>
          )
        })}
      </div>
    </section>
  )
}

// ── Scene strip ────────────────────────────────────────────────────────

function sceneLabel(id) {
  return id
    .replace('scene.family_room_', '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
}

function SceneStrip() {
  const { states, callService } = useHA()
  const scenes = HOME_ENTITIES.homeScenes.filter(s => states[s])
  if (scenes.length === 0) return null
  return (
    <section>
      <h2 className="text-lg font-bold mb-3">Family Room Scenes</h2>
      <div className="flex gap-2 flex-wrap">
        {scenes.map(s => (
          <Pill key={s} onClick={() => callService('scene', 'turn_on', { entity_id: s })}>
            {sceneLabel(s)}
          </Pill>
        ))}
      </div>
    </section>
  )
}

// ── Home tab ───────────────────────────────────────────────────────────

export function HomeTab({ onNavigate }) {
  const count = useOnCount()
  return (
    <div className="grid gap-3 p-3 md:grid-cols-2 xl:grid-cols-4">
      <HeroRoom />
      <MediaTile onNavigate={onNavigate} />
      <ActivityTile />
      <ClimateTile onNavigate={onNavigate} />
      <LightsTile count={count} />
      <Tile className="p-5 md:col-span-2"><QuickControls /></Tile>
      <Tile className="p-5"><SceneStrip /></Tile>
      <Tile className="p-5 flex flex-col gap-4"><People /><Occupancy /></Tile>
    </div>
  )
}
