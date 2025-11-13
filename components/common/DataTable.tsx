
import React from 'react';

export interface Column<T> {
    header: string;
    accessor: keyof T | ((item: T) => React.ReactNode);
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    selectable?: boolean;
    selectedIds?: number[];
    onSelectionChange?: (selectedIds: number[]) => void;
}

const DataTable = <T extends { id: number }>({ columns, data, selectable = false, selectedIds = [], onSelectionChange = () => {} }: DataTableProps<T>) => {
    
    const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked) {
            onSelectionChange(data.map(item => item.id));
        } else {
            onSelectionChange([]);
        }
    };

    const handleSelectRow = (id: number) => {
        const isSelected = selectedIds.includes(id);
        if (isSelected) {
            onSelectionChange(selectedIds.filter(selectedId => selectedId !== id));
        } else {
            onSelectionChange([...selectedIds, id]);
        }
    };

    const isAllSelected = data.length > 0 && selectedIds.length === data.length;

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {selectable && (
                                <th scope="col" className="px-6 py-3">
                                    <input 
                                        type="checkbox" 
                                        className="h-4 w-4 text-brand-primary border-gray-300 rounded focus:ring-brand-primary"
                                        checked={isAllSelected}
                                        onChange={handleSelectAll}
                                    />
                                </th>
                            )}
                            {columns.map((col, index) => (
                                <th key={index} scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map((item) => (
                            <tr key={item.id} className={`transition-colors duration-150 ${selectedIds.includes(item.id) ? 'bg-brand-light' : 'hover:bg-gray-50'}`}>
                                {selectable && (
                                    <td className="px-6 py-4">
                                         <input 
                                            type="checkbox" 
                                            className="h-4 w-4 text-brand-primary border-gray-300 rounded focus:ring-brand-primary"
                                            checked={selectedIds.includes(item.id)}
                                            onChange={() => handleSelectRow(item.id)}
                                        />
                                    </td>
                                )}
                                {columns.map((col, index) => (
                                    <td key={index} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                        {typeof col.accessor === 'function'
                                            ? col.accessor(item)
                                            : (item[col.accessor] as React.ReactNode)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {data.length === 0 && (
                    <div className="text-center py-10 text-gray-500">
                        <p>No data available.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DataTable;
