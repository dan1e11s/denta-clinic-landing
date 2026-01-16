import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({
    children,
    variant = 'primary',
    className,
    href,
    onClick,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/30 hover:shadow-primary/50 focus:ring-primary',
        secondary: 'bg-secondary text-white hover:bg-secondary-dark shadow-lg shadow-secondary/30 hover:shadow-secondary/50 focus:ring-secondary',
        outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
        ghost: 'bg-transparent text-slate-600 hover:text-primary hover:bg-slate-100',
    };

    const combinedClasses = twMerge(clsx(baseStyles, variants[variant], className));

    if (href) {
        return (
            <a href={href} className={combinedClasses} {...props}>
                {children}
            </a>
        );
    }

    return (
        <button onClick={onClick} className={combinedClasses} {...props}>
            {children}
        </button>
    );
};

export default Button;
