
import React from 'react';
import { ResponsiveContainer, BarChart, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar, Line } from 'recharts';
import type { EventChartData, NssChartData } from '../types';

interface ChartCardProps {
    title: string;
    data: EventChartData[] | NssChartData[];
    type: 'bar' | 'line';
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-2 border border-gray-200 rounded-md shadow-lg">
                <p className="label font-bold text-gray-800">{`${label}`}</p>
                <p className="intro text-brand-primary">{`${payload[0].name}: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};


const ChartCard: React.FC<ChartCardProps> = ({ title, data, type }) => {
    const renderChart = () => {
        if (type === 'line') {
            return (
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{fontSize: "14px"}}/>
                    <Line type="monotone" dataKey="events" stroke="#4F46E5" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
            );
        }
        if (type === 'bar') {
            return (
                <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="department" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{fontSize: "14px"}} />
                    <Bar dataKey="hours" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                </BarChart>
            );
        }
        return null;
    };

    return (
        <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    {renderChart()}
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ChartCard;
