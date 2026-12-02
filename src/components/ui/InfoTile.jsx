import IconBox from './IconBox'

export default function InfoTile({ icon, label, value, aside }) {

    return (
        <div className="glass d-flex align-items-center gap-3 px-3 py-3">
            {icon && <IconBox size={36}>{icon}</IconBox>}

            <div className="d-flex flex-column flex-grow-1">
                <span className="label label-sm c-text">{label}</span>
                <span className="body-md c-text" style={{ fontWeight: 600 }}>{value}</span>
            </div>

            {aside}
        </div>
    )
}
