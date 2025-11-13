
import React from 'react';
import Button from '../components/common/Button';

const FormInput: React.FC<{ label: string; id: string; type: string; placeholder: string; required?: boolean; defaultValue?: string }> = 
({ label, id, type, placeholder, required = true, defaultValue }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <input 
            type={type} 
            id={id} 
            name={id}
            placeholder={placeholder}
            required={required}
            defaultValue={defaultValue}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" 
        />
    </div>
);

const CreateCampus: React.FC = () => {

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Campus created successfully! You will be redirected to the login page.");
        // In a real app, you'd send data to a server here.
        // After successful creation, redirect to the login page.
        window.location.hash = '#/login';
    };

    return (
        <div className="min-h-screen bg-light-bg flex flex-col justify-center items-center py-12 px-4">
            <div className="max-w-2xl w-full mx-auto">
                <div className="flex items-center justify-center mb-8">
                    <svg className="w-12 h-12 text-brand-primary" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"></path></svg>
                    <h1 className="ml-3 text-3xl font-bold text-gray-800">Campus.Life</h1>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                     <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">Create Your Campus</h2>
                    <p className="text-center text-light-text mb-8">Join our platform and engage your students.</p>
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Campus Details */}
                        <div className="space-y-4 p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold text-gray-700">1. Campus Details</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormInput label="Campus Name" id="campusName" type="text" placeholder="e.g., Global University" />
                                <FormInput label="Campus Short Name" id="campusShortName" type="text" placeholder="e.g., GU" />
                            </div>
                        </div>

                        {/* Location Details */}
                        <div className="space-y-4 p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold text-gray-700">2. Location Details</h3>
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
                                    <select id="country" name="country" className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm">
                                        <option>India</option>
                                        <option>United States</option>
                                        <option>United Kingdom</option>
                                    </select>
                                </div>
                                <FormInput label="State" id="state" type="text" placeholder="e.g., Maharashtra" />
                                <FormInput label="City" id="city" type="text" placeholder="e.g., Mumbai" />
                            </div>
                        </div>
                        
                        {/* Admin User Details */}
                         <div className="space-y-4 p-4 border rounded-lg">
                            <h3 className="text-lg font-semibold text-gray-700">3. Your Details (Campus Admin)</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormInput label="First Name" id="firstName" type="text" placeholder="John" />
                                <FormInput label="Last Name" id="lastName" type="text" placeholder="Doe" />
                                <FormInput label="Mobile Number" id="mobile" type="tel" placeholder="+91 98765 43210" />
                                <FormInput label="Work Email" id="email" type="email" placeholder="john.doe@institution.edu" />
                             </div>
                        </div>
                        
                        <div className="pt-4">
                            <Button type="submit" className="w-full">
                                Create Campus & Admin Account
                            </Button>
                        </div>
                         <p className="text-center text-sm text-gray-600">
                            Already have an account?{' '}
                            <a href="#/login" className="font-medium text-brand-primary hover:text-brand-dark">
                                Sign in
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateCampus;
