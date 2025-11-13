
import React from 'react';
import type { ActivityItem } from '../types';

interface RecentActivityProps {
    items: ActivityItem[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ items }) => {
    return (
        <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
            <ul className="space-y-4">
                {items.map(item => (
                    <li key={item.id} className="flex items-start">
                        <img className="h-10 w-10 rounded-full object-cover mr-3" src={item.user.avatarUrl} alt={`${item.user.name}'s avatar`} />
                        <div className="flex-1">
                            <p className="text-sm text-gray-800">
                                <span className="font-semibold">{item.user.name}</span>
                                <span className="text-light-text"> {item.action} </span>
                                <span className="font-medium text-brand-primary">{item.target}</span>
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">{item.timestamp}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RecentActivity;
