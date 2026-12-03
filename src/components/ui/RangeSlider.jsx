const STEPS = 1000;

/*
 * Slider a due tratti: la prima metà della barra copre min → mid,
 * la seconda mid → max (così "mid" sta sempre al centro, come nel design).
 */
function toValue(position, min, mid, max, step) {
    const half = STEPS / 2;
    const raw = position <= half
        ? min + (position / half) * (mid - min)
        : mid + ((position - half) / half) * (max - mid);
    return Math.round(raw / step) * step;
}

function toPosition(value, min, mid, max) {
    const half = STEPS / 2;
    return value <= mid
        ? ((value - min) / (mid - min)) * half
        : half + ((value - mid) / (max - mid)) * half;
}

export default function RangeSlider({ id, value, onChange, min, mid, max, step = 5, marks = [], valueText }) {
    const position = toPosition(value, min, mid, max);
    const fill = (position / STEPS) * 100;

    return (
        <div>
            <input
                id={id}
                type="range"
                className="range-slider w-100"
                min={0}
                max={STEPS}
                value={position}
                onChange={(e) => onChange(toValue(Number(e.target.value), min, mid, max, step))}
                aria-valuetext={valueText}
                style={{ '--fill': `${fill}%` }}
            />
            {marks.length > 0 && (
                <div className="d-flex justify-content-between body-xs c-text-p mt-2">
                    {marks.map(mark => {
                        const { label, detail } = typeof mark === 'string' ? { label: mark } : mark;
                        return (
                            <span key={label}>
                                {label}
                                {detail && <span className="d-none d-md-inline"> {detail}</span>}
                            </span>
                        );
                    })}
                </div>
            )}
        </div>
    )
}
