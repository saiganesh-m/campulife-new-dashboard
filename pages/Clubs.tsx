
import React, { useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import DataTable, { Column } from '../components/common/DataTable';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { MOCK_CLUBS } from '../data/mockData';
import type { Club } from '../types';
import { ClubsIcon } from '../components/Icons';

const Clubs: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const statusBadge = (status: 'Active' | 'Pending Approval') => {
        const color = status === 'Active' ? 'green' : 'yellow';
        return <Badge color={color}>{status}</Badge>;
    };

    const columns: Column<Club>[] = [
        { header: 'Club Name', accessor: 'name' },
        { header: 'Club Admin', accessor: 'admin' },
        { header: 'Faculty-in-charge', accessor: 'faculty' },
        { header: 'Members', accessor: 'members' },
        { header: 'Status', accessor: (club) => statusBadge(club.status) },
        {
            header: 'Actions',
            accessor: () => (
                 <div className="flex space-x-2">
                    <Button variant="secondary" onClick={() => alert('Edit action')} className="!px-2 !py-1 text-xs">Manage</Button>
                </div>
            )
        }
    ];

    return (
        <div>
            <PageHeader title="Clubs & Societies">
                <Button onClick={() => setIsModalOpen(true)}>
                    <ClubsIcon className="h-4 w-4 mr-2" />
                    Create New Club
                </Button>
            </PageHeader>
            <DataTable columns={columns} data={MOCK_CLUBS} />
            
             <Modal title="Create New Club" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <form className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Club Name</label>
                        <input type="text" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="e.g., Robotics Club" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Assign Club Admin (Student)</label>
                        <input type="text" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Search student by name or ID" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Assign Faculty-in-charge</label>
                        <input type="text" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Search faculty by name" />
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" onClick={(e) => { e.preventDefault(); setIsModalOpen(false); }}>Create Club</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Clubs;
