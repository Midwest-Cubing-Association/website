import Page, { Inline } from '../components/Page'
import { steps, resources, headings } from '../data/copy.json'
export default function Tools() {
  const links = [resources[0], null, null, resources[1], resources[4]]
  return (
    <Page title="Process" accent="& Tools" image="scramble">
      <div className="pair guide">
        <section className="panel pad">
          <h2>{headings[0]}</h2>
          <ol>
            {steps.map((step, i) => {
              const link = links[i]
              return (
                <li key={step}>
                  <b className="eyebrow">STEP {i + 1}</b>
                  <p>
                    <Inline text={step} links={link ? [link] : []} />
                  </p>
                </li>
              )
            })}
          </ol>
        </section>
        <section className="panel pad ocean">
          <h2>{headings[1]}</h2>
          {[3, 6].map((pos, i) => (
            <div className="resources" key={pos}>
              <h3>{headings[i + 3]}</h3>
              {resources.slice(pos, pos + 3).map((link) => (
                <a href={link.url} key={link.url}>
                  {link.name}
                  <span className="outbound" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>
          ))}
        </section>
      </div>
    </Page>
  )
}
