import { useState } from 'react'
import Page from '../components/Page'
import gallery from '../data/gallery.json'
const pictures = import.meta.glob<string>('../assets/gallery/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
export default function Past() {
  const [i, setI] = useState(0)
  const slide = gallery[i]
  function move(offset: number) {
    setI((current) => (current + offset + gallery.length) % gallery.length)
  }
  return (
    <Page title="Past" accent="Competitions" image="scramble">
      <section
        className="panel feature gallery"
        aria-label="Competition photos"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        <img
          src={pictures['../assets/gallery/' + i + '.webp']}
          alt={slide.caption}
        />
        <div className="pad">
          <div className="prose" aria-live="polite">
            <h2>{slide.name}</h2>
            <b>{slide.city}</b>
            <span className="eyebrow">{slide.date}</span>
            <p>{slide.caption}</p>
          </div>
          <div className="controls">
            <button aria-label="Previous" onClick={() => move(-1)}>
              ←
            </button>
            <b>
              {i + 1} / {gallery.length}
            </b>
            <button aria-label="Next" onClick={() => move(1)}>
              →
            </button>
          </div>
        </div>
      </section>
      <p className="note">
        If you have photos you would like published from past MCA supported
        competitions email them to{' '}
        <a href="mailto:contact@midwestcubing.org?subject=Please%20add%20attached%20photos%20to%20the%20MCA%20Website">
          Midwest Cubing Association
        </a>
      </p>
    </Page>
  )
}
