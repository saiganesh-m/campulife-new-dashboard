
import React from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import { MOCK_ANNOUNCEMENTS } from '../data/mockData';

const Announcements: React.FC = () => {
    return (
        <div>
            <PageHeader title="Announcements" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Announcement Form */}
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit">
                     <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">Create Announcement</h3>
                     <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input type="text" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Content</label>
                            <textarea rows={5} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"></textarea>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Target Audience</label>
                             <select className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md">
                                <option>All Students</option>
                                <option>CSE Department</option>
                                <option>ECE Department</option>
                                <option>AI Enthusiasts Club</option>
                            </select>
                        </div>
                        <div className="flex justify-end space-x-2 pt-2">
                            <Button variant="secondary" onClick={(e) => e.preventDefault()}>Schedule</Button>
                            <Button type="submit" onClick={(e) => e.preventDefault()}>Send Now</Button>
                        </div>
                     </form>
                </div>

                {/* Recent Announcements List */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">Sent Announcements</h3>
                    <ul className="space-y-4">
                        {MOCK_ANNOUNCEMENTS.map(item => (
                            <li key={item.id} className="p-4 border rounded-lg hover:bg-gray-50">
                                <p className="font-semibold text-gray-900">{item.title}</p>
                                <p className="text-sm text-gray-600 mt-1">{item.content}</p>
                                <div className="text-xs text-gray-400 mt-2 flex justify-between">
                                    <span>By {item.author} to <span className="font-medium text-brand-secondary">{item.target}</span></span>
                                    <span>{item.date}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Announcements;
