
import React from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import ChartCard from '../components/ChartCard';
import { MOCK_EVENT_DATA, MOCK_NSS_DATA } from '../components/Dashboard'; // Re-using dashboard mock data for demo
import { ReportsIcon } from '../components/Icons';

const Reports: React.FC = () => {
    return (
        <div>
            <PageHeader title="Reports & Analytics">
                <Button onClick={() => alert('Exporting all data...')}>
                    <ReportsIcon className="h-4 w-4 mr-2" />
                    Export All Reports (PDF)
                </Button>
            </PageHeader>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <ChartCard 
                        title="Event Participation Trends" 
                        data={MOCK_EVENT_DATA} 
                        type="line"
                    />
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                     <ChartCard 
                        title="NSS Hours Contribution by Department" 
                        data={MOCK_NSS_DATA} 
                        type="bar"
                    />
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Club Performance Summary</h3>
                <p className="text-sm text-gray-600">
                    Detailed club performance data will be displayed here in a comprehensive table, including metrics like number of events organized, average member participation rate, and total NSS hours contributed.
                </p>
                {/* Placeholder for a detailed club performance data table */}
            </div>
        </div>
    );
};

export default Reports;
