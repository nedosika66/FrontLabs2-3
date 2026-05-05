import { useCallback, useState } from 'react';

const TwoStepDeleteButton = ({
    busy,
    disabled,
    onConfirm,
}) => {
    const [armed, setArmed] = useState(false);

    const handleClick = useCallback(async () => {
        if (!armed) {
            setArmed(true);
            return;
        }
        await onConfirm();
        setArmed(false);
    }, [armed, onConfirm]);

    const label = armed ? 'Confirm delete' : 'Delete';

    return (
        <button
            disabled={disabled || busy}
            onBlur={() => setArmed(false)}
            onClick={handleClick}
            type="button"
        >
            {busy ? 'Deleting…' : label}
        </button>
    );
};

export default TwoStepDeleteButton;
