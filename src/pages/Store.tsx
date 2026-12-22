import Page, { Action } from '../components/Page'
import image from '../assets/store.webp'
export default function Store() {
  return (
    <Page title="Online" accent="Store" image="corn">
      <section className="panel feature merch">
        <img
          alt="Online store – new merchandise! T-shirts and hoodies. Pick out your favorite style and color. NEW! Hats and beanies. Check out the store online for all the color and style selections! www.midwestcubing.org"
          src={image}
        />
        <div className="pad prose">
          <h2>New merchandise!</h2>
          <p>T-shirts and hoodies, hats and beanies.</p>
          <Action url="https://www.bonfire.com/store/midwest-cubing-association/">
            SHOP NOW
          </Action>
        </div>
      </section>
    </Page>
  )
}
