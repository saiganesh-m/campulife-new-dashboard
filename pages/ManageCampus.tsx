
import React from 'react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';

const FormInput: React.FC<{ label: string; type: string; id: string; defaultValue: string }> = ({ label, type, id, defaultValue }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} id={id} defaultValue={defaultValue} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" />
    </div>
);

const ManageCampus: React.FC = () => {
    return (
        <div>
            <PageHeader title="Manage Campus" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Campus Details Card */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">Campus Details</h3>
                    <form className="space-y-4">
                        <FormInput label="Campus Name" type="text" id="campusName" defaultValue="Global University" />
                        <FormInput label="Institution Email" type="email" id="campusEmail" defaultValue="contact@globaluniversity.edu" />
                        <FormInput label="Contact Number" type="tel" id="campusContact" defaultValue="+1 234 567 890" />
                         <div>
                            <label htmlFor="campusAddress" className="block text-sm font-medium text-gray-700">Address</label>
                            <textarea id="campusAddress" rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" defaultValue="123 University Ave, Knowledge City, Globaland"></textarea>
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Campus Logo</label>
                            <div className="mt-1 flex items-center space-x-4">
                                <img src="https://picsum.photos/seed/logo/80/80" alt="Campus Logo" className="h-16 w-16 rounded-full object-cover" />
                                <Button variant="secondary" onClick={(e) => e.preventDefault()}>Change Logo</Button>
                            </div>
                        </div>
                        <div className="flex justify-end pt-2">
                             <Button onClick={(e) => e.preventDefault()}>Save Changes</Button>
                        </div>
                    </form>
                </div>

                {/* Upload Student Data Card */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">Upload Student Data</h3>
                    <div className="space-y-4">
                        <p className="text-sm text-gray-600">Upload an Excel file (.xlsx or .csv) containing student information. Please ensure the file follows the required format.</p>
                        <a href="#" className="text-sm font-medium text-brand-primary hover:underline">Download sample template</a>
                        
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                                <div className="flex text-sm text-gray-600">
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-primary hover:text-brand-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-primary">
                                        <span>Upload a file</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs text-gray-500">XLSX, CSV up to 10MB</p>
                            </div>
                        </div>
                         <div className="flex justify-end pt-2">
                            <Button onClick={(e) => e.preventDefault()}>Process File</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageCampus;
