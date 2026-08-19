import { ReactNode } from 'react';
import './Button.css';

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    type = 'button',
    fullWidth = false
}) {
    return (
        <button
            type={type}
            className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${className}`}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
