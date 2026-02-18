import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, UserCircle, Search, Menu, Bell, Settings, Filter, WifiOff } from 'lucide-react';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import AIChatWidget from './components/AIChatWidget';
import { MOCK_EMPLOYEES } from './constants';
import { Employee } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'employees'>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // State untuk Data Pegawai
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  // Fetch Data dari Backend saat aplikasi dimuat
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Coba panggil backend lokal
        const response = await fetch('http://localhost:3001/api/employees');
        if (!response.ok) throw new Error('Backend unavailable');
        
        const data = await response.json();
        setEmployees(data);
        setIsOffline(false);
      } catch (error) {
        console.warn("Backend tidak terdeteksi, menggunakan data Mock (Client-side).");
        // Fallback ke data mock constants.ts jika backend mati
        setEmployees(MOCK_EMPLOYEES);
        setIsOffline(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="flex items-center justify-center h-20 border-b border-slate-100 px-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800 leading-tight">SiPeka Jabar</h1>
                <p className="text-xs text-slate-500 font-medium">DISPARBUD PROV JABAR</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            <button
              onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
              className={`flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === 'dashboard' 
                  ? 'bg-emerald-50 text-emerald-700 font-semibold shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <LayoutDashboard className={`w-5 h-5 mr-3 ${activeTab === 'dashboard' ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
              Dashboard
            </button>
            <button
              onClick={() => { setActiveTab('employees'); setSidebarOpen(false); }}
              className={`flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === 'employees' 
                  ? 'bg-emerald-50 text-emerald-700 font-semibold shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Users className={`w-5 h-5 mr-3 ${activeTab === 'employees' ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
              Data Pegawai
            </button>
          </nav>

          {/* User Profile Snippet */}
          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <img src="https://picsum.photos/100/100" alt="Admin" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 truncate">Admin Disparbud</p>
                <p className="text-xs text-slate-500 truncate">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex flex-col">
              <h2 className="text-xl font-bold text-slate-800 hidden sm:block">
                {activeTab === 'dashboard' ? 'Overview' : 'Manajemen Pegawai'}
              </h2>
              {isOffline && (
                 <span className="text-[10px] text-amber-600 font-medium flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full w-fit">
                    <WifiOff className="w-3 h-3"/> Mode Offline (Mock Data)
                 </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6 lg:p-10">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
          ) : (
            activeTab === 'dashboard' ? (
              <Dashboard employees={employees} />
            ) : (
              <EmployeeList employees={employees} />
            )
          )}
        </div>

        {/* AI Chat Widget Overlay */}
        <AIChatWidget employees={employees} />
      </main>
    </div>
  );
}

export default App;