import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { MainLayout } from './components/layout/MainLayout';
import { AuthGuard } from './components/layout/AuthGuard';
import { RoleGuard } from './components/layout/RoleGuard';
import Dashboard from './pages/Dashboard';
import EquipmentList from './pages/Equipment/EquipmentList';
import EquipmentForm from './pages/Equipment/EquipmentForm';
import TeamList from './pages/Team/TeamList';
import RequestBoard from './pages/Requests/RequestBoard';
import MaintenanceCalendar from './pages/Calendar/MaintenanceCalendar';
import OperationalInstructions from './pages/Instructions/OperationalInstructions';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-64 border border-dashed rounded-lg border-muted-foreground/50">
    <p className="text-muted-foreground text-lg">{title} Module Under Construction</p>
  </div>
);

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Public/Shared Routes (Still need Auth) */}
          <Route element={<AuthGuard><MainLayout /></AuthGuard>}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Manager & Admin Routes */}
            <Route element={<RoleGuard allowedRoles={['Admin', 'Manager', 'Head']} />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/equipment" element={<EquipmentList />} />
              <Route path="/equipment/new" element={<EquipmentForm />} />
              <Route path="/equipment/:id" element={<EquipmentForm />} />
              <Route path="/requests" element={<RequestBoard />} />
              {/* Placeholder for other manager/admin specific routes */}
              <Route path="/teams" element={<TeamList />} />
              <Route path="/calendar" element={<MaintenanceCalendar />} />
              <Route path="/instructions" element={<OperationalInstructions />} />
            </Route>

            {/* Technician Routes */}
            <Route element={<RoleGuard allowedRoles={['Technician', 'Admin', 'Manager']} />}>
              {/* Specific tech views can go here, reused board for now */}
              <Route path="/my-tasks" element={<RequestBoard />} />
            </Route>

            {/* Regular User Routes */}
            <Route element={<RoleGuard allowedRoles={['User', 'Admin', 'Manager', 'Head', 'Technician']} />}>
              <Route path="/create-request" element={<RequestBoard />} /> {/* Temporary redirect */}
            </Route>

            {/* Catch-all for authenticated users */}
            <Route path="*" element={<Placeholder title="404 Not Found" />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
