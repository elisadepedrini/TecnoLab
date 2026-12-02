export default function FormField({
    id,
    label,
    as = 'input',
    type = 'text',
    required = false,
    error,
    className = '',
    ...rest
}) {
    const Field = as;
    const errorId = `${id}-error`;

    return (
        <div className={`d-flex flex-column ${className}`}>
            <label htmlFor={id} className="label label-sm c-text-p mb-2">
                {label}{required && <span aria-hidden="true"> *</span>}
            </label>
            <Field
                id={id}
                name={id}
                type={as === 'input' ? type : undefined}
                required={required}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`form-field body-sm ${error ? 'has-error' : ''}`}
                {...rest}
            />
            {error && (
                <span id={errorId} className="body-xs mt-1" style={{ color: 'var(--rose)' }}>{error}</span>
            )}
        </div>
    )
}
