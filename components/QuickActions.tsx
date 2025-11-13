
import React from 'react';
import { UsersIcon, ClubsIcon, EventsIcon } from './Icons';

const ActionButton = ({ icon: Icon, text }: { icon: React.ElementType, text: string }) => (
    <button className="w-full flex items-center text-left p-3 bg-brand-light text-brand-primary rounded-lg hover:bg-indigo-200 transition-colors duration-200">
        <Icon className="h-5 w-5 mr-3" />
        <span className="font-medium text-sm">{text}</span>
    </button>
);

const QuickActions: React.FC = () => {
    return (
        <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
                <ActionButton icon={UsersIcon} text="Upload Student Excel" />
                <ActionButton icon={ClubsIcon} text="Create New Club" />
                <ActionButton icon={EventsIcon} text="Create New Event" />
            </div>
        </div>
    );
};

export default QuickActions;
