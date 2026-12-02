'use client'

import { useState } from 'react'
import { Download, ArrowRight } from 'lucide-react'
import { exportData } from '../lib/db'
import { downloadJSON } from '../lib/utils'

const NEW_APP_URL = 'https://ministry-log.vercel.app'

function localDate() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * Tells people the app has moved and lets them save their data in one tap.
 * The new app reads this file in Einstellungen → Sicherung laden.
 */
export default function MovingNotice() {
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState(false)

  async function save() {
    try {
      setError(false)
      downloadJSON(await exportData(), `ministry-data-${localDate()}.json`)
      setSaved(true)
    } catch {
      setError(true)
    }
  }

  return (
    <div className="no-print" style={{ background: '#1e6b52', color: '#fff' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="font-semibold">Mein Predigtdienst zieht um – auf ministry-log.vercel.app</p>
        <p className="text-sm mt-1" style={{ opacity: 0.9 }}>
          1. Sichere hier deine Daten. 2. Öffne die neue App und lade die Datei unter
          Einstellungen → Sicherung laden. Diese Seite bleibt noch eine Weile erreichbar.
        </p>
        <p className="text-xs mt-1" style={{ opacity: 0.75 }}>
          Moving to ministry-log.vercel.app: save your data here, then load the file in the new app
          (Settings → Load backup).
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            type="button"
            onClick={save}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium"
            style={{ background: '#fff', color: '#1e6b52' }}
          >
            <Download className="w-4 h-4" />
            {saved ? 'Gesichert ✓ – nochmal sichern' : 'Daten sichern'}
          </button>
          <a
            href={NEW_APP_URL}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium"
            style={{ border: '1px solid rgba(255,255,255,0.6)', color: '#fff' }}
          >
            Zur neuen App
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        {error && (
          <p className="text-sm mt-2" style={{ color: '#ffd7d2' }}>
            Sichern hat nicht geklappt. Bitte unter Settings → Export versuchen.
          </p>
        )}
      </div>
    </div>
  )
}
