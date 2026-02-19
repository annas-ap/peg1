import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Users, Briefcase, Building2, UserCheck, ChevronRight, X } from 'lucide-react';
import { Employee } from '../types';

interface DashboardProps {
  employees: Employee[];
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

const Dashboard: React.FC<DashboardProps> = ({ employees }) => {
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);

  // Calculate Statistics
  const stats = useMemo(() => {
    const total = employees.length;
    const pns = employees.filter(e => e.status === 'PNS').length;
    const pppk = employees.filter(e => e.status === 'PPPK').length;
    const honorer = employees.filter(e => e.status === 'Honorarium').length;
    const cpns = employees.filter(e => e.status === 'CPNS').length;
    
    // Group by Unit
    const unitMap = employees.reduce((acc, curr) => {
      acc[curr.unit] = (acc[curr.unit] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const unitData = Object.entries(unitMap).map(([name, count]) => ({
      name,
      count
    })).sort((a, b) => b.count - a.count);

    // Group by Status
    const statusData = [
      { name: 'PNS', value: pns },
      { name: 'PPPK', value: pppk },
      { name: 'Honorarium', value: honorer },
      { name: 'CPNS', value: cpns }
    ].filter(item => item.value > 0);

    return { total, pns, pppk, honorer, cpns, unitData, statusData };
  }, [employees]);

  const handleBarClick = (data: any) => {
    if (data && data.activePayload && data.activePayload.length > 0) {
      setSelectedUnit(data.activePayload[0].payload.name);
    }
  };

  const filteredEmployees = useMemo(() => {
    if (!selectedUnit) return [];
    return employees.filter(e => e.unit === selectedUnit);
  }, [selectedUnit, employees]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total Pegawai</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.total}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">PNS</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.pns}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">PPPK</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.pppk}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Honorarium</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.honorer}</h3>
          </div>
        </div>
        {stats.cpns > 0 && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">CPNS</p>
              <h3 className="text-2xl font-bold text-slate-800">{stats.cpns}</h3>
            </div>
          </div>
        )}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart - Unit Distribution */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">Distribusi Pegawai per Unit</h3>
            {selectedUnit && (
              <button 
                onClick={() => setSelectedUnit(null)}
                className="text-xs flex items-center gap-1 text-slate-500 hover:text-red-500 transition-colors"
              >
                <X className="w-3 h-3" /> Reset Filter
              </button>
            )}
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={stats.unitData} 
                layout="vertical" 
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                onClick={handleBarClick}
                className="cursor-pointer"
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  width={150} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                  interval={0}
                />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#10b981" 
                  radius={[0, 4, 4, 0]} 
                  barSize={32}
                  activeBar={{ fill: '#059669' }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-400 mt-2 text-center italic">
            *Klik pada bar untuk melihat detail pegawai di unit tersebut
          </p>
        </div>

        {/* Pie Chart - Status Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Status Kepegawaian</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Selected Unit Employee Preview */}
      {selectedUnit && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in slide-in-from-top-4 duration-300">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-600" />
                {selectedUnit}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Menampilkan {filteredEmployees.length} pegawai dari unit ini
              </p>
            </div>
            <button 
              onClick={() => setSelectedUnit(null)}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEmployees.map((employee) => (
                <div 
                  key={employee.id} 
                  className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-emerald-200 hover:shadow-md transition-all duration-200 bg-white group"
                >
                  <img 
                    src={employee.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=random`} 
                    alt={employee.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 group-hover:border-emerald-100"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-slate-800 truncate group-hover:text-emerald-700">
                      {employee.name}
                    </h4>
                    <p className="text-xs text-slate-500 truncate">{employee.position}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        employee.status === 'PNS' ? 'bg-blue-50 text-blue-600' :
                        employee.status === 'PPPK' ? 'bg-amber-50 text-amber-600' :
                        employee.status === 'CPNS' ? 'bg-indigo-50 text-indigo-600' :
                        'bg-purple-50 text-purple-600'
                      }`}>
                        {employee.status}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
