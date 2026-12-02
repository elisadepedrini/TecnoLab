import IconBox from './IconBox'

export default function FeatureCard({ icon, iconColor = 'var(--volt)', title, description }) {

    return (
        <article className="bg-carbon2 h-100 p-4" style={{ borderRadius: 'var(--radius-card)' }}>
            <IconBox color={iconColor} size={44} className="mb-4">{icon}</IconBox>
            <h3 className="headline-sm c-text mb-2">{title}</h3>
            <p className="body-sm c-text-p mb-0" style={{ lineHeight: 1.6 }}>{description}</p>
        </article>
    )
}
