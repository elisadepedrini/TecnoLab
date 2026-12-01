export default function Button({children, variant = 'circuit'}) {

    const variants = {
        circuit: 'btn rounded-1 bg-circuit body-sm border-0 px-5 py-3',
        dark: 'btn rounded-1 bg-badge2 c-text body-sm border-0 px-5 py-3',
        rose: 'btn rounded-1 bg-rose body-sm border-0 px-5 py-3'
    }

    return(
        <>
        <button className= {variants[variant]} style={{fontWeight: '600'}}>
            {children}
        </button>
        </>
    )
}