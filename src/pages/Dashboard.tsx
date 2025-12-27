import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Wrench, AlertTriangle, Users, Plus, Zap, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Dashboard() {
    const { equipment, requests, technicians, notifications } = useApp();

    const criticalEquipment = equipment.filter(e => e.healthScore < 30);
    const avgUtilization = technicians.reduce((acc, t) => acc + t.utilization, 0) / (technicians.length || 1);
    const pendingRequests = requests.filter(r => r.status !== 'Repaired' && r.status !== 'Scrap');
    const completedRequests = requests.filter(r => r.status === 'Repaired').length;
    const overdueRequests = pendingRequests.filter(r => {
        const targetDate = r.scheduledDate ? new Date(r.scheduledDate) : new Date(r.requestDate);
        return targetDate < new Date();
    });

    const requestsByStatus = [
        { name: 'New', value: requests.filter(r => r.status === 'New Request').length, color: '#3b82f6' },
        { name: 'In Progress', value: requests.filter(r => r.status === 'In Progress').length, color: '#eab308' },
        { name: 'Repaired', value: requests.filter(r => r.status === 'Repaired').length, color: '#22c55e' },
        { name: 'Scrap', value: requests.filter(r => r.status === 'Scrap').length, color: '#ef4444' },
    ];



    // Mock Cost Data
    const costData = [
        { month: 'Jan', cost: 4000 },
        { month: 'Feb', cost: 3000 },
        { month: 'Mar', cost: 2000 },
        { month: 'Apr', cost: 2780 },
        { month: 'May', cost: 1890 },
        { month: 'Jun', cost: 2390 },
        { month: 'Jul', cost: 3490 },
    ];

    const recentActivity = notifications.slice(0, 5);

    return (
        <div className="space-y-6 animate-in fade-in-50 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Dashboard Overview</h1>
                    <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Link to="/requests">
                        <Button className="gap-2 shadow-lg hover:shadow-primary/25 transition-all">
                            <Plus className="h-4 w-4" /> New Request
                        </Button>
                    </Link>
                    <Link to="/equipment">
                        <Button variant="outline" className="gap-2">
                            <Wrench className="h-4 w-4" /> Add Equipment
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Quick Stats Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-l-4 border-l-destructive shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Critical Attention</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-destructive">{criticalEquipment.length}</div>
                        <p className="text-xs text-muted-foreground">Units with health {'<'} 30%</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                        <Clock className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{pendingRequests.length}</div>
                        <p className="text-xs text-muted-foreground">{overdueRequests.length} Overdue tasks</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-success shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
                        <CheckCircle className="h-4 w-4 text-success" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-success">{completedRequests}</div>
                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-warning shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Utilization</CardTitle>
                        <Users className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{Math.round(avgUtilization)}%</div>
                        <p className="text-xs text-muted-foreground">Technician efficiency</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                {/* Main Chart Area */}
                <Card className="col-span-4 shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-primary" />
                            Maintenance Costs
                        </CardTitle>
                        <CardDescription>Monthly expenditure analysis</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={costData}>
                                    <defs>
                                        <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} />
                                    <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                                    />
                                    <Area type="monotone" dataKey="cost" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorCost)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Side Panel: Requests & Activity */}
                <div className="col-span-3 space-y-6">
                    {/* Status Breakdown */}
                    <Card className="shadow-md">
                        <CardHeader>
                            <CardTitle>Request Pipeline</CardTitle>
                            <CardDescription>Current status distribution</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[200px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={requestsByStatus}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {requestsByStatus.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ borderRadius: '8px' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex justify-center flex-wrap gap-4 text-xs mt-2">
                                {requestsByStatus.map(item => (
                                    <div key={item.name} className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span className="font-medium">{item.name}</span>
                                        <span className="text-muted-foreground">({item.value})</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Activity Feed */}
                    <Card className="shadow-md">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Zap className="h-4 w-4 text-warning" />
                                Recent Activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentActivity.length === 0 ? (
                                    <p className="text-sm text-center text-muted-foreground py-4">No recent activity</p>
                                ) : (
                                    recentActivity.map((n) => (
                                        <div key={n.id} className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                                            <div className="relative mt-1">
                                                <div className={cn("h-2 w-2 rounded-full ring-4 ring-background",
                                                    n.type === 'success' ? 'bg-success' :
                                                        n.type === 'warning' ? 'bg-warning' :
                                                            n.type === 'blood' ? 'bg-destructive' : 'bg-primary'
                                                )} />
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium leading-none">{n.message}</p>
                                                <p className="text-xs text-muted-foreground">{new Date(n.timestamp).toLocaleTimeString()}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
