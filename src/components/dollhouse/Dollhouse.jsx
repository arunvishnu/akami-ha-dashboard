import { useEffect, useRef, useState } from 'react'
import { useHA } from '../../hooks/useHA'
import { RoomDetail } from '../RoomDetail'
import { cn } from '../../lib/utils'
import { createDollhouse } from './scene'

const isOn = (states, id) => states[id]?.state === 'on'
const isAvailable = (states, id) => states[id] && states[id].state !== 'unavailable'
const isDimmable = (state) => state?.attributes?.supported_color_modes?.some((m) => m !== 'onoff')

function roomStatus(room, states) {
  const on = (room.lights || []).filter((id) => isOn(states, id))
  const levels = on.map((id) => (states[id].attributes?.brightness ?? 255) / 255)
  const temp = room.temperature ? parseFloat(states[room.temperature]?.state) : NaN
  return {
    lit: on.length > 0,
    level: levels.length ? Math.max(0.25, Math.max(...levels)) : 0,
    text: Number.isFinite(temp) ? `${Math.round(temp)}°` : '',
  }
}

function RoomPanel({ room, onClose, onMore }) {
  const { states, callService } = useHA()
  const [draft, setDraft] = useState(null)
  const lights = (room.lights || []).filter((id) => isAvailable(states, id))
  const dimmable = lights.filter((id) => id.startsWith('light.') && isDimmable(states[id]))
  const { lit } = roomStatus(room, states)
  const brightness = Math.max(0, ...dimmable.map((id) => states[id].attributes?.brightness || 0))

  const call = (domain, service, data) =>
    callService(domain, service, data).catch((e) => console.error(`${domain}.${service} failed`, e))
  const power = (ids, on) => call('homeassistant', on ? 'turn_on' : 'turn_off', { entity_id: ids })
  const commit = () => {
    if (draft === null) return
    call('light', 'turn_on', { entity_id: dimmable, brightness_pct: draft })
    setDraft(null)
  }

  const toggle = (label, on, available, onClick) => (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm">{label}</span>
      <button
        onClick={onClick}
        disabled={!available}
        className={cn('rounded-full px-4 py-1.5 text-sm font-semibold disabled:opacity-40', on ? 'bg-amber-500 text-black' : 'bg-secondary')}
      >
        {available ? (on ? 'On' : 'Off') : 'Unavailable'}
      </button>
    </div>
  )

  return (
    <div className="absolute z-10 bottom-3 left-3 right-3 sm:left-auto sm:bottom-auto sm:top-3 sm:w-72 rounded-2xl border border-border bg-card/95 p-4 flex flex-col gap-3 shadow-2xl">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{room.label}</h2>
        <button onClick={onClose} aria-label="Close" className="text-muted-foreground px-2">✕</button>
      </div>
      {room.lights && toggle('Lights', lit, lights.length > 0, () => power(lights, !lit))}
      {dimmable.length > 0 && (
        <input
          type="range" min="1" max="100" aria-label="Brightness" className="w-full accent-amber-500"
          value={draft ?? (Math.round(brightness / 2.55) || 1)}
          onChange={(e) => setDraft(Number(e.target.value))}
          onPointerUp={commit} onKeyUp={commit}
        />
      )}
      {room.fan && toggle('Fan', isOn(states, room.fan), isAvailable(states, room.fan), () => power([room.fan], !isOn(states, room.fan)))}
      {!room.lights && !room.fan && <p className="text-sm text-muted-foreground">No devices yet.</p>}
      {room.detail && (
        <button onClick={onMore} className="rounded-lg bg-secondary py-2 text-sm">All controls</button>
      )}
    </div>
  )
}

export default function Dollhouse({ floor }) {
  const { states } = useHA()
  const containerRef = useRef(null)
  const houseRef = useRef(null)
  const [selectedId, setSelectedId] = useState(null)
  const [detail, setDetail] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    try {
      houseRef.current = createDollhouse(containerRef.current, floor, { onSelect: setSelectedId })
    } catch (e) {
      console.error(e)
      setError(true)
    }
    return () => { houseRef.current?.dispose(); houseRef.current = null }
  }, [floor])

  useEffect(() => {
    const status = Object.fromEntries(floor.rooms.map((r) => [r.id, roomStatus(r, states)]))
    houseRef.current?.update({ status, selectedId, night: states['sun.sun']?.state === 'below_horizon' })
  }, [floor, states, selectedId])

  const room = floor.rooms.find((r) => r.id === selectedId)

  return (
    <div className="relative h-full min-h-[320px]">
      <div ref={containerRef} className="absolute inset-0 overflow-hidden" />
      {error && <p className="absolute inset-0 p-6 text-sm">This device could not start 3D graphics. Use the Rooms tab instead.</p>}
      {room && <RoomPanel key={room.id} room={room} onClose={() => setSelectedId(null)} onMore={() => setDetail(room.detail)} />}
      {detail && <RoomDetail roomId={detail} onClose={() => setDetail(null)} />}
    </div>
  )
}
