export default function Button({children, variant = 'circuit'}) {

    const variants = {
        circuit: 'btn rounded-1 bg-circuit body-sm border-0 px-4 py-2',
        dark: 'btn rounded-1 bg-carbon1 c-text body-sm border-0 px-4 py-2',
        rose: 'btn rounded-1 bg-rose body-sm border-0 px-4 py-2'
    }

    return(
        <>
        <button className= {variants[variant]} style={{fontWeight: '600'}}>
            {children}
        </button>
        </>
    )
}