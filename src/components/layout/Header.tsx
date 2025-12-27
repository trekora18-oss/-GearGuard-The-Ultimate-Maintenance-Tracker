import { Bell, Search, User, LogOut } from 'lucide-react';
import { Button } from '../common/Button';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';

export function Header() {
    const { notifications, markAsRead, user, logout } = useApp();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const navigate = useNavigate();

    // Count unread
    const unreadCount = notifications.filter(n => !n.read).length;

    const handleNotificationClick = (id: string) => {
        markAsRead(id);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="h-16 border-b border-border bg-background px-6 flex items-center justify-between relative z-20">
            <div className="flex items-center flex-1">
                <div className="relative w-64">
                    {/* Search placeholder */}
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search equipment, requests..."
                        className="w-full pl-9 h-9 rounded-md border border-input bg-background/50 text-sm outline-none focus:ring-1 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-4">
                <div className="relative">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="relative"
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <Bell className="h-5 w-5 text-muted-foreground" />
                        {unreadCount > 0 && (
                            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary animate-pulse" />
                        )}
                    </Button>

                    {showNotifications && (
                        <div className="absolute right-0 top-full mt-2 w-80 rounded-md border border-border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95">
                            <div className="p-4 border-b border-border flex justify-between items-center">
                                <h4 className="font-semibold leading-none tracking-tight">Notifications</h4>
                                {unreadCount > 0 && <span className="text-xs text-primary">{unreadCount} new</span>}
                            </div>
                            <div className="grid gap-1 p-1 max-h-[300px] overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-4 text-center text-sm text-muted-foreground">No notifications</div>
                                ) : (
                                    notifications.map((n) => (
                                        <div
                                            key={n.id}
                                            onClick={() => handleNotificationClick(n.id)}
                                            className={cn(
                                                "cursor-pointer hover:bg-muted p-3 rounded-sm transition-colors relative",
                                                !n.read ? "bg-muted/50 font-medium" : "opacity-70"
                                            )}
                                        >
                                            <p className="text-sm">{n.message}</p>
                                            <div className="flex justify-between items-center mt-1">
                                                <p className="text-xs text-muted-foreground">{new Date(n.timestamp).toLocaleTimeString()}</p>
                                                {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="relative">
                    <button
                        onClick={() => setShowUserMenu(!showUserMenu)}
                        className="flex items-center space-x-2 hover:bg-muted/50 p-2 rounded-lg transition-colors outline-none"
                    >
                        <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center overflow-hidden">
                            {user?.avatar ? (
                                <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                            ) : (
                                <User className="h-4 w-4 text-accent-foreground" />
                            )}
                        </div>
                        <div className="text-sm text-left hidden md:block">
                            <p className="font-medium leading-none">{user?.name || 'Guest'}</p>
                            <p className="text-xs text-muted-foreground">{user?.role || 'Visitor'}</p>
                        </div>
                    </button>

                    {showUserMenu && (
                        <div className="absolute right-0 top-full mt-2 w-48 rounded-md border border-border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95 p-1">
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-destructive/10 hover:text-destructive transition-colors"
                            >
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Log out</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
