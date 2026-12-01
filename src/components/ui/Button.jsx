export default function Button({
    children,
    variant = 'circuit',
    size = 'md',
    href,
    className = '',
    ...rest
}) {

    const variants = {
        circuit: 'bg-circuit',
        dark: 'bg-badge2 c-text',
        rose: 'bg-rose'
    }

    const sizes = {
        md: 'body-sm px-5 py-3',
        sm: 'label label-sm px-3 py-2'
    }

    const classes = `btn rounded-1 border-0 ${variants[variant]} ${sizes[size]} ${className}`;
    const style = { fontWeight: '600' };

    if (href) {
        return (
            <a href={href} className={classes} style={style} {...rest}>
                {children}
            </a>
        )
    }

    return (
        <button type="button" className={classes} style={style} {...rest}>
            {children}
        </button>
    )
}
