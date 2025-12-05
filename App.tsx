import React, { useState } from 'react';
import { UserRole } from './types';
import { MOCK_STUDENTS, MOCK_USER_ROLES } from './constants';
import StudentDashboard from './components/DashboardStudent';
import StaffDashboard from './components/DashboardStaff';
import HodDashboard from './components/DashboardHOD';
import { 
  LayoutDashboard, 
  BookOpen, 
  Settings, 
  LogOut, 
  Menu,
  GraduationCap
} from 'lucide-react';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.STUDENT);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // Helper to render the correct dashboard based on role
  const renderDashboard = () => {
    switch (currentRole) {
      case UserRole.STUDENT:
        // Passing the first mock student for demo purposes
        return <StudentDashboard student={MOCK_STUDENTS[0]} />;
      case UserRole.STAFF:
        return <StaffDashboard />;
      case UserRole.HOD:
        return <HodDashboard />;
      default:
        return <div className="text-center p-10">Select a role</div>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} 
        bg-white border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col z-20`}
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-100">
          {isSidebarOpen ? (
            <h1 className="text-xl font-bold text-indigo-700 flex items-center gap-2">
              <GraduationCap /> DeptWise
            </h1>
          ) : (
             <GraduationCap className="text-indigo-700" />
          )}
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={true} expanded={isSidebarOpen} />
          <SidebarItem icon={<BookOpen size={20} />} label="Academics" active={false} expanded={isSidebarOpen} />
          {currentRole === UserRole.STUDENT && (
             <SidebarItem icon={<Settings size={20} />} label="My Profile" active={false} expanded={isSidebarOpen} />
          )}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
             <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                {currentRole[0]}
             </div>
             {isSidebarOpen && (
                 <div className="overflow-hidden">
                    <p className="text-xs font-semibold text-gray-700 truncate">Demo User</p>
                    <p className="text-[10px] text-gray-500 truncate">{currentRole}</p>
                 </div>
             )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-4">
             {/* Role Switcher for Demo */}
             <div className="flex items-center gap-2">
               <span className="text-sm text-gray-500 hidden md:block">Switch Role:</span>
               <select 
                 className="text-sm border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-1 bg-gray-50 border"
                 value={currentRole}
                 onChange={(e) => setCurrentRole(e.target.value as UserRole)}
               >
                 {MOCK_USER_ROLES.map((role) => (
                   <option key={role.role} value={role.role}>{role.label}</option>
                 ))}
               </select>
             </div>

             <button className="p-2 text-gray-400 hover:text-red-500 transition">
                <LogOut size={20} />
             </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
            <div className="max-w-6xl mx-auto">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {currentRole === UserRole.STUDENT ? `Welcome back, Alex!` : 
                         currentRole === UserRole.STAFF ? 'Staff Overview' : 'Department Analytics'}
                    </h2>
                    <p className="text-gray-500 text-sm">
                        {currentRole === UserRole.STUDENT ? 'Here is your growth trajectory for this semester.' : 
                         'Monitor student progress and department metrics.'}
                    </p>
                </div>
                {renderDashboard()}
            </div>
        </main>
      </div>
    </div>
  );
};

// Simple helper component for sidebar items
const SidebarItem = ({ icon, label, active, expanded }: { icon: React.ReactNode, label: string, active: boolean, expanded: boolean }) => (
  <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${active ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
    {icon}
    {expanded && <span>{label}</span>}
  </button>
);

export default App;
