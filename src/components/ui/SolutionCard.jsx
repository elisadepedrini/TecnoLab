const titleSizes = {
    md: 'headline-md',
    sm: 'headline-sm',
}

export default function SolutionCard({
    id,
    image,
    imageAlt = '',
    badge,
    title,
    titleSize = 'md',
    description,
    children,
}) {

    return (
        <article
            id={id}
            className="bg-carbon2 h-100 d-flex flex-column overflow-hidden"
            style={{ borderRadius: 'var(--radius-card)' }}
        >
            <div className="position-relative flex-shrink-0" style={{ height: '15rem' }}>
                <img
                    src={image}
                    alt={imageAlt}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover' }}
                />
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{ background: 'linear-gradient(to bottom, transparent 55%, var(--carbon-2) 100%)' }}
                />
                {badge && (
                    <div className="position-absolute top-0 start-0 p-3">{badge}</div>
                )}
            </div>

            <div className="d-flex flex-column flex-grow-1 justify-content-end px-4 pb-4 pt-3">
                <h3 className={`${titleSizes[titleSize]} c-text mb-2`}>{title}</h3>
                <p className="body-sm c-text-p mb-3">{description}</p>
                {children}
            </div>
        </article>
    )
}
