
function Input({ value, onChange, error, disabled, type = "text" }) {
    return (
        <div>
            <input
                type={type}
                value={value}
                onChange={onChange}
                disabled={disabled}
            />

            {error && <p>{error}</p>}
        </div>
    );
}

export default Input;