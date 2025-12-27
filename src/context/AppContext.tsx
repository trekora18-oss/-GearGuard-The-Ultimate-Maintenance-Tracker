import { createContext, useContext, useState, type ReactNode, useEffect } from 'react';
import type { Equipment, MaintenanceRequest, Technician, Team, User, Notification } from '../types';

interface AppContextType {
    user: User | null;
    equipment: Equipment[];
    requests: MaintenanceRequest[];
    technicians: Technician[];
    teams: Team[];
    notifications: Notification[];
    login: (email: string) => void;
    logout: () => void;
    addEquipment: (item: Equipment) => void;
    updateEquipment: (item: Equipment) => void;
    deleteEquipment: (id: string) => void;
    scrapEquipment: (id: string) => void;
    addRequest: (request: MaintenanceRequest) => void;
    updateRequest: (request: MaintenanceRequest) => void;
    autoAssignTechnician: (request: MaintenanceRequest) => string | undefined;
    addNotification: (message: string, type?: Notification['type']) => void;
    markAsRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Mock Data
const initialEquipment: Equipment[] = [
    {
        id: '1',
        name: 'CNC Lathe M1',
        serialNumber: 'CNC-2023-001',
        category: 'Machining',
        location: 'Zone A',
        departmentId: 'Production', // New
        assignedTeamId: '1', // Mechanics
        status: 'Operational',
        healthScore: 92,
        warrantyExpiration: '2025-10-10', // Kept from original
        purchaseDate: '2023-01-15'
    },
    {
        id: '2',
        name: 'Hydraulic Press H5',
        serialNumber: 'HP-2022-045',
        category: 'Hydraulics',
        location: 'Zone B',
        departmentId: 'Production',
        assignedTeamId: '1',
        status: 'Maintenance',
        healthScore: 45,
        warrantyExpiration: '2024-05-20', // Kept from original
        purchaseDate: '2022-06-20'
    },
    {
        id: '3',
        name: 'Conveyor Belt C2',
        serialNumber: 'CB-2021-112',
        category: 'Logistics',
        location: 'Warehouse',
        departmentId: 'Logistics',
        assignedTeamId: '2', // Electricians
        status: 'Needs Attention',
        healthScore: 68,
        warrantyExpiration: '2026-02-01', // Kept from original
        purchaseDate: '2021-11-05'
    },
];

const initialTechnicians: Technician[] = [
    { id: 't1', name: 'John Doe', email: 'john@gearguard.com', role: 'Technician', teamId: '1', specialization: 'Mechanic', utilization: 85, departmentId: 'Maintenance', avatar: 'https://i.pravatar.cc/150?u=t1' },
    { id: 't2', name: 'Jane Smith', email: 'jane@gearguard.com', role: 'Technician', teamId: '2', specialization: 'Electrician', utilization: 40, departmentId: 'Maintenance', avatar: 'https://i.pravatar.cc/150?u=t2' },
    { id: 't3', name: 'Anas Ahmed', email: 'anas@gearguard.com', role: 'Technician', teamId: '1', specialization: 'Hydraulics', utilization: 92, departmentId: 'Maintenance', avatar: 'https://i.pravatar.cc/150?u=t3' },
];

const initialTeams: Team[] = [
    { id: '1', name: 'Mechanics', leadId: 't1' },
    { id: '2', name: 'Electricians', leadId: 't2' },
    { id: '3', name: 'IT Support', leadId: 't4' },
];

const initialRequests: MaintenanceRequest[] = [
    {
        id: 'REQ-101',
        subject: 'Hydraulic Leak',
        equipmentId: '2',
        category: 'Hydraulics',
        requestDate: '2023-10-25T09:00:00Z',
        type: 'Corrective',
        status: 'In Progress',
        priority: 'High',
        createdBy: 'u1',
        assignedTechnicianId: 't1',
        recurrenceRule: 'none' // Kept from original
    },
    {
        id: 'REQ-102',
        subject: 'Monthly Service',
        equipmentId: '1',
        category: 'Machining',
        requestDate: '2023-10-26T14:00:00Z',
        scheduledDate: '2023-10-28T09:00:00Z', // Scheduled future
        type: 'Preventive',
        status: 'New Request',
        priority: 'Medium',
        createdBy: 'system',
        recurrenceRule: 'monthly'
    },
];

export function AppProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [equipment, setEquipment] = useState<Equipment[]>(initialEquipment);
    const [requests, setRequests] = useState<MaintenanceRequest[]>(initialRequests);
    const [technicians] = useState<Technician[]>(initialTechnicians);
    const [teams] = useState<Team[]>(initialTeams);
    const [notifications, setNotifications] = useState<Notification[]>([
        { id: '1', message: 'Improvement: Real-time system active', timestamp: new Date().toISOString(), read: false, type: 'success' }
    ]);

