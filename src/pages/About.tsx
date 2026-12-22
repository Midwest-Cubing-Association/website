import Page, { Action } from '../components/Page'
import { about } from '../data/copy.json'
import image from '../assets/about.webp'

const mediaTeam = [
  'Maxim Duncan',
  'Chaeli Baker',
  'Adam Schwenn',
  'Zach Baruch',
  'Charles Bois',
]

export default function About() {
  return (
    <Page title="About" image="corn">
      <section className="panel feature">
        <img
          src={image}
          alt="A colorful origami puzzle surrounded by paper shapes"
        />
        <div className="pad prose">
          {about.slice(0, 3).map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Action url="/contact">Contact Us</Action>
        </div>
      </section>
      <section className="pad panel team">
        <h2>Our Team</h2>
        <p id="board-heading">{about[3]}</p>
        <ul aria-labelledby="board-heading">
          {about.slice(4).map((t) => {
            const [name, role] = t.split(' - ')
            return (
              <li key={name}>
                <b>{name}</b> <span>- {role}</span>
              </li>
            )
          })}
        </ul>
        <p id="media-team-heading">Media Team:</p>
        <ul aria-labelledby="media-team-heading">
          {mediaTeam.map((name) => (
            <li key={name}>
              <b>{name}</b>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}
