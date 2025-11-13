
import React from 'react';
import StatCard from './StatCard';
import ChartCard from './ChartCard';
import QuickActions from './QuickActions';
import RecentActivity from './RecentActivity';
import type { StatCardData, EventChartData, NssChartData, ActivityItem } from '../types';
import { UsersIcon, ClubsIcon, EventsIcon, NssIcon } from './Icons';

const MOCK_STATS: StatCardData[] = [
    { title: "Total Students", value: "12,546", change: "+12.5%", changeType: 'increase', icon: UsersIcon },
    { title: "Active Clubs", value: "88", change: "+2", changeType: 'increase', icon: ClubsIcon },
    { title: "Upcoming Events", value: "14", change: "-3", changeType: 'decrease', icon: EventsIcon },
    { title: "NSS Hours Logged", value: "2,453", change: "+150", changeType: 'increase', icon: NssIcon },
];

// FIX: Export MOCK_EVENT_DATA to be used in other components.
export const MOCK_EVENT_DATA: EventChartData[] = [
    { month: 'Jan', events: 65 }, { month: 'Feb', events: 59 }, { month: 'Mar', events: 80 },
    { month: 'Apr', events: 81 }, { month: 'May', events: 56 }, { month: 'Jun', events: 55 },
    { month: 'Jul', events: 40 }, { month: 'Aug', events: 52 }, { month: 'Sep', events: 78 },
];

// FIX: Export MOCK_NSS_DATA to be used in other components.
export const MOCK_NSS_DATA: NssChartData[] = [
    { department: 'CSE', hours: 400 }, { department: 'ECE', hours: 300 }, { department: 'MECH', hours: 200 },
    { department: 'CIVIL', hours: 278 }, { department: 'IT', hours: 189 }, { department: 'EEE', hours: 239 },
];

const MOCK_ACTIVITY: ActivityItem[] = [
    { id: 1, user: { name: "Priya Sharma", avatarUrl: "https://picsum.photos/seed/user1/40/40" }, action: "approved an event:", target: "Tech Fest 2024", timestamp: "2m ago" },
    { id: 2, user: { name: "Admin", avatarUrl: "https://picsum.photos/seed/admin/40/40" }, action: "uploaded student data for", target: "CSE 2nd Year", timestamp: "1h ago" },
    { id: 3, user: { name: "Rajesh Kumar", avatarUrl: "https://picsum.photos/seed/user2/40/40" }, action: "created a new club:", target: "AI Enthusiasts", timestamp: "3h ago" },
    { id: 4, user: { name: "Anita Desai", avatarUrl: "https://picsum.photos/seed/user3/40/40" }, action: "logged NSS hours for", target: "Tree Plantation Drive", timestamp: "5h ago" },
    { id: 5, user: { name: "Vikram Singh", avatarUrl: "https://picsum.photos/seed/user4/40/40" }, action: "sent an announcement to", target: "All Students", timestamp: "1d ago" },
];


const Dashboard: React.FC = () => {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                {MOCK_STATS.map(stat => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <ChartCard 
                        title="Event Trends" 
                        data={MOCK_EVENT_DATA} 
                        type="line"
                    />
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                     <ChartCard 
                        title="NSS Hours by Department" 
                        data={MOCK_NSS_DATA} 
                        type="bar"
                    />
                </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
                    <QuickActions />
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <RecentActivity items={MOCK_ACTIVITY} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;