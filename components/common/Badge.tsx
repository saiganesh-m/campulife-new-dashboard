
import React from 'react';

interface BadgeProps {
    color: 'green' | 'blue' | 'yellow' | 'red' | 'gray';
    children: React.ReactNode;
}

const Badge: React.FC<BadgeProps> = ({ color, children }) => {
    const colorClasses = {
        green: 'bg-green-100 text-status-green',
        blue: 'bg-blue-100 text-blue-600',
        yellow: 'bg-yellow-100 text-yellow-600',
        red: 'bg-red-100 text-status-red',
        gray: 'bg-gray-100 text-gray-600'
    };
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[color]}`}>
            {children}
        </span>
    );
};

export default Badge;
