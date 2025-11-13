
import React from 'react';

export interface StatCardData {
    title: string;
    value: string;
    change: string;
    changeType: 'increase' | 'decrease';
    icon: React.ElementType;
}

export interface EventChartData {
    month: string;
    events: number;
}

export interface NssChartData {
    department: string;
    hours: number;
}

export interface ActivityItem {
    id: number;
    user: {
        name: string;
        avatarUrl: string;
    };
    action: string;
    target: string;
    timestamp: string;
}

export type UserRole = 'Campus Admin' | 'Club Admin' | 'Event Admin' | 'NSS Coordinator' | 'Faculty' | 'Student' | 'Alumni';
export type UserStatus = 'Active' | 'Inactive';

export interface User {
    id: number;
    name: string;
    email: string;
    avatarUrl: string;
    role: UserRole;
    department: 'CSE' | 'ECE' | 'MECH' | 'CIVIL' | 'IT' | 'EEE';
    year: number | 'N/A';
    status: UserStatus;
}

export type ClubStatus = 'Active' | 'Pending Approval';

export interface Club {
    id: number;
    name: string;
    admin: string;
    faculty: string;
    members: number;
    status: ClubStatus;
}

export type EventStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface Event {
    id: number;
    name: string;
    club: string;
    date: string;
    participants: number;
    status: EventStatus;
}

export type NssLogStatus = 'Approved' | 'Pending' | 'Rejected';

export interface NssLog {
    id: number;
    studentName: string;
    eventName: string;
    hours: number;
    date: string;
    status: NssLogStatus;
    submittedBy: string;
}

export interface Announcement {
    id: number;
    title: string;
    author: string;
    date: string;
    target: string;
    content: string;
}
