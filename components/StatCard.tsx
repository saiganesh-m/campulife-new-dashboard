
import React from 'react';
import type { StatCardData } from '../types';

const StatCard: React.FC<StatCardData> = ({ title, value, change, changeType, icon: Icon }) => {
    const isIncrease = changeType === 'increase';
    const changeColor = isIncrease ? 'text-status-green' : 'text-status-red';
    const iconColor = isIncrease ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600';

    return (
        <div className="bg-white p-5 rounded-lg shadow-md flex items-center justify-between transition-transform transform hover:-translate-y-1">
            <div>
                <p className="text-sm font-medium text-light-text">{title}</p>
                <p className="text-3xl font-bold text-gray-800">{value}</p>
                <div className="text-xs flex items-center mt-1">
                    <span className={`${changeColor} font-semibold`}>{change}</span>
                    <span className="text-light-text ml-1">vs last month</span>
                </div>
            </div>
            <div className={`p-3 rounded-full ${iconColor}`}>
                <Icon className="h-6 w-6" />
            </div>
        </div>
    );
};

export default StatCard;
