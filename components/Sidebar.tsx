
import React, { useRef, useEffect } from 'react';
import { DashboardIcon, CampusIcon, UsersIcon, ClubsIcon, EventsIcon, NssIcon, ReportsIcon, AnnouncementsIcon, SettingsIcon, LogoutIcon } from './Icons';

interface SidebarProps {
    sidebarOpen: boolean;
    setSidebarOpen: (arg: boolean) => void;
    currentRoute: string;
}

// FIX: Refactored NavLink to use a dedicated props interface and typed as React.FC
// to resolve a TypeScript error where the 'key' prop was not being correctly handled for components with inline prop types.
interface NavLinkProps {
    href: string;
    icon: React.ElementType;
    text: string;
    active?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href, icon: Icon, text, active }) => (
    <a href={href} className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${active ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-600 hover:bg-brand-light hover:text-brand-primary'}`}>
        <Icon className="h-6 w-6 mr-3" />
        <span>{text}</span>
    </a>
);

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen, currentRoute }) => {
    const sidebar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const clickHandler = ({ target }: MouseEvent) => {
            if (!sidebar.current || !sidebar.current.contains(target as Node)) {
                setSidebarOpen(false);
            }
        };
        document.addEventListener('mousedown', clickHandler);
        return () => document.removeEventListener('mousedown', clickHandler);
    });

    const navLinks = [
        { href: '#/', icon: DashboardIcon, text: 'Dashboard' },
        { href: '#/manage-campus', icon: CampusIcon, text: 'Manage Campus' },
        { href: '#/users', icon: UsersIcon, text: 'User Management' },
        { href: '#/clubs', icon: ClubsIcon, text: 'Clubs & Societies' },
        { href: '#/events', icon: EventsIcon, text: 'Events' },
        { href: '#/nss', icon: NssIcon, text: 'NSS / Volunteer' },
        { href: '#/announcements', icon: AnnouncementsIcon, text: 'Announcements' },
        { href: '#/reports', icon: ReportsIcon, text: 'Reports & Analytics' },
    ];

    return (
        <>
            <div className={`fixed inset-0 bg-black bg-opacity-30 z-40 lg:hidden lg:z-auto transition-opacity duration-200 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} aria-hidden="true"></div>
            <div ref={sidebar} className={`flex flex-col absolute z-40 left-0 top-0 lg:static lg:left-auto lg:top-auto lg:translate-x-0 transform h-screen overflow-y-scroll lg:overflow-y-auto no-scrollbar w-64 lg:w-64 lg:sidebar-expanded:!w-64 2xl:!w-64 shrink-0 bg-white p-4 transition-all duration-200 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-64'}`}>
                <div className="flex items-center justify-between mb-10 pr-3 sm:px-2">
                    <a href="#/" className="flex items-center">
                        <svg className="w-8 h-8 text-brand-primary" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"></path></svg>
                        <span className="ml-2 text-xl font-bold text-gray-800">Campus.Life</span>
                    </a>
                </div>

                <nav className="space-y-2 flex-grow">
                    {navLinks.map(link => (
                        <NavLink 
                            key={link.href}
                            href={link.href}
                            icon={link.icon}
                            text={link.text}
                            active={currentRoute === link.href}
                        />
                    ))}
                </nav>

                <div className="mt-auto pt-4 border-t border-gray-200">
                     <div className="space-y-2">
                        <NavLink href="#/settings" icon={SettingsIcon} text="Settings" active={currentRoute === '#/settings'} />
                        <NavLink href="#/login" icon={LogoutIcon} text="Logout" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
