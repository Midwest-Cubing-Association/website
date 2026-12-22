import { menu } from './menu'
import { Brand, NavLink } from './SiteHeader'
import instagram from '../assets/instagram.png'
import facebook from '../assets/facebook.png'
import discord from '../assets/discord.png'
export default function Footer() {
  return (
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
  )
}
