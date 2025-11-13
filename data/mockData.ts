
import type { User, Club, Event, NssLog, Announcement } from '../types';

export const MOCK_USERS: User[] = [
    { id: 1, name: "Priya Sharma", email: "priya.sharma@example.com", avatarUrl: "https://picsum.photos/seed/user1/40/40", role: "Campus Admin", department: "CSE", year: 4, status: "Active" },
    { id: 2, name: "Rajesh Kumar", email: "rajesh.kumar@example.com", avatarUrl: "https://picsum.photos/seed/user2/40/40", role: "Club Admin", department: "ECE", year: 3, status: "Active" },
    { id: 3, name: "Anita Desai", email: "anita.desai@example.com", avatarUrl: "https://picsum.photos/seed/user3/40/40", role: "NSS Coordinator", department: "MECH", year: 2, status: "Active" },
    { id: 4, name: "Vikram Singh", email: "vikram.singh@example.com", avatarUrl: "https://picsum.photos/seed/user4/40/40", role: "Student", department: "CIVIL", year: 1, status: "Active" },
    { id: 5, name: "Sunita Reddy", email: "sunita.reddy@example.com", avatarUrl: "https://picsum.photos/seed/user5/40/40", role: "Faculty", department: "IT", year: 4, status: "Active" },
    { id: 6, name: "Arjun Mehta", email: "arjun.mehta@example.com", avatarUrl: "https://picsum.photos/seed/user6/40/40", role: "Student", department: "EEE", year: 2, status: "Inactive" },
    { id: 7, name: "Kavita Rao", email: "kavita.rao@example.com", avatarUrl: "https://picsum.photos/seed/user7/40/40", role: "Student", department: "CSE", year: 4, status: "Active" },
    { id: 8, name: "Manish Gupta", email: "manish.gupta@example.com", avatarUrl: "https://picsum.photos/seed/user8/40/40", role: "Student", department: "MECH", year: 4, status: "Active" },
    { id: 9, name: "Sneha Patil", email: "sneha.patil@example.com", avatarUrl: "https://picsum.photos/seed/user9/40/40", role: "Student", department: "ECE", year: 3, status: "Active" },
    { id: 10, name: "Rohan Verma", email: "rohan.verma@example.com", avatarUrl: "https://picsum.photos/seed/user10/40/40", role: "Event Admin", department: "IT", year: 3, status: "Active" },
];

export const MOCK_CLUBS: Club[] = [
    { id: 1, name: "AI Enthusiasts", admin: "Rajesh Kumar", faculty: "Dr. Verma", members: 120, status: "Active" },
    { id: 2, name: "Robotics Club", admin: "Meera Iyer", faculty: "Prof. Singh", members: 85, status: "Active" },
    { id: 3, name: "Literary Society", admin: "Karan Malhotra", faculty: "Dr. Bose", members: 210, status: "Active" },
    { id: 4, name: "E-Sports Guild", admin: "Zara Khan", faculty: "Prof. Dave", members: 150, status: "Pending Approval" },
];

export const MOCK_EVENTS: Event[] = [
    { id: 1, name: "Tech Fest 2024", club: "AI Enthusiasts", date: "2024-10-15", participants: 500, status: "Upcoming" },
    { id: 2, name: "Annual Hackathon", club: "Robotics Club", date: "2024-09-22", participants: 350, status: "Upcoming" },
    { id: 3, name: "Poetry Slam", club: "Literary Society", date: "2024-08-05", participants: 120, status: "Completed" },
    { id: 4, name: "Gaming Tournament", club: "E-Sports Guild", date: "2024-07-20", participants: 200, status: "Cancelled" },
];

export const MOCK_NSS_LOGS: NssLog[] = [
    { id: 1, studentName: "Anita Desai", eventName: "Tree Plantation Drive", hours: 5, date: "2024-08-10", status: "Approved", submittedBy: "Self" },
    { id: 2, studentName: "Vikram Singh", eventName: "Blood Donation Camp", hours: 3, date: "2024-08-11", status: "Pending", submittedBy: "Self" },
    { id: 3, studentName: "Priya Sharma", eventName: "Beach Cleanup", hours: 4, date: "2024-07-25", status: "Approved", submittedBy: "Coordinator" },
    { id: 4, studentName: "Arjun Mehta", eventName: "Orphanage Visit", hours: 6, date: "2024-08-12", status: "Rejected", submittedBy: "Self" },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
    { id: 1, title: "Mid-term Exam Schedule", author: "Campus Admin", date: "2024-08-15", target: "All Students", content: "The schedule for the upcoming mid-term examinations has been published on the notice board." },
    { id: 2, title: "Guest Lecture on AI", author: "Rajesh Kumar", date: "2024-08-14", target: "AI Enthusiasts", content: "We are excited to announce a guest lecture by Dr. Emily Carter on the future of AI." },
    { id: 3, title: "NSS Volunteer Enrollment", author: "Anita Desai", date: "2024-08-12", target: "All Students", content: "Enrollment for the new academic year's NSS activities is now open." },
];
