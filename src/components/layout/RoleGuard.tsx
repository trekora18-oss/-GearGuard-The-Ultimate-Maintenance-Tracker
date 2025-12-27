import { Navigate, Outlet } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';

interface RoleGuardProps {
    allowedRoles: UserRole[];
}

export function RoleGuard({ allowedRoles }: RoleGuardProps) {
    const { user } = useApp();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        // Redirect to a safe default if authorized but wrong role
        return <Navigate to="/" replace />; // Or /unauthorized page
    }

    return <Outlet />;
}
