import { useState } from 'react'
import { HAProvider } from './context/HAContext'
import { SetupScreen } from './components/SetupScreen'
import { Dashboard } from './components/Dashboard'
import { getHaUrl, getHaToken } from './config'

function hasCredentials() {
  return !!(getHaUrl() && getHaToken())
}

export default function App() {
  const [ready, setReady] = useState(hasCredentials)

  const handleReset = () => {
    localStorage.removeItem('ha_url')
    localStorage.removeItem('ha_token')
    setReady(false)
  }

  if (!ready) {
    return <SetupScreen onSave={() => setReady(true)} />
  }

  return (
    <HAProvider>
      <Dashboard onReset={handleReset} />
    </HAProvider>
  )
}
