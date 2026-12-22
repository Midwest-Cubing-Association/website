import Page, { Action } from '../components/Page'
import { tips, resources } from '../data/copy.json'
export default function Tips() {
  return (
    <Page title="Tools" accent="& Tips">
      <section className="panel pad prose">
        <p>{tips[0]}</p>
        <Action url={resources[5].url}>{resources[5].name}</Action>
      </section>
    </Page>
  )
}
