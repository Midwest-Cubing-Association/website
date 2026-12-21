import { menu } from '../components/menu'
import Intro from '../components/intro/Intro'
import { Brand, NavLink } from '../components/SiteHeader'
import competition from '../assets/competition.webp'
import delegates from '../assets/delegates.webp'
import store from '../assets/news.png'
import instagram from '../assets/instagram.png'
import facebook from '../assets/facebook.png'
import discord from '../assets/discord.png'

const sections = [
  {
    name: 'COMPETITIONS',
    image: competition,
    alt: 'A Midwest cubing competition',
    url: '/competitions',
    text: 'The midwest keeps very busy with cubing competitions.  You can find a competition in at least one of the midwestern states almost every weekend!',
  },
  {
    name: 'DELEGATES',
    image: delegates,
    alt: 'Midwest delegates holding the MCA banner',
    url: '/delegates',
    text: 'Learn about the delegates in the midwest area of the United States and how to contact them with questions about competitions in your area.',
  },
  {
    name: 'NEWS',
    image: store,
    alt: 'Online store – new merchandise! T-shirts and hoodies, hats and beanies.',
    url: 'https://www.bonfire.com/store/midwest-cubing-association/',
    text: '',
  },
]
function Arrow() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <main>
        <section className="hero" aria-labelledby="title">
          <div className="haze" />
          <div className="rays" />
          <div className="water" />
          <div className="wrap scene">
            <div className="type">
              <h1 id="title">
                Midwest <span>Cubing</span> Association
              </h1>
              <p>
                The Midwest Cubing Association (MCA) supports the cubing community in the midwest
                area of the United States.
              </p>
            </div>
            <Intro />
            <button
              className="down"
              aria-label="Scroll to Competitions, Delegates and News"
              onClick={() => {
                document
                  .getElementById('highlights')
                  ?.scrollIntoView({
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                      ? 'instant'
                      : 'smooth',
                  })
              }}
            >
              <Arrow />
            </button>
          </div>
        </section>
        <section id="highlights" aria-label="Highlights">
          <div className="wrap cards">
            {sections.map(({ name, image, alt, text, url }) => (
              <article key={name}>
                <div className="photo">
                  <img src={image} alt={alt} />
                </div>
                <div className="caption">
                  <h2>{name}</h2>
                  {text && <p>{text}</p>}
                  <div className="more">
                    <NavLink name={text ? 'More Info' : 'Shop Here!'} url={url} />
                    <Arrow />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap bottom">
          <div>
            <Brand />
            <p>
              Contact Us:&nbsp;{' '}
              <a href="mailto:contact@midwestcubing.org?subject=General%20Information%20Request">
                contact@midwestcubing.org
              </a>
            </p>
          </div>
          <div>
            <h2>MENU</h2>
            <div className="sitemap">
              {menu.map((item) => (
                <NavLink key={item.url} {...item} />
              ))}
            </div>
          </div>
          <div>
            <h2>SOCIAL MEDIA</h2>
            <div className="social">
              <a href="https://www.facebook.com/midwestcubing">
                <img src={facebook} alt="Facebook" />
              </a>
              <a href="https://www.instagram.com/midwestcubing/">
                <img src={instagram} alt="Instagram" />
              </a>
              <a href="https://discord.gg/PCgvX5FJmb">
                <img src={discord} alt="Discord" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
