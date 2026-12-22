import { useState } from 'react'
import Page, { Search } from '../components/Page'
import records from '../data/records.json'
import './Records.css'

type Row = (typeof records.events)[number]
type Result = Row['single'] | Row['average']
const categories = ['single', 'average'] as const

// The WCA export stores times in centiseconds and FMC means in hundredths
// of a move. FMC singles count moves. Multi-Blind uses solved/attempted and time.
function formatScore(
  event: string,
  category: (typeof categories)[number],
  score: number | string,
) {
  if (typeof score === 'string') return score
  if (event === '333fm' && category === 'single') return String(score)
  const whole = Math.floor(score / 100)
  const fraction = String(score % 100).padStart(2, '0')
  const minutes = Math.floor(whole / 60)
  const seconds = String(whole % 60).padStart(minutes ? 2 : 1, '0')
  return (minutes ? minutes + ':' : '') + seconds + '.' + fraction
}

function distinction(result: NonNullable<Result>): keyof typeof badges | '' {
  if (result.worldRank === 1) return 'WR'
  if (result.northAmericaRank === 1) return 'NAR'
  return ''
}

function displayResult(row: Row, category: (typeof categories)[number]) {
  const result = row[category]
  if (!result) return null
  return {
    holders: result.holders,
    value: formatScore(row.id, category, result.score),
    badge: distinction(result),
  }
}

const rows = records.events.map((row) => {
  const cells = categories.map((category) => displayResult(row, category))
  const text = [row.name, row.id]
  for (const cell of cells) {
    if (!cell) continue
    text.push(cell.value, cell.badge)
    for (const holder of cell.holders) text.push(holder.name, holder.state)
  }
  return {
    id: row.id,
    name: row.name,
    cells,
    text: text.join(' ').toLowerCase(),
  }
})

const badges = { WR: 'World record', NAR: 'North American record' }

function Badge({ code }: { code: keyof typeof badges }) {
  return (
    <span className={'record-badge ' + code} title={badges[code]}>
      {code}
    </span>
  )
}

export default function Records() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('')
  const query = q.trim().toLowerCase().replaceAll('×', 'x')
  const results = rows.filter(
    (row) =>
      row.text.includes(query) &&
      (!filter || row.cells.some((cell) => cell?.badge === filter)),
  )
  return (
    <Page title="Midwest" accent="Records" image="parts">
      <section className="panel pad records">
        <div className="filters">
          <Search
            label="Search events, names or states"
            value={q}
            change={setQ}
          />
          <small>Checked {records.checked}</small>
        </div>
        <div
          className="record-tools"
          role="group"
          aria-label="Filter events by current record"
        >
          <button
            type="button"
            aria-pressed={!filter}
            onClick={() => setFilter('')}
          >
            All events
          </button>
          {(['WR', 'NAR'] as const).map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={filter === code}
              onClick={() => setFilter(filter === code ? '' : code)}
            >
              <Badge code={code} />
              {badges[code]}
            </button>
          ))}
        </div>
        <table aria-label="Midwest records for Great Lakes and Heartland">
          <thead>
            <tr>
              <th scope="col">Event</th>
              <th scope="col">Single</th>
              <th scope="col">Average</th>
            </tr>
          </thead>
          <tbody>
            {results.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.name}</th>
                {row.cells.map((cell, i) => (
                  <td key={categories[i]}>
                    <small className="mobileLabel">
                      {i ? 'Average' : 'Single'}
                    </small>
                    {cell ? (
                      <div className="result">
                        <div className="record-holders">
                          {cell.holders.map((holder) => (
                            <div key={holder.id}>
                              <a
                                href={
                                  'https://www.worldcubeassociation.org/persons/' +
                                  holder.id
                                }
                              >
                                {holder.name}
                              </a>
                              <small>{holder.state}</small>
                            </div>
                          ))}
                        </div>
                        <strong>
                          <span className="record-value">{cell.value}</span>
                          {cell.badge && <Badge code={cell.badge} />}
                        </strong>
                      </div>
                    ) : (
                      <span aria-label="Not applicable">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!results.length && (
          <p role="status" className="empty">
            No matching records.{' '}
            <button
              type="button"
              onClick={() => {
                setQ('')
                setFilter('')
              }}
            >
              Show all events
            </button>
          </p>
        )}
        <div className="note record-source">
          <p>
            Midwest records combine CubingUSA’s{' '}
            <a href="https://www.cubingusa.org/state_rankings#/s=gl/a=1">
              Great Lakes
            </a>{' '}
            and{' '}
            <a href="https://www.cubingusa.org/state_rankings#/s=hl/a=1">
              Heartland
            </a>{' '}
            rankings ({records.stateRankingsAsOf}). Results and badges reflect
            the{' '}
            <a href="https://www.worldcubeassociation.org/results/records">
              WCA records
            </a>{' '}
            checked on {records.checked}.
          </p>
          <p>
            You can also get more information on World, Continental, and
            National records here:{' '}
            <a href="https://www.worldcubeassociation.org/results/rankings/333/single">
              WCA Rankings
            </a>
          </p>
        </div>
      </section>
    </Page>
  )
}
