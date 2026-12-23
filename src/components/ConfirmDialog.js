function ConfirmDialog({ message, onConfirm, onCancel }) {
    return (
        <div>
            <p>{message}</p>

            <button onClick={onConfirm}>
                Yes
            </button>

            <button onClick={onCancel}>
                No
            </button>
        </div>
    );
}

export default ConfirmDialog;