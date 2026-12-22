import { useState, useEffect } from 'react'
import Page, { Search } from '../components/Page'
import { states, asOf, rows } from '../data/schedule.json'

type Competition = (typeof rows)[number] & { cancelled_at?: string }
const wca = 'https://www.worldcubeassociation.org'
const events: Record<string, string> = {
  '333': '3×3',
  '222': '2×2',
  '444': '4×4',
  '555': '5×5',
  '666': '6×6',
  '777': '7×7',
  '333bf': '3BLD',
  '333oh': 'OH',
  '333fm': 'FMC',
  '444bf': '4BLD',
  '555bf': '5BLD',
  '333mbf': 'MBLD',
  clock: 'Clock',
  fto: 'FTO',
  pyram: 'Pyraminx',
  minx: 'Megaminx',
  skewb: 'Skewb',
  sq1: 'Square-1',
}
const format = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})
function when(date: string) {
  return new Date(date + 'T12:00:00')
}
function stateFor(c: Competition) {
  return c.city.split(',').at(-1)?.trim() ?? ''
}
async function calendar(today: string, signal: AbortSignal) {
  const upcoming: Competition[] = []
  for (let page = 1; ; page++) {
    const response = await fetch(
      wca +
        '/api/v0/competitions?country_iso2=US&start=' +
        today +
        '&sort=start_date&per_page=100&page=' +
        page,
      { signal },
    )
    if (!response.ok) throw Error('Calendar unavailable')
    const list: Competition[] = await response.json()
    upcoming.push(
      ...list.filter((c) => !c.cancelled_at && states.includes(stateFor(c))),
    )
    if (list.length < 100) return upcoming
  }
}
export default function Upcoming() {
  const [data, setData] = useState<Competition[]>(rows)
  const [status, setStatus] = useState('loading')
  const [state, setState] = useState('')
  const [q, setQ] = useState('')
  const today = new Date().toLocaleDateString('sv-SE', {
    timeZone: 'America/Chicago',
  })
  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    let mounted = true
    calendar(today, controller.signal)
      .then((list) => {
        if (mounted) {
          setData(list)
          setStatus('live')
        }
      })
      .catch(() => {
        if (mounted) setStatus('saved')
      })
      .finally(() => clearTimeout(timeout))
    return () => {
      mounted = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [today])
  const matches = data.filter(
    (c) =>
      c.end_date >= today &&
      (!state || stateFor(c) === state) &&
      (c.name + ' ' + c.city).toLowerCase().includes(q.toLowerCase().trim()),
  )
  return (
    <Page title="Upcoming" accent="Competitions">
      <section className="panel pad calendar">
        <div className="filters">
          <Search
            label="Search competitions or cities"
            value={q}
            change={setQ}
          />
          <select
            value={state}
            aria-label="Filter competitions by state"
            onChange={(e) => setState(e.target.value)}
          >
            <option value="">All states</option>
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="meta" role="status">
          <b>
            {matches.length}{' '}
            {matches.length === 1 ? 'competition' : 'competitions'}
          </b>
          <small>
            {status === 'live'
              ? 'WCA calendar'
              : status === 'saved'
                ? 'WCA unavailable · Saved ' + format.format(when(asOf))
                : 'Checking the WCA calendar…'}
          </small>
        </div>
        {matches.map((c) => (
          <a
            key={c.id}
            href={wca + '/competitions/' + encodeURIComponent(c.id)}
            className="event"
          >
            <time dateTime={c.start_date}>
              {when(c.start_date).toLocaleString('en-US', { month: 'short' })}
              <strong>{when(c.start_date).getDate()}</strong>
            </time>
            <div>
              <h2>{c.name}</h2>
              <p>
                {c.city} ·{' '}
                {format.formatRange(when(c.start_date), when(c.end_date))}
              </p>
              <small>
                {c.event_ids.map((code) => events[code] ?? code).join(' · ')}
              </small>
            </div>
            <span className="outbound" aria-hidden="true">
              →
            </span>
          </a>
        ))}
        {!matches.length && (
          <p className="empty">
            No matching competitions in this calendar.{' '}
            <button
              onClick={() => {
                setState('')
                setQ('')
              }}
            >
              Clear filters
            </button>
          </p>
        )}
        <p className="note">
          You can also view all upcoming competitions in the United States at
          the following link:{' '}
          <a href={wca + '/competitions?region=USA'}>
            Upcoming U.S. Competitions
          </a>
        </p>
      </section>
    </Page>
  )
}
