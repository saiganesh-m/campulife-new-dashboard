
import React from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';

const Settings: React.FC = () => {
    return (
        <div>
            <PageHeader title="Settings" />
            <div className="space-y-8">
                {/* Profile Settings */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">Profile Settings</h3>
                    <form className="space-y-4 max-w-lg">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Profile Picture</label>
                            <div className="mt-2 flex items-center space-x-4">
                                <img src="https://picsum.photos/100" alt="Admin avatar" className="h-16 w-16 rounded-full object-cover" />
                                <Button variant="secondary" onClick={(e) => e.preventDefault()}>Upload New</Button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" defaultValue="Campus Admin" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" defaultValue="admin@globaluniversity.edu" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div className="flex justify-end pt-2">
                            <Button onClick={(e) => e.preventDefault()}>Save Profile</Button>
                        </div>
                    </form>
                </div>

                {/* Password Management */}
                 <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">Change Password</h3>
                    <form className="space-y-4 max-w-lg">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Current Password</label>
                            <input type="password" placeholder="••••••••" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">New Password</label>
                            <input type="password" placeholder="••••••••" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                            <input type="password" placeholder="••••••••" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div className="flex justify-end pt-2">
                            <Button onClick={(e) => e.preventDefault()}>Update Password</Button>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Settings;
