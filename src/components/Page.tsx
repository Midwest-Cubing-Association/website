import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'
import solved from '../assets/stage0.webp'
import scramble from '../assets/stage2.webp'
import parts from '../assets/stage4.webp'
import corn from '../assets/stage6.webp'
import { NavLink } from './SiteHeader'

const art = { solved, scramble, parts, corn }
export default function Page({
  title,
  accent = '',
  image = 'solved',
  children,
}: {
  title: string
  accent?: string
  image?: keyof typeof art
  children: ReactNode
}) {
  const label = (title + ' ' + accent).trim()
  useEffect(() => {
    const original = document.title
    document.title = label + ' | Midwest Cubing Association'
    return () => {
      document.title = original
    }
  }, [label])
  return (
    <main className="inner">
      <div className="banner">
        <div className="wrap mast">
          <div className="mastTitle">
            <Link to="/" className="back">
              <span aria-hidden="true">←</span> Home
            </Link>
            <h1>
              {title}
              {accent && (
                <>
                  {' '}
                  <span>{accent}</span>
                </>
              )}
            </h1>
          </div>
          <div className={'figure ' + image} aria-hidden="true">
            <svg viewBox="0 0 500 300" fill="none" stroke="currentColor">
              <ellipse
                cx="250"
                cy="148"
                rx="338"
                ry="86"
                transform="rotate(-16 250 148)"
              />
              <ellipse
                cx="250"
                cy="148"
                rx="351"
                ry="95"
                strokeDasharray="3 8"
                transform="rotate(-16 250 148)"
              />
              <circle cx="55" cy="130" r="4" fill="#cbffff" />
              <circle cx="448" cy="166" r="3" fill="white" />
            </svg>
            <img src={art[image]} alt="" />
          </div>
        </div>
      </div>
      <div className="wrap content">{children}</div>
    </main>
  )
}
export function Action({
  url,
  children,
}: {
  url: string
  children: ReactNode
}) {
  const label = (
    <>
      {children}
      <span
        className={url.startsWith('/') ? '' : 'outbound'}
        aria-hidden="true"
      >
        →
      </span>
    </>
  )
  return url.startsWith('/') ? (
    <Link to={url} className="action">
      {label}
    </Link>
  ) : (
    <a href={url} className="action">
      {label}
    </a>
  )
}
export function Inline({
  text,
  links,
}: {
  text: string
  links: { name: string; url: string }[]
}) {
  let rest = text
  const result: ReactNode[] = []
  links.forEach((item, index) => {
    const pos = rest.indexOf(item.name)
    if (pos < 0) return
    result.push(rest.slice(0, pos), <NavLink key={index} {...item} />)
    rest = rest.slice(pos + item.name.length)
  })
  return (
    <>
      {result}
      {rest}
    </>
  )
}
export function Search({
  value,
  change,
  label,
}: {
  value: string
  change: (s: string) => void
  label: string
}) {
  return (
    <label className="find">
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => change(e.target.value)}
        aria-label={label}
        placeholder={label}
      />
    </label>
  )
}
