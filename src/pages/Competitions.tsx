import Page, { Action } from '../components/Page'
import { competition } from '../data/copy.json'
import crowd from '../assets/competition.webp'
import podium from '../assets/past-competitions.webp'
export default function Competitions() {
  return (
    <Page title="Competitions">
      <div className="pair">
        {[crowd, podium].map((src, i) => (
          <section key={src} className="panel choice">
            <img
              src={src}
              alt={i ? 'Rochester Fall podium' : 'Competitors in the Midwest'}
            />
            <div className="pad prose">
              <h2>{competition[i * 3]}</h2>
              <p>{competition[i * 3 + 1]}</p>
              <Action url={i ? '/midwest-records' : '/upcoming-competitions'}>
                {competition[i * 3 + 2]}
              </Action>
            </div>
          </section>
        ))}
      </div>
      <div className="panel pad strip ocean">
        <h2>Past Competitions</h2>
        <Action url="/past-competitions">View gallery</Action>
      </div>
    </Page>
  )
}
