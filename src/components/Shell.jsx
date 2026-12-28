import { useEffect, useState } from 'react'
import { House, Sofa, Box, Zap, Ellipsis, Lightbulb, CloudRain, Cloud, Sun, Moon, Snowflake, CloudSun } from 'lucide-react'
import { useHA } from '../hooks/useHA'
import { FLOORS, HOME_ENTITIES } from '../layout'
import { cn } from '../lib/utils'

const WEATHER_ICONS = { rainy: CloudRain, pouring: CloudRain, cloudy: Cloud, sunny: Sun, 'clear-night': Moon, snowy: Snowflake, partlycloudy: CloudSun }
const DOCK = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'rooms', label: 'Rooms', Icon: Sofa },
  { id: 'first_floor', label: 'Floor plan', Icon: Box, also: ['second_floor'] },
  { id: 'active', label: 'Active', Icon: Zap },
]
const MORE = ['weather', 'climate', 'media', 'outdoor', 'basement']
const panel = 'border border-white/[0.06] bg-card'

export function useOnCount() {
  const { states } = useHA()
  return [...HOME_ENTITIES.allLights, ...HOME_ENTITIES.allSwitches].filter((id) => states[id]?.state === 'on').length
}

export function Header({ tab, status, onNavigate, onReset, built }) {
  const { states } = useHA()
  const count = useOnCount()
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(t)
  }, [])

  const hour = now.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : hour < 21 ? 'Good evening' : 'Good night'
  const weather = states[HOME_ENTITIES.weather]
  const WeatherIcon = WEATHER_ICONS[weather?.state] || CloudSun
  const title = FLOORS.find((f) => f.id === tab)?.label || 'Home'

  return (
    <header className={cn('mx-3 mt-3 flex shrink-0 items-center gap-3 rounded-[28px] px-4 sm:px-5 py-3', panel)}>
      <House className="hidden sm:block text-primary shrink-0" size={26} />
      <h1 className="text-xl font-bold tracking-tight whitespace-nowrap">{title}</h1>
      <span className={cn('h-2 w-2 rounded-full shrink-0', status)} />
      <div className="ml-auto text-right">
        <div className="hidden sm:block text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {greeting} · {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </div>
        <div className="flex items-center justify-end gap-2 text-sm font-semibold tabular-nums whitespace-nowrap">
          {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          {weather && (
            <button onClick={() => onNavigate('weather')} className="flex items-center gap-1">
              <WeatherIcon size={15} className="text-primary" />{Math.round(weather.attributes?.temperature)}°
            </button>
          )}
        </div>
      </div>
      <button onClick={() => onNavigate('active')} className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-4 py-2 text-sm font-bold text-amber-300 whitespace-nowrap">
        <Lightbulb size={15} />{count}<span className="font-normal opacity-70">on</span>
      </button>
      <button onClick={onReset} title="Click to reset credentials" className="hidden lg:block text-[11px] text-muted-foreground">Built {built}</button>
    </header>
  )
}

export function Dock({ tab, onNavigate }) {
  const [open, setOpen] = useState(false)
  const go = (id) => { setOpen(false); onNavigate(id) }
  const item = (active) => cn(
    'h-12 w-14 flex items-center justify-center rounded-full transition',
    active ? 'bg-primary/20 text-primary shadow-[0_0_20px_rgba(255,122,26,0.3)]' : 'text-foreground/80 hover:bg-white/[0.07]',
  )

  return (
    <nav className="relative shrink-0 flex justify-center pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {open && (
        <div className={cn('absolute bottom-full z-40 mb-1 flex flex-col rounded-3xl p-2 shadow-2xl', panel)}>
          {FLOORS.filter((f) => MORE.includes(f.id)).map((f) => (
            <button key={f.id} onClick={() => go(f.id)} className={cn('rounded-2xl px-6 py-3 text-left text-sm font-medium', tab === f.id ? 'bg-primary/20 text-primary' : 'hover:bg-white/[0.07]')}>{f.label}</button>
          ))}
        </div>
      )}
      <div className={cn('flex gap-1 rounded-[32px] p-2', panel)}>
        {DOCK.map(({ id, label, Icon, also = [] }) => (
          <button key={id} aria-label={label} title={label} onClick={() => go(id)} className={item(!open && (tab === id || also.includes(tab)))}><Icon size={22} /></button>
        ))}
        <button aria-label="More" title="More" onClick={() => setOpen(!open)} className={item(open || MORE.includes(tab))}><Ellipsis size={22} /></button>
      </div>
    </nav>
  )
}
