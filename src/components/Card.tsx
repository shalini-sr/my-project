import type { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

const Card = ({ children, className = '', hoverEffect = true }: CardProps) => {
    return (
        <div
            className={`bg-white rounded-xl overflow-hidden border border-gray-100 ${hoverEffect ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : 'shadow-sm'
                } ${className}`}
        >
            {children}
        </div>
    );
};

export default Card;
