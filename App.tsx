
// FIX: Corrected the import statement for React hooks.
// The named imports `useState` and `useEffect` must be enclosed in curly braces.
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ManageCampus from './pages/ManageCampus';
import UserManagement from './pages/UserManagement';
import Clubs from './pages/Clubs';
import Events from './pages/Events';
import NSS from './pages/NSS';
import Announcements from './pages/Announcements';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';
import CreateCampus from './pages/CreateCampus';


const App: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [route, setRoute] = useState(window.location.hash || '#/login');

    useEffect(() => {
        const handleHashChange = () => {
            setRoute(window.location.hash || '#/login');
        };

        handleHashChange(); // Set initial route

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    // --- Public Routes ---
    // These routes render a standalone page without the main dashboard layout.
    const publicRoutes = ['#/login', '#/create-campus'];
    if (publicRoutes.includes(route)) {
        switch (route) {
            case '#/login':
                return <Login />;
            case '#/create-campus':
                return <CreateCampus />;
            default:
                // Fallback to login for any unknown public-like hash
                return <Login />;
        }
    }
    
    // --- Authenticated Dashboard Routes ---
    const renderPage = () => {
        switch (route) {
            case '#/manage-campus':
                return <ManageCampus />;
            case '#/users':
                return <UserManagement />;
            case '#/clubs':
                return <Clubs />;
            case '#/events':
                return <Events />;
            case '#/nss':
                return <NSS />;
            case '#/announcements':
                return <Announcements />;
            case '#/reports':
                return <Reports />;
            case '#/settings':
                return <Settings />;
            case '#/':
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} currentRoute={route} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light-bg">
                    <div className="container mx-auto px-6 py-8">
                        {renderPage()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;