import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import logo from '../assets/logo.png'
import small from '../assets/mca.webp'

import { menu } from './menu'
export function NavLink({ name, url }: { name: string; url: string }) {
  const href = url
  return href.startsWith('/') ? (
    <Link to={href} onClick={() => window.scrollTo(0, 0)}>
      {name}
    </Link>
  ) : (
    <a href={href}>{name}</a>
  )
}
export function Brand() {
  return (
    <Link className="brand" to="/" onClick={() => window.scrollTo(0, 0)}>
      <img width="54" height="54" src={small} srcSet={logo + ' 2x'} alt="" />
      <span>
        Midwest Cubing
        <br />
        Association
      </span>
    </Link>
  )
}
export default function SiteHeader() {
  const [mobile, setMobile] = useState(false)
  const [expanded, setExpanded] = useState('')
  const top = useRef<HTMLElement>(null)
  const location = useLocation()
  function close() {
    setMobile(false)
    setExpanded('')
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!top.current?.contains(e.target as Node)) close()
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <header
      ref={top}
      className="top"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) close()
      }}
    >
      <div className="wrap bar">
        <Brand />
        <nav aria-label="Menu" id="menu" className={mobile ? 'open' : ''}>
          {menu.map(({ name, url, children }) => {
            if (name === 'Online Store') return null
            const active =
              location.pathname === url ||
              children?.some(([, path]) => path === location.pathname)
            return (
              <div className={'entry' + (active ? ' current' : '')} key={url}>
                <NavLink name={name} url={url} />
                {children && (
                  <>
                    <button
                      aria-label={'Toggle ' + name}
                      aria-expanded={expanded === url}
                      onClick={() => setExpanded(expanded === url ? '' : url)}
                    >
                      <svg
                        width="12"
                        height="8"
                        viewBox="0 0 12 8"
                        aria-hidden="true"
                      >
                        <path
                          d="m1 1 5 5 5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        />
                      </svg>
                    </button>
                    {expanded === url && (
                      <div className="flyout">
                        {children.map(([title, href]) => (
                          <NavLink key={href} name={title} url={href} />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </nav>
        <Link className="shop" to="/store">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4.8 7.5h14.4L21 21H3zM8.5 10V6a3.5 3.5 0 1 1 7 0v4" />
          </svg>
          Online Store
        </Link>
        <button
          className="burger"
          aria-label="Menu"
          aria-controls="menu"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile)
            setExpanded('')
          }}
        >
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <path
              d={mobile ? 'M5 5l16 16M5 21 21 5' : 'M2 6h22M2 13h22M2 20h22'}
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>
    </header>
  )
}