    // Persist login state check (Mock)
    useEffect(() => {
        const storedUser = localStorage.getItem('gear_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // Simulate random events for "Real-time" effect
    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.85) {
                const msgs = [
                    "High vibration detected on Lathe M-1",
                    "Technician Anas finished task REQ-102",
                    "New urgent request from Production",
                    "Low coolant level warning"
                ];
                const msg = msgs[Math.floor(Math.random() * msgs.length)];
                addNotification(msg, 'info');
            }
        }, 30000); // Every 30 seconds chance of notification
        return () => clearInterval(interval);
    }, []);

    const login = (email: string) => {
        // Mock Login Logic with Roles
        let role: User['role'] = 'User';
        let name = 'Demo User';
        let dept = 'Production';

        if (email.includes('admin')) { role = 'Admin'; name = 'Admin User'; dept = 'IT'; }
        else if (email.includes('manager')) { role = 'Manager'; name = 'Maintenance Mgr'; dept = 'Maintenance'; }
        else if (email.includes('tech')) { role = 'Technician'; name = 'Field Tech'; dept = 'Maintenance'; }
        else if (email.includes('head')) { role = 'Head'; name = 'Dept Head'; dept = 'Production'; }

        // Check if existing technician
        const tech = technicians.find(t => t.email === email);
        let userToSet: User;

        if (tech) {
            userToSet = {
                ...tech,
                role: 'Technician', // Ensure role type alignment
                avatar: tech.avatar || `https://i.pravatar.cc/150?u=${tech.id}`
            };
        } else {
            userToSet = {
                id: 'u-' + Date.now(),
                name,
                email,
                role,
                departmentId: dept,
                avatar: `https://i.pravatar.cc/150?u=${email}`
            } as User;
        }

        setUser(userToSet);
        localStorage.setItem('gear_user', JSON.stringify(userToSet));
        addNotification(`Welcome back, ${userToSet.name} (${userToSet.role})`, 'success');
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('gear_user');
    };

    const addNotification = (message: string, type: Notification['type'] = 'info') => {
        const newNotif: Notification = {
            id: Date.now().toString(),
            message,
            timestamp: new Date().toISOString(),
            read: false,
            type
        };
        setNotifications(prev => [newNotif, ...prev]);
    };

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const addEquipment = (item: Equipment) => {
        setEquipment([...equipment, item]);
        addNotification(`New Equipment Added: ${item.name}`, 'success');
    };

    const updateEquipment = (item: Equipment) => {
        setEquipment(equipment.map((e) => (e.id === item.id ? item : e)));
    };

    const deleteEquipment = (id: string) => {
        setEquipment(equipment.filter((e) => e.id !== id));
        addNotification('Equipment removed', 'warning');
    };

    const scrapEquipment = (id: string) => {
        setEquipment(equipment.map(e => e.id === id ? { ...e, status: 'Scrap', healthScore: 0 } : e));
        addNotification('Equipment marked as Scrap', 'warning');
    };

    const autoAssignTechnician = (request: MaintenanceRequest): string | undefined => {
        // Simple Logic: Find technician in a team that matches category (if mapped) or just random with lowest utilization
        // Check if there is a 'Mechanical' team? 
        // For strict demo: Assign to TECH-1 if Mechanical, TECH-2 if Calibration.
        // Or find technician with lowest utilization.

        const sortedTechs = [...technicians].sort((a, b) => a.utilization - b.utilization);
        return sortedTechs[0]?.id;
    };

    const addRequest = (request: MaintenanceRequest) => {
        const newRequest = { ...request };
        if (!newRequest.assignedTechnicianId && newRequest.type === 'Corrective') {
            // Auto assign if corrective
            newRequest.assignedTechnicianId = autoAssignTechnician(newRequest);
            if (newRequest.assignedTechnicianId) {
                addNotification(`Auto-assigned technician to request ${newRequest.subject}`, 'info');
            }
        }
        setRequests([...requests, newRequest]);
        addNotification(`New Maintenance Request: ${request.subject}`, 'info');
    };

    const updateRequest = (request: MaintenanceRequest) => {
        const oldRequest = requests.find(r => r.id === request.id);

        // Handle Side Effects
        if (oldRequest && oldRequest.status !== request.status) {
            // Repaired Logic
            if (request.status === 'Repaired') {
                setEquipment(prev => prev.map(e => {
                    if (e.id === request.equipmentId) {
                        addNotification(`Equipment ${e.name} restored to Operational status`, 'success');
                        return { ...e, status: 'Operational', healthScore: 100 };
                    }
                    return e;
                }));
            }

            // Scrap Logic
            if (request.status === 'Scrap') {
                setEquipment(prev => prev.map(e => {
                    if (e.id === request.equipmentId) {
                        addNotification(`Equipment ${e.name} marked as SCRAP`, 'blood'); // 'blood' type for critical/destructive
                        return { ...e, status: 'Scrap', healthScore: 0 };
                    }
                    return e;
                }));
            }
        }

        setRequests(requests.map((r) => (r.id === request.id ? request : r)));
        addNotification(`Request Updated: ${request.subject}`, 'info');
    };

    return (
        <AppContext.Provider value={{
            user,
            equipment,
            requests,
            technicians,
            teams,
            notifications,
            login,
            logout,
            addEquipment,
            updateEquipment,
            deleteEquipment,
            scrapEquipment,
            addRequest,
            updateRequest,
            autoAssignTechnician,
            addNotification,
            markAsRead
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
