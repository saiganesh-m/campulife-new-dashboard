
import React, { useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import DataTable, { Column } from '../components/common/DataTable';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { MOCK_EVENTS } from '../data/mockData';
import type { Event } from '../types';
import { EventsIcon } from '../components/Icons';

const Events: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const statusBadge = (status: 'Upcoming' | 'Completed' | 'Cancelled') => {
        const colorMap = {
            'Upcoming': 'blue',
            'Completed': 'green',
            'Cancelled': 'red'
        };
        return <Badge color={colorMap[status] as 'blue' | 'green' | 'red'}>{status}</Badge>;
    };

    const columns: Column<Event>[] = [
        { header: 'Event Name', accessor: 'name' },
        { header: 'Organizing Club', accessor: 'club' },
        { header: 'Date', accessor: 'date' },
        { header: 'Participants', accessor: 'participants' },
        { header: 'Status', accessor: (event) => statusBadge(event.status) },
        {
            header: 'Actions',
            accessor: () => (
                 <div className="flex space-x-2">
                    <Button variant="secondary" onClick={() => alert('View Details')} className="!px-2 !py-1 text-xs">Details</Button>
                </div>
            )
        }
    ];

    return (
        <div>
            <PageHeader title="Events Management">
                <Button onClick={() => setIsModalOpen(true)}>
                    <EventsIcon className="h-4 w-4 mr-2" />
                    Create New Event
                </Button>
            </PageHeader>
            <DataTable columns={columns} data={MOCK_EVENTS} />

            <Modal title="Create New Event" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <form className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Event Title</label>
                        <input type="text" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Organizing Club</label>
                         <select className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md">
                            <option>AI Enthusiasts</option>
                            <option>Robotics Club</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Event Date & Time</label>
                        <input type="datetime-local" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Event Poster</label>
                        <input type="file" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-light file:text-brand-primary hover:file:bg-indigo-200"/>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" onClick={(e) => { e.preventDefault(); setIsModalOpen(false); }}>Create Event</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Events;
