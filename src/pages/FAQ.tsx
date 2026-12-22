import { useState } from 'react'
import Page, { Search, Inline } from '../components/Page'
import { general, faqLinks } from '../data/copy.json'
import questions from '../data/questions.json'
const groups = ['General', 'Competitions']
const rows = [
  ...faqLinks.map((link, i) => ({
    group: 0,
    title: general[2 * i],
    answers: [general[2 * i + 1]],
    links: [link],
  })),
  ...questions.map(([title, ...answers], i) => ({
    group: 1,
    title,
    answers,
    links:
      i === 0
        ? [
            { name: 'here', url: '/upcoming-competitions' },
            {
              name: 'here',
              url: 'https://www.worldcubeassociation.org/competitions?region=USA',
            },
          ]
        : [
            {
              name: '17 official WCA events',
              url: 'https://www.worldcubeassociation.org/regulations/#article-9-events',
            },
            {
              name: 'https://www.midwestcubing.org/processes-and-tools',
              url: '/processes-and-tools',
            },
          ],
  })),
]
export default function FAQ() {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState(0)
  const results = rows.filter((r) =>
    q.trim()
      ? [r.title, ...r.answers]
          .join(' ')
          .toLowerCase()
          .includes(q.trim().toLowerCase())
      : r.group === group,
  )
  return (
    <Page title="Frequently asked" accent="questions" image="parts">
      <section className="panel pad faq">
        <div className="filters">
          <Search label="Looking for something?" value={q} change={setQ} />
          <div className="switches">
            {groups.map((s, i) => (
              <button
                key={s}
                aria-pressed={!q.trim() && i === group}
                onClick={() => {
                  setGroup(i)
                  setQ('')
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        {results.map((r) => (
          <details key={r.title}>
            <summary>{r.title}</summary>
            {r.answers.map((a) => (
              <p key={a}>
                <Inline text={a} links={r.links} />
              </p>
            ))}
          </details>
        ))}
        {!results.length && (
          <p className="empty" role="status">
            No matching questions.{' '}
            <button onClick={() => setQ('')}>Clear search</button>
          </p>
        )}
      </section>
    </Page>
  )
}
