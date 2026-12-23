function Textarea({ value, onChange, error, disabled }) {
    return (
        <div>
            <textarea
                value={value}
                onChange={onChange}
                disabled={disabled}
            />

            {error && <p>{error}</p>}
        </div>
    );
}

export default Textarea;