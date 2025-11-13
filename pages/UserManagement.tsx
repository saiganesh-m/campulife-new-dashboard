
import React, { useState, useMemo } from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import DataTable, { Column } from '../components/common/DataTable';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { MOCK_USERS } from '../data/mockData';
import type { User, UserRole } from '../types';
import { UsersIcon } from '../components/Icons';

const UserManagement: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [users, setUsers] = useState<User[]>(MOCK_USERS);
    const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);

    // Filters state
    const [yearFilter, setYearFilter] = useState('All');
    const [roleFilter, setRoleFilter] = useState<UserRole | 'All'>('All');

    const statusBadge = (status: 'Active' | 'Inactive') => {
        const color = status === 'Active' ? 'green' : 'gray';
        return <Badge color={color}>{status}</Badge>;
    };
    
    const roleBadge = (role: UserRole) => {
        const colorMap: { [key in UserRole]: 'blue' | 'yellow' | 'green' | 'gray' } = {
            'Campus Admin': 'blue',
            'Club Admin': 'yellow',
            'Event Admin': 'yellow',
            'NSS Coordinator': 'yellow',
            'Faculty': 'green',
            'Student': 'gray',
            'Alumni': 'gray'
        };
        return <Badge color={colorMap[role]}>{role}</Badge>;
    };

    const filteredUsers = useMemo(() => {
        return users.filter(user => {
            const yearMatch = yearFilter === 'All' || user.year?.toString() === yearFilter;
            const roleMatch = roleFilter === 'All' || user.role === roleFilter;
            return yearMatch && roleMatch;
        });
    }, [users, yearFilter, roleFilter]);

    const handleMakeAlumni = () => {
        if (selectedUserIds.length === 0) {
            alert("Please select students to graduate.");
            return;
        }
        if (window.confirm(`Are you sure you want to mark ${selectedUserIds.length} selected user(s) as Alumni? This action cannot be undone.`)) {
             setUsers(prevUsers =>
                prevUsers.map(user =>
                    selectedUserIds.includes(user.id)
                        ? { ...user, role: 'Alumni', year: 'N/A', status: 'Inactive' }
                        : user
                )
            );
            setSelectedUserIds([]); // Clear selection
        }
    };
    
    const columns: Column<User>[] = [
        {
            header: 'Name',
            accessor: (user) => (
                <div className="flex items-center">
                    <img className="h-8 w-8 rounded-full object-cover mr-3" src={user.avatarUrl} alt={user.name} />
                    <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.email}</div>
                    </div>
                </div>
            ),
        },
        { header: 'Role', accessor: (user) => roleBadge(user.role) },
        { header: 'Department', accessor: 'department' },
        { header: 'Year', accessor: 'year' },
        { header: 'Status', accessor: (user) => statusBadge(user.status) },
        {
            header: 'Actions',
            accessor: () => (
                <div className="flex space-x-2">
                    <Button variant="secondary" onClick={() => alert('Edit action')} className="!px-2 !py-1 text-xs">Edit</Button>
                </div>
            )
        }
    ];

    return (
        <div>
            <PageHeader title="User Management">
                <Button onClick={() => setIsModalOpen(true)}>
                    <UsersIcon className="h-4 w-4 mr-2" />
                    Add New User
                </Button>
            </PageHeader>
            
            {/* Filters and Bulk Actions Bar */}
            <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                    <select onChange={(e) => setYearFilter(e.target.value)} value={yearFilter} className="text-sm border-gray-300 rounded-md shadow-sm focus:border-brand-primary focus:ring-brand-primary">
                        <option value="All">All Years</option>
                        <option value="1">1st Year</option>
                        <option value="2">2nd Year</option>
                        <option value="3">3rd Year</option>
                        <option value="4">4th Year</option>
                    </select>
                    <select onChange={(e) => setRoleFilter(e.target.value as UserRole | 'All')} value={roleFilter} className="text-sm border-gray-300 rounded-md shadow-sm focus:border-brand-primary focus:ring-brand-primary">
                        <option value="All">All Roles</option>
                        <option value="Student">Student</option>
                        <option value="Faculty">Faculty</option>
                        <option value="Campus Admin">Campus Admin</option>
                        <option value="Club Admin">Club Admin</option>
                        <option value="Event Admin">Event Admin</option>
                        <option value="NSS Coordinator">NSS Coordinator</option>
                         <option value="Alumni">Alumni</option>
                    </select>
                </div>
                 <div>
                    {selectedUserIds.length > 0 && (
                        <Button variant="secondary" onClick={handleMakeAlumni}>
                           🎓 Make {selectedUserIds.length} user(s) Alumni
                        </Button>
                    )}
                </div>
            </div>

            <DataTable columns={columns} data={filteredUsers} selectable={true} selectedIds={selectedUserIds} onSelectionChange={setSelectedUserIds} />

            <Modal title="Create New User" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <form className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" placeholder="e.g., John Doe" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" placeholder="e.g., john.doe@example.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm">
                            <option>Student</option>
                            <option>Faculty</option>
                            <option>Club Admin</option>
                            <option>Event Admin</option>
                            <option>NSS Coordinator</option>
                            <option>Campus Admin</option>
                        </select>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" onClick={(e) => { e.preventDefault(); setIsModalOpen(false); }}>Create User</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default UserManagement;
