import Page, { Action, Inline } from '../components/Page'
import { comparison, organize, organizeLinks, titles } from '../data/copy.json'
export default function Organizers() {
  const [intro, question] = organize[0].split("What's the difference?")
  return (
    <Page title="Organizers" image="parts">
      <div className="panel pad prose">
        <p>
          <Inline text={intro} links={[organizeLinks[0]]} />
        </p>
      </div>
      <h2 className="sectionTitle">What's the difference?{question}</h2>
      <div className="pair">
        {titles.map((title, i) => (
          <section
            className={'panel pad checklist ' + (i ? '' : 'ocean')}
            key={title}
          >
            <h2>{title}</h2>
            <ul>
              {(i ? comparison.slice(8) : comparison.slice(0, 8)).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <aside className="panel pad prose">
        <p>{organize[1]}</p>
        <Action url={organizeLinks[1].url}>{organizeLinks[1].name}</Action>
      </aside>
    </Page>
  )
}
