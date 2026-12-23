
import "./journeyItem.scss"
import { JourneyEntry } from "../../../data/journey";

type JourneyItemProps = {
    entry: JourneyEntry;
    onSelect: (entry: JourneyEntry) => void;
};

const JourneyItem = ({entry, onSelect}: JourneyItemProps) => {
    return (
        <li className={`journey-item${entry.current ? ' journey-item--current' : ''}`}>
            <button type="button" className="journey-item__button" onClick={() => onSelect(entry)}>
                {entry.current && <span className="journey-item__eyebrow">Current Year</span>}
                <span className="journey-item__title">{entry.title}</span>
            </button>
        </li>
)}; export default JourneyItem;