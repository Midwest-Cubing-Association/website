import { useState } from 'react'
import Page, { Search } from '../components/Page'
import people from '../data/delegates.json'
import { delegate } from '../data/copy.json'

const portraits = import.meta.glob<string>('../assets/portraits/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
const states = Array.from(new Set(people.map((p) => p.state)))
export default function Delegates() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const matches = people.filter(
    (p) =>
      (!state || p.state === state) &&
      (p.name + ' ' + p.state)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <Page title="Midwest Area" accent="Delegates" image="scramble">
      <section className="panel explainer">
        <h2>{delegate[0]}</h2>
        <p>{delegate[1]}</p>
      </section>
      <div className="filters">
        <Search
          label="Search by name or state"
          value={query}
          change={setQuery}
        />
        <select
          aria-label="Filter delegates by state"
          value={state}
          onChange={(e) => setState(e.target.value)}
        >
          <option value="">All states</option>
          {states.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <b role="status">
          {matches.length} {matches.length === 1 ? 'delegate' : 'delegates'}
        </b>
      </div>
      {!matches.length && (
        <button
          className="action"
          onClick={() => {
            setState('')
            setQuery('')
          }}
        >
          Show all delegates
        </button>
      )}
      <div className="profiles">
        {matches.map((p) => (
          <article key={p.name} className="panel profile">
            <div className="portrait">
              <img
                loading="lazy"
                src={portraits['../assets/portraits/' + p.image]}
                alt={p.name}
              />
            </div>
            <div className="profileBody">
              <span className="eyebrow">{p.state}</span>
              <h2>{p.name}</h2>
              <details>
                <summary>Biography</summary>
                {p.bio.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </details>
              <a href={p.email}>
                {p.label}{' '}
                <span className="outbound" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </Page>
  )
}
