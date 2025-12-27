import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { LayoutDashboard, Wrench, Users, Calendar, ClipboardList, Settings, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function Sidebar() {
    const { user } = useApp();
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['Admin', 'Manager', 'Head'] },
        { name: 'Equipment', href: '/equipment', icon: Wrench, roles: ['Admin', 'Manager', 'Head', 'Technician'] },
        { name: 'Requests', href: '/requests', icon: FileText, roles: ['Admin', 'Manager', 'Technician'] },
        { name: 'My Tasks', href: '/my-tasks', icon: ClipboardList, roles: ['Technician'] }, // New
        { name: 'Calendar', href: '/calendar', icon: Calendar, roles: ['Manager', 'Admin'] }, // New
        { name: 'Settings', href: '/settings', icon: Settings, roles: ['Admin'] },
    ];

    const filteredNav = navigation.filter(item => user && item.roles.includes(user.role));

    return (
        <div className="flex h-full w-64 flex-col border-r border-border bg-card">
            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-3">
                    {filteredNav.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={cn(
                                    "flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <Icon className="mr-3 h-5 w-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}
