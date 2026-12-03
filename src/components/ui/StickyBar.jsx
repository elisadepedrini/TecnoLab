/*
 * Barra fissa in fondo allo schermo, solo su telefono e tablet (sparisce da 992px).
 * Quando non è visibile è anche "inert": non riceve il focus e i lettori di schermo la ignorano.
 */
export default function StickyBar({ visible, label, children }) {

    return (
        <div
            className={`sticky-bar d-lg-none ${visible ? 'is-visible' : ''}`}
            role="region"
            aria-label={label}
            inert={!visible}
        >
            <div className="d-flex align-items-center justify-content-between gap-3">
                {children}
            </div>
        </div>
    )
}
