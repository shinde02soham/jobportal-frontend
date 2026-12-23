function Select({ value, onChange, error, disabled, children }) {
    return (
        <div>
            <select
                value={value}
                onChange={onChange}
                disabled={disabled}
            >
                {children}
            </select>

            {error && <p>{error}</p>}
        </div>
    );
}

export default Select;