import { lazy, Suspense, useState } from 'react'
import { useHA } from '../hooks/useHA'
import { Header, Dock } from './Shell'
import { Pill } from './home/shared'
import { HomeTab } from './tabs/HomeTab'
import { ActiveTab } from './tabs/ActiveTab'
import { FloorTab } from './tabs/FloorTab'
import { OutdoorTab } from './tabs/OutdoorTab'
import { BasementTab } from './tabs/BasementTab'
import { RoomsTab } from './tabs/RoomsTab'
import { WeatherTab } from './tabs/WeatherTab'
import { ClimateTab } from './tabs/ClimateTab'
import { MediaTab } from './tabs/MediaTab'
import { cn } from '../lib/utils'

// three.js is large, so the 3D floors load only when opened
const FirstFloorTab = lazy(() => import('./tabs/FirstFloorTab'))
const SecondFloorTab = lazy(() => import('./tabs/SecondFloorTab'))

const RAW_BUILD_TIME = import.meta.env.VITE_BUILD_TIME

function buildLabel() {
  if (!RAW_BUILD_TIME) return 'dev'
  const d = new Date(RAW_BUILD_TIME)
  return d.toLocaleString('en-US', {
    month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true,
  })
}

export function Dashboard({ onReset }) {
  const { connectionStatus } = useHA()
  const [activeTab, setActiveTab] = useState('home')

  const statusDotClass = {
    authenticated: 'bg-emerald-500',
    connecting:    'bg-amber-500 animate-pulse',
    error:         'bg-red-500',
  }[connectionStatus] || 'bg-zinc-500'

  return (
    <div className="flex flex-col h-dvh overflow-hidden">
      <Header tab={activeTab} status={statusDotClass} onNavigate={setActiveTab} onReset={onReset} built={buildLabel()} />

      {['first_floor', 'second_floor'].includes(activeTab) && (
        <div className="flex justify-center gap-2 pt-3 shrink-0">
          {['first_floor', 'second_floor'].map((id) => (
            <Pill key={id} on={activeTab === id} onClick={() => setActiveTab(id)}>
              {id === 'first_floor' ? '1st Floor' : '2nd Floor'}
            </Pill>
          ))}
        </div>
      )}

      <main className={cn('flex-1 min-h-0', activeTab === 'rooms' ? 'overflow-hidden flex flex-col' : 'overflow-y-auto')}>
        {activeTab === 'home'         && <HomeTab onNavigate={setActiveTab} />}
        {activeTab === 'active'       && <ActiveTab />}
        {activeTab === 'rooms'        && <RoomsTab />}
        {activeTab === 'weather'      && <WeatherTab />}
        {activeTab === 'climate'      && <ClimateTab />}
        {activeTab === 'media'        && <MediaTab />}
        {activeTab === 'first_floor'  && <Suspense fallback={null}><FirstFloorTab /></Suspense>}
        {activeTab === 'second_floor' && <Suspense fallback={null}><SecondFloorTab /></Suspense>}
        {activeTab === 'outdoor'      && <OutdoorTab />}
        {activeTab === 'basement'     && <BasementTab />}
        {!['home','active','rooms','weather','climate','media','first_floor','second_floor','outdoor','basement'].includes(activeTab) && <FloorTab floorId={activeTab} />}
      </main>

      <Dock tab={activeTab} onNavigate={setActiveTab} />
    </div>
  )
}
