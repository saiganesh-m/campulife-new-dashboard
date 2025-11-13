
import React from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import DataTable, { Column } from '../components/common/DataTable';
import Badge from '../components/common/Badge';
import { MOCK_NSS_LOGS } from '../data/mockData';
import type { NssLog } from '../types';
import { NssIcon } from '../components/Icons';

const NSS: React.FC = () => {

    const statusBadge = (status: 'Approved' | 'Pending' | 'Rejected') => {
        const colorMap = {
            'Approved': 'green',
            'Pending': 'yellow',
            'Rejected': 'red'
        };
        return <Badge color={colorMap[status] as 'green' | 'yellow' | 'red'}>{status}</Badge>;
    };

    const columns: Column<NssLog>[] = [
        { header: 'Student Name', accessor: 'studentName' },
        { header: 'Event / Activity', accessor: 'eventName' },
        { header: 'Hours', accessor: 'hours' },
        { header: 'Date', accessor: 'date' },
        { header: 'Status', accessor: (log) => statusBadge(log.status) },
        {
            header: 'Actions',
            accessor: (log) => (
                log.status === 'Pending' ? (
                 <div className="flex space-x-2">
                    <Button onClick={() => alert('Approve')} className="!px-2 !py-1 text-xs bg-green-500 hover:bg-green-600">Approve</Button>
                    <Button variant="danger" onClick={() => alert('Reject')} className="!px-2 !py-1 text-xs">Reject</Button>
                </div>
                ) : null
            )
        }
    ];

    return (
        <div>
            <PageHeader title="NSS / Volunteer Hours">
                 <Button onClick={() => alert('Log hours manually')}>
                    <NssIcon className="h-4 w-4 mr-2" />
                    Log Hours Manually
                </Button>
            </PageHeader>
            <DataTable columns={columns} data={MOCK_NSS_LOGS} />
        </div>
    );
};

export default NSS;
