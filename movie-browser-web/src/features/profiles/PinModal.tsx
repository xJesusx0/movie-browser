import { useState, useRef, useEffect } from 'react';
import classes from './PinModal.module.css';

interface PinModalProps {
    username: string;
    onValidate: (pin: string) => Promise<boolean>;
    onCancel: () => void;
}

export default function PinModal({ username, onValidate, onCancel }: PinModalProps) {
    const [pin, setPin] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, '').slice(0, 4);
        setPin(value);
        setError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (pin.length !== 4) return;

        setLoading(true);
        setError(null);

        try {
            const isValid = await onValidate(pin);
            if (!isValid) {
                setError('Incorrect PIN. Please try again.');
                setPin('');
                inputRef.current?.focus();
            }
        } catch {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            onCancel();
        }
    };

    return (
        <div className={classes.overlay} onKeyDown={handleKeyDown}>
            <div className={classes.modal}>
                <button className={classes.closeBtn} onClick={onCancel} aria-label="Close">
                    ✕
                </button>

                <div className={classes.header}>
                    <svg className={classes.lockIcon} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/>
                    </svg>
                    <h2 className={classes.title}>Profile Locked</h2>
                </div>

                <p className={classes.subtitle}>
                    Enter PIN for <span className={classes.username}>{username}</span>
                </p>

                <form onSubmit={handleSubmit} className={classes.form}>
                    <div className={classes.pinInput}>
                        <input
                            ref={inputRef}
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            pattern="[0-9]*"
                            value={pin}
                            onChange={handlePinChange}
                            className={`${classes.pinField} ${error ? classes.error : ''}`}
                            placeholder="••••"
                            aria-label="Enter 4-digit PIN"
                            disabled={loading}
                        />
                    </div>

                    {error && <div className={classes.errorMsg}>{error}</div>}

                    <div className={classes.actions}>
                        <button
                            type="button"
                            className={classes.cancelBtn}
                            onClick={onCancel}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={classes.submitBtn}
                            disabled={pin.length !== 4 || loading}
                        >
                            {loading ? 'Validating...' : 'Enter'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
