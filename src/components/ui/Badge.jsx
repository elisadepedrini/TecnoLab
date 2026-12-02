export default function Badge({
    children,
    bg = 'dark',
    color = 'var(--volt)',
    dot = false,
    pulse = false
}) {

const bgVariants = {
    dark: 'var(--bg-badge-2)',
    violet: 'var(--violet)',
    rose: 'var(--rose)'
}

    return (
        <span
        className="badge d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2"
        style={{backgroundColor: bgVariants[bg], color}}
        >
            {dot && (
                <span
                    className={pulse ? 'led-pulse' : undefined}
                    aria-hidden="true"
                    style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: 'currentColor',
                    }}
                />
            )}

            {children}
        </span>

    )
}