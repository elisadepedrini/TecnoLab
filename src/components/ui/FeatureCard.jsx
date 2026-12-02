export default function FeatureCard({ icon, iconColor = 'var(--volt)', title, description }) {

    return (
        <article className="bg-carbon2 h-100 p-4" style={{ borderRadius: 'var(--radius-card)' }}>
            <span
                className="d-inline-flex align-items-center justify-content-center bg-badge2 mb-4"
                style={{ width: 44, height: 44, borderRadius: 'var(--radius)', color: iconColor }}
                aria-hidden="true"
            >
                {icon}
            </span>
            <h3 className="headline-sm c-text mb-2">{title}</h3>
            <p className="body-sm c-text-p mb-0" style={{ lineHeight: 1.6 }}>{description}</p>
        </article>
    )
}
