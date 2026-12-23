import { useEffect, useRef } from 'react'
import type { JourneyEntry } from '../../../data/journey'
import './JourneyDialog.scss'

type Props = {
  entry: JourneyEntry | null
  onClose: () => void
}

const JourneyDialog = ({ entry, onClose }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (entry && !dialog.open) dialog.showModal()
    if (!entry && dialog.open) dialog.close()
  }, [entry])

  const handleClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      className="journey-dialog"
      aria-labelledby="journey-dialog-title"
      onClose={onClose} 
      onClick={handleClick}
    >
      {entry && (
        <div className="journey-dialog__body">
          <button
            type="button"
            className="journey-dialog__close"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>

          <h3 id="journey-dialog-title" className="journey-dialog__title">{entry.title}</h3>

          {entry.image && (
            <img className="journey-dialog__image" src={entry.image} alt={entry.imageAlt ?? ''} />
          )}

          <p>{entry.summary}</p>

          <List heading="Achievements" items={entry.achievements} />
          <List heading="Projects" items={entry.projects} />
          <List heading="Courses" items={entry.courses} />

          {entry.link && (
            <a className="journey-dialog__link" href={entry.link} target="_blank" rel="noopener noreferrer">
              Learn more
            </a>
          )}
        </div>
      )}
    </dialog>
  )
}

const List = ({ heading, items }: { heading: string; items?: string[] }) =>
  items && items.length > 0 ? (
    <>
      <h4 className="journey-dialog__subheading">{heading}</h4>
      <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </>
  ) : null

export default JourneyDialog