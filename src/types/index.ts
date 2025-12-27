export type UserRole = 'Admin' | 'Head' | 'Manager' | 'Technician' | 'User';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    departmentId?: string;
    teamId?: string;
    avatar?: string;
}

export type EquipmentStatus = 'Operational' | 'Down' | 'Maintenance' | 'Scrap' | 'Needs Attention';

export interface Equipment {
    id: string;
    name: string;
    serialNumber: string;
    category: string;
    location: string;
    departmentId: string;
    assignedUserId?: string;
    assignedTeamId?: string;
    status: EquipmentStatus;
    healthScore: number;
    image?: string;
    purchaseDate?: string;
    warrantyExpiration?: string;
}

export type RequestStatus = 'New Request' | 'In Progress' | 'Waiting for Parts' | 'Repaired' | 'Scrap';
export type RequestPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type RequestType = 'Corrective' | 'Preventive';

export interface MaintenanceRequest {
    id: string;
    subject: string;
    equipmentId: string;
    category: string;
    requestDate: string;
    type: RequestType;
    status: RequestStatus;
    priority: RequestPriority;
    createdBy: string;
    assignedTechnicianId?: string;
    description?: string;
    images?: string[];
    scheduledDate?: string;
    recurrenceRule?: string; // e.g. 'daily', 'weekly'
    completionDate?: string;
    completionNotes?: string;
    is_overdue?: boolean;
}

export interface Technician extends User {
    specialization: string;
    utilization: number; // 0-100%
}

export interface Team {
    id: string;
    name: string;
    leadId: string;
    description?: string;
}

export interface Notification {
    id: string;
    message: string;
    timestamp: string;
    read: boolean;
    type: 'info' | 'success' | 'warning' | 'error' | 'blood';
}
