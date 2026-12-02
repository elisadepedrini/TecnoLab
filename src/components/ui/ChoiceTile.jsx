export default function ChoiceTile({ name, value, icon, iconColor = 'var(--volt)', title, subtitle, selected, onSelect }) {

    return (
        <label className={`choice-tile d-flex flex-column gap-1 h-100 px-3 py-3 ${selected ? 'is-selected' : ''}`}>
            <input
                type="radio"
                className="visually-hidden"
                name={name}
                value={value}
                checked={selected}
                onChange={() => onSelect(value)}
            />
            <span style={{ color: iconColor }}>{icon}</span>
            <span className="label label-sm c-text mt-1 text-break">{title}</span>
            <span className="body-xs c-text-p">{subtitle}</span>
        </label>
    )
}
