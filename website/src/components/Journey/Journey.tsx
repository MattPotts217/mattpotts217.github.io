import { useState } from 'react'
import { journey, type JourneyEntry } from '../../data/journey'
import JourneyItem from './JourneyItem/JourneyItem'
import JourneyDialog from './JourneyDialog/JourneyDialog'
import './journey.scss'

const PAGE_SIZE = 4
// floor + 1 (not ceil) guarantees the last page has fewer than 4 entries,
// so "The story continues…" always has room. 6 entries → pages of 4 and 2.
const PAGE_COUNT = Math.floor(journey.length / PAGE_SIZE) + 1

// Open on the page that holds the current year, if one is marked
const currentIndex = journey.findIndex(entry => entry.current)
const START_PAGE = currentIndex >= 0 ? Math.floor(currentIndex / PAGE_SIZE) : 0

function Journey() {
  const [selected, setSelected] = useState<JourneyEntry | null>(null)
  const [page, setPage] = useState(START_PAGE)

  const visible = journey.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
  const isFirst = page === 0
  const isLast = page === PAGE_COUNT - 1

  const goPrev = () => { if (!isFirst) setPage(page - 1) }
  const goNext = () => { if (!isLast) setPage(page + 1) }

  return (
    <section className="journey" aria-labelledby="journey-title">
      <h2 id="journey-title">My Journey</h2>

      <div className="journey__track">
        <div className="journey__focal" aria-hidden="true" />
        <ol className="journey__nodes" start={page * PAGE_SIZE + 1}>
          {visible.map(entry => (
            <JourneyItem key={entry.id} entry={entry} onSelect={setSelected} />
          ))}
          {isLast && (
            <li className="journey-end" aria-hidden="true">
              <span className="journey-end__slot" />
              <span className="journey-end__slot" />
              <span className="journey-end__text">The story continues…</span>
            </li>
          )}
        </ol>
      </div>

      <nav className="journey-pager" aria-label="Timeline pages">
        <button type="button" className="journey-pager__arrow"
          aria-label="Previous page" aria-disabled={isFirst} onClick={goPrev}>‹</button>

        <ol className="journey-pager__dots">
          {Array.from({ length: PAGE_COUNT }, (_, i) => (
            <li key={i}>
              <button type="button" className="journey-pager__dot"
                aria-label={`Page ${i + 1} of ${PAGE_COUNT}`}
                aria-current={i === page ? 'page' : undefined}
                onClick={() => setPage(i)} />
            </li>
          ))}
        </ol>

        <button type="button" className="journey-pager__arrow"
          aria-label="Next page" aria-disabled={isLast} onClick={goNext}>›</button>
      </nav>

      <JourneyDialog entry={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

export default Journey