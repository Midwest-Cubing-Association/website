import Page, { Action } from '../components/Page'
import { donate } from '../data/copy.json'
import staff from '../assets/gallery/7.webp'
export default function Donate() {
  return (
    <Page title="Donate" image="corn">
      <section className="feature panel">
        <img src={staff} alt="Volunteers at Cubetcha 2022" />
        <div className="prose pad">
          <p>{donate[0]}</p>
          <p>{donate[1]}</p>
          <Action url="https://www.midwestcubing.org/donate">
            Donate with PayPal
          </Action>
        </div>
      </section>
      <section className="panel pad prose">
        <p>{donate[2]}</p>
      </section>
    </Page>
  )
}
