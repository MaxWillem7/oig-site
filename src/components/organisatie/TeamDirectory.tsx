'use client'

import { Search } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import s from './organisatie.module.css'

export type DirectoryPerson = {
  id: number | string
  /** Naam en functie, waarop gezocht wordt. */
  text: string
  /** De kaart, op de server opgebouwd. */
  card: ReactNode
}

const plain = (v: string) =>
  v
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()

/**
 * Teamlijst met een zoekveld op naam of functie, in de volgorde uit het CMS. De kaarten komen van de server; zonder
 * JavaScript staat gewoon iedereen er en blijft de zoekbalk verborgen.
 */
export function TeamDirectory({ people, empty }: { people: DirectoryPerson[]; empty: ReactNode }) {
  const [query, setQuery] = useState('')
  const inputId = useId()

  const q = plain(query)
  const words = q ? q.split(/\s+/) : []
  const shown = people.filter((p) => {
    const text = plain(p.text)
    return words.every((w) => text.includes(w))
  })

  return (
    <div className={s.directory}>
      <div className={s.balk} role="search" aria-label="Zoek een collega">
        <label className={s.zoek} htmlFor={inputId}>
          <span className="sr-only">Zoek op naam of functie</span>
          <Search strokeWidth={1.8} aria-hidden />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Zoek op naam of functie"
            autoComplete="off"
            enterKeyHint="search"
          />
        </label>
        <p className={s.aantal} aria-hidden>
          {q ? `${shown.length} van ${people.length}` : people.length} collega&apos;s
        </p>
      </div>

      <p className="sr-only" role="status">
        {q ? `${shown.length} ${shown.length === 1 ? 'collega' : "collega's"} gevonden` : ''}
      </p>

      {shown.length > 0 ? (
        <ul className={s.leden}>
          {shown.map((p) => (
            <li key={p.id}>{p.card}</li>
          ))}
        </ul>
      ) : (
        <p className={s.leeg}>{empty}</p>
      )}
    </div>
  )
}
