import { useState } from 'react'
import { Flame, Snowflake, Power, Minus, Plus, Thermometer } from 'lucide-react'
import { useHA } from '../../hooks/useHA'
import { HOME_ENTITIES } from '../../layout'
import { Tile, RoundButton } from './shared'
import { cn } from '../../lib/utils'

const LABELS = { 'climate.first_floor': '1st Floor', 'climate.second_floor': '2nd Floor' }

export function ClimateTile({ onNavigate }) {
  const { states, callService } = useHA()
  const [id, setId] = useState(HOME_ENTITIES.climate[0])
  const e = states[id]
  const a = e?.attributes || {}
  const mode = e?.state
  const range = mode === 'heat_cool'

  const call = (service, data) => callService('climate', service, { entity_id: id, ...data })
    .catch((err) => console.error(`${service} failed`, err))
  const adjust = (key, delta) => {
    if (!range) return call('set_temperature', { temperature: a.temperature + delta })
    call('set_temperature', { target_temp_low: a.target_temp_low, target_temp_high: a.target_temp_high, [key]: a[key] + delta })
  }

  const setpoint = (key, value, Icon, color) => value != null && (
    <div className="flex items-center gap-2" key={key}>
      <Icon size={16} className={color} />
      <button aria-label="Lower" onClick={() => adjust(key, -1)} className="h-8 w-8 rounded-full bg-white/[0.07] flex items-center justify-center"><Minus size={14} /></button>
      <span className="w-9 text-center font-bold tabular-nums">{value}°</span>
      <button aria-label="Raise" onClick={() => adjust(key, 1)} className="h-8 w-8 rounded-full bg-white/[0.07] flex items-center justify-center"><Plus size={14} /></button>
    </div>
  )

  return (
    <Tile className="flex flex-col p-5 h-[340px]">
      <div className="flex items-start justify-between">
        <button onClick={() => onNavigate('climate')} className="text-left">
          <div className="text-xs text-muted-foreground">Climate</div>
          <h2 className="text-lg font-bold">{LABELS[id]}</h2>
        </button>
        <RoundButton aria-label="Turn climate on or off" on={mode && mode !== 'off'} disabled={!e} onClick={() => call('set_hvac_mode', { hvac_mode: mode === 'off' ? 'heat_cool' : 'off' })}>
          <Power size={18} />
        </RoundButton>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="text-6xl font-bold tracking-tighter tabular-nums">{a.current_temperature ?? '–'}<span className="text-2xl text-muted-foreground">°F</span></div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground"><Thermometer size={13} />{mode === 'off' ? 'Off' : `${mode?.replace('_', ' / ') ?? 'unavailable'}`}</div>
        {mode && mode !== 'off' && (
          <div className="mt-4 flex flex-col gap-2">
            {range
              ? [setpoint('target_temp_low', a.target_temp_low, Flame, 'text-primary'), setpoint('target_temp_high', a.target_temp_high, Snowflake, 'text-sky-400')]
              : setpoint('temperature', a.temperature, mode === 'cool' ? Snowflake : Flame, mode === 'cool' ? 'text-sky-400' : 'text-primary')}
          </div>
        )}
      </div>
      <div className="flex justify-center gap-2">
        {HOME_ENTITIES.climate.map((c) => (
          <button key={c} onClick={() => setId(c)} className={cn('rounded-full px-3 py-1 text-xs font-semibold', c === id ? 'bg-primary/20 text-primary' : 'text-muted-foreground')}>{LABELS[c]}</button>
        ))}
      </div>
    </Tile>
  )
}
