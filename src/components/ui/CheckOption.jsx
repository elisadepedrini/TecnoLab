export default function CheckOption({ label, checked, onChange }) {

    return (
        <label className="check-option d-flex align-items-center gap-3 h-100 px-3 py-2">
            <input
                type="checkbox"
                className="visually-hidden"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
            />
            <span className="check-option-box flex-shrink-0" aria-hidden="true" />
            <span className="body-sm c-text">{label}</span>
        </label>
    )
}
