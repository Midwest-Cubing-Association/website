import { useState } from 'react'
import Page, { Search } from '../components/Page'
import records from '../data/records.json'
export default function Records() {
  const [q, setQ] = useState('')
  const results = records.filter((row) =>
    row
      .join(' ')
      .toLowerCase()
      .includes(q.trim().toLowerCase().replaceAll('×', 'x')),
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
          <small>MCA records · December 21, 2026</small>
        </div>
        <table>
          <thead>
            <tr>
              <th>Event</th>
              <th>Single</th>
              <th>Average</th>
            </tr>
          </thead>
          <tbody>
            {results.map((row) => (
              <tr key={row[0]}>
                <th scope="row">{row[0]}</th>
                {[1, 5].map((start, i) => (
                  <td key={start}>
                    <small className="mobileLabel">
                      {i ? 'Average' : 'Single'}
                    </small>
                    {row[start] ? (
                      <div className="result">
                        <div>
                          {row[start]}
                          <small>{row[start + 1]}</small>
                        </div>
                        <strong>
                          {row[start + 2]}
                          {row[start + 3] && <small>{row[start + 3]}</small>}
                        </strong>
                      </div>
                    ) : (
                      '—'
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
            <button onClick={() => setQ('')}>Show all events</button>
          </p>
        )}
        <p className="note">
          You can also get more information on World, Continential, and National
          records here:{' '}
          <a href="https://www.worldcubeassociation.org/results/rankings/333/single">
            WCA Rankings
          </a>
        </p>
      </section>
    </Page>
  )
}
