import Page, { Action } from '../components/Page'
import image from '../assets/news.png'
export default function News() {
  return (
    <Page title="News">
      <section className="panel feature merch">
        <img
          src={image}
          alt="Online store – new merchandise! T-shirts and hoodies, hats and beanies."
        />
        <div className="pad prose">
          <h2>Online Store</h2>
          <Action url="/store">Shop Here!</Action>
        </div>
      </section>
    </Page>
  )
}
