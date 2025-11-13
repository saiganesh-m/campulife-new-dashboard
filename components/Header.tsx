
import React from 'react';

interface HeaderProps {
    sidebarOpen: boolean;
    setSidebarOpen: (arg: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
    return (
        <header className="relative bg-white shadow-sm z-30">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 -mb-px">
                    {/* Hamburger button */}
                    <button
                        className="text-gray-500 hover:text-gray-600 lg:hidden"
                        aria-controls="sidebar"
                        aria-expanded={sidebarOpen}
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <span className="sr-only">Open sidebar</span>
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <rect x="4" y="5" width="16" height="2" />
                            <rect x="4" y="11" width="16" height="2" />
                            <rect x="4" y="17" width="16" height="2" />
                        </svg>
                    </button>

                    {/* Header: Left side */}
                    <div className="flex">
                        <h1 className="text-2xl font-bold text-gray-800 hidden md:block">Welcome, Admin!</h1>
                    </div>

                    {/* Header: Right side */}
                    <div className="flex items-center space-x-3">
                         <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-40 sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                            />
                            <div className="absolute top-0 left-0 inline-flex items-center p-2">
                                <svg className="w-6 h-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>

                        <button className="relative p-2 text-gray-500 rounded-full hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus:bg-gray-100">
                            <span className="absolute top-0 right-0 h-2 w-2 mt-1 mr-2 bg-red-500 rounded-full"></span>
                            <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                        </button>

                        <div className="flex items-center space-x-2">
                           <img className="h-9 w-9 rounded-full object-cover" src="https://picsum.photos/100" alt="Admin avatar"/>
                           <div>
                                <div className="text-sm font-medium text-gray-700">Campus Admin</div>
                                <div className="text-xs text-light-text">Global University</div>
                           </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
