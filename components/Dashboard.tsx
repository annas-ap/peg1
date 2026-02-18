import React, { useMemo, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { Employee } from '../types';
import { Users, UserCheck, Briefcase, GraduationCap, TrendingUp, AlertCircle, Filter, X, ChevronRight, PieChart as PieIcon, Cake } from 'lucide-react';
import { UNIT_COLORS } from '../constants';

interface DashboardProps {
  employees: Employee[];
}

// Helper functions
const getShortUnitName = (fullUnit: string) => 
  fullUnit.replace('Bidang ', '').replace('UPTD ', 'UPTD ').replace('Kepala Dinas', 'Pimpinan');

type FilterType = 'unit' | 'gender' | 'education' | 'age';

interface ActiveFilter {
  type: FilterType;
  value: string;
}

const Dashboard: React.FC<DashboardProps> = ({ employees }) => {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter | null>(null);

  // --- DATA PROCESSING HELPERS ---

  // Filter Logic Core
  const filteredEmployees = useMemo(() => {
    if (!activeFilter) return employees;
    
    return employees.filter(e => {
      if (activeFilter.type === 'unit') {
        return getShortUnitName(e.unit) === activeFilter.value;
      }
      if (activeFilter.type === 'gender') {
        const genderLabel = e.gender === 'L' ? 'Laki-laki' : 'Perempuan';
        return genderLabel === activeFilter.value;
      }
      if (activeFilter.type === 'education') {
        return e.educationLevel === activeFilter.value;
      }
      if (activeFilter.type === 'age') {
        const age = e.age;
        if (activeFilter.value === '20-29') return age >= 20 && age <= 29;
        if (activeFilter.value === '30-39') return age >= 30 && age <= 39;
        if (activeFilter.value === '40-49') return age >= 40 && age <= 49;
        if (activeFilter.value === '50-55') return age >= 50 && age <= 55;
        if (activeFilter.value === '> 55') return age > 55;
      }
      return true;
    });
  }, [employees, activeFilter]);

  // Rule: If the chart corresponds to the active filter type, show FULL data (to allow switching context).
  // Otherwise, show FILTERED data (to show the impact of the filter).
  const getDataSource = (type: FilterType) => 
    activeFilter?.type === type ? employees : filteredEmployees;


  // 1. Unit Data
  const unitData = useMemo(() => {
    const source = getDataSource('unit');
    const counts: Record<string, number> = {};
    source.forEach(e => {
        const key = getShortUnitName(e.unit);
        counts[key] = (counts[key] || 0) + 1;
    });
    return Object.keys(counts).map(key => ({
      name: key,
      value: counts[key],
      fill: Object.entries(UNIT_COLORS).find(([k]) => k.includes(key === 'Pimpinan' ? 'Kepala' : key))?.[1] || '#94a3b8'
    }));
  }, [employees, filteredEmployees, activeFilter]);

  // 2. Gender Data
  const genderData = useMemo(() => {
    const source = getDataSource('gender');
    const male = source.filter(e => e.gender === 'L').length;
    const female = source.filter(e => e.gender === 'P').length;
    return [
      { name: 'Laki-laki', value: male, color: '#3b82f6' },
      { name: 'Perempuan', value: female, color: '#ec4899' }
    ];
  }, [employees, filteredEmployees, activeFilter]);

  // 3. Education Data
  const eduData = useMemo(() => {
     const source = getDataSource('education');
     const counts: Record<string, number> = {};
     source.forEach(e => {
         counts[e.educationLevel] = (counts[e.educationLevel] || 0) + 1;
     });
     const order = ['S3', 'S2', 'S1', 'D4', 'D3', 'SMA'];
     return order.filter(k => counts[k] || (activeFilter?.type === 'education')).map(key => ({
         name: key,
         value: counts[key] || 0
     }));
  }, [employees, filteredEmployees, activeFilter]);

  // 4. Age Data
  const ageData = useMemo(() => {
    const source = getDataSource('age');
    const groups = { '20-29': 0, '30-39': 0, '40-49': 0, '50-55': 0, '> 55': 0 };
    source.forEach(e => {
      if (e.age < 30) groups['20-29']++;
      else if (e.age < 40) groups['30-39']++;
      else if (e.age < 50) groups['40-49']++;
      else if (e.age <= 55) groups['50-55']++;
      else groups['> 55']++;
    });
    return Object.entries(groups).map(([name, value]) => ({ name, value }));
  }, [employees, filteredEmployees, activeFilter]);

  // 5. Stats (Always based on filteredEmployees)
  const stats = useMemo(() => {
    return {
      total: filteredEmployees.length,
      pns: filteredEmployees.filter(e => e.status === 'PNS').length,
      pppk: filteredEmployees.filter(e => e.status === 'PPPK').length,
      fungsional: filteredEmployees.filter(e => !e.position.toLowerCase().includes('kepala')).length
    };
  }, [filteredEmployees]);

  // 6. Retirees (Always based on filteredEmployees)
  const retirees = useMemo(() => {
    return filteredEmployees
      .filter(e => e.age >= 56)
      .sort((a, b) => b.age - a.age)
      .slice(0, 5);
  }, [filteredEmployees]);

  // 7. Birthdays (Always based on filteredEmployees)
  const birthdays = useMemo(() => {
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();
    
    return filteredEmployees.filter(e => {
        // e.birthDate is YYYY-MM-DD
        const [year, month, day] = e.birthDate.split('-').map(Number);
        return month === currentMonth && day === currentDay;
    });
  }, [filteredEmployees]);


  // --- INTERACTION HANDLERS ---

  const handleFilter = (type: FilterType, value: string) => {
    if (activeFilter?.type === type && activeFilter?.value === value) {
      setActiveFilter(null); // Toggle off
    } else {
      setActiveFilter({ type, value }); // Set new filter
      
      // Auto-scroll logic
      setTimeout(() => {
        const element = document.getElementById('employee-drilldown');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  };

  // Generic Opacity Helper
  const getOpacity = (type: FilterType, entryName: string) => {
    if (activeFilter?.type === type && activeFilter.value !== entryName) return 0.3;
    return 1;
  };

  const getStroke = (type: FilterType, entryName: string, defaultStroke = 'none') => {
     if (activeFilter?.type === type && activeFilter.value === entryName) return '#0f172a'; // Active border
     return defaultStroke;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      
      {/* Active Filter Banner */}
      {activeFilter && (
        <div className="bg-slate-800 text-white px-6 py-4 rounded-xl flex items-center justify-between shadow-lg sticky top-0 z-20 animate-in slide-in-from-top-2 border border-slate-700 mx-1 mt-2">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg shadow-lg bg-emerald-500 shadow-emerald-500/20`}>
              <Filter className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                Filter: {activeFilter.type === 'unit' ? 'Unit Kerja' : 
                         activeFilter.type === 'gender' ? 'Jenis Kelamin' : 
                         activeFilter.type === 'age' ? 'Kelompok Usia' : 'Pendidikan'}
              </p>
              <h3 className="font-bold text-lg leading-none mt-1">{activeFilter.value}</h3>
            </div>
          </div>
          <button 
            onClick={() => setActiveFilter(null)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors font-medium"
          >
            <X className="w-4 h-4" /> Reset Dashboard
          </button>
        </div>
      )}

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={activeFilter ? `Pegawai (${activeFilter.value})` : "Total Pegawai"} 
          value={stats.total} 
          icon={<Users className="w-6 h-6 text-white" />} 
          trend={activeFilter ? undefined : "+2.5%"}
          color="bg-emerald-500"
          isActive={!!activeFilter}
        />
        <StatCard 
          title="Pegawai PNS" 
          value={stats.pns} 
          icon={<UserCheck className="w-6 h-6 text-white" />} 
          subtext={activeFilter ? "Tefilter" : "Pegawai Negeri Sipil"}
          color="bg-blue-500" 
          isActive={!!activeFilter}
        />
        <StatCard 
          title="Pegawai PPPK" 
          value={stats.pppk} 
          icon={<Briefcase className="w-6 h-6 text-white" />} 
          subtext="P3K & Kontrak"
          color="bg-amber-500" 
          isActive={!!activeFilter}
        />
        <StatCard 
          title="Jabatan Fungsional" 
          value={stats.fungsional} 
          icon={<GraduationCap className="w-6 h-6 text-white" />} 
          subtext="Tenaga Ahli/Terampil"
          color="bg-violet-500" 
          isActive={!!activeFilter}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Unit Chart (Interactive) */}
        <div className={`lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border transition-all duration-300 relative overflow-hidden ${activeFilter?.type === 'unit' ? 'border-emerald-500 ring-4 ring-emerald-500/10' : 'border-slate-100'}`}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Distribusi Pegawai per Unit</h3>
              <p className="text-sm text-slate-500 mt-1">Klik batang grafik untuk memfilter dashboard.</p>
            </div>
          </div>
          
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={unitData} 
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                className="cursor-pointer"
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                    dataKey="value" 
                    radius={[6, 6, 0, 0]} 
                    barSize={40}
                    onClick={(data) => handleFilter('unit', data.name)}
                >
                  {unitData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.fill} 
                      fillOpacity={getOpacity('unit', entry.name)}
                      stroke={getStroke('unit', entry.name)}
                      strokeWidth={activeFilter?.type === 'unit' && activeFilter.value === entry.name ? 2 : 0}
                      className="transition-all duration-300 cursor-pointer"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gender Pie Chart (Interactive) */}
        <div className={`bg-white p-6 rounded-2xl shadow-sm border transition-all duration-300 ${activeFilter?.type === 'gender' ? 'border-emerald-500 ring-4 ring-emerald-500/10' : 'border-slate-100'}`}>
          <h3 className="text-lg font-bold text-slate-800 mb-6">Komposisi Gender</h3>
          <div className="h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  onClick={(data) => handleFilter('gender', data.name)}
                  className="cursor-pointer"
                >
                  {genderData.map((entry, index) => (
                    <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                        fillOpacity={getOpacity('gender', entry.name)}
                        stroke={getStroke('gender', entry.name)}
                        strokeWidth={activeFilter?.type === 'gender' && activeFilter.value === entry.name ? 2 : 0}
                        className="transition-all duration-300 outline-none"
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                    <span className="block text-2xl font-bold text-slate-800 animate-in zoom-in key={stats.total}">{stats.total}</span>
                    <span className="text-xs text-slate-500">Pegawai</span>
                </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Drill Down Employee List */}
      {activeFilter && (
        <div id="employee-drilldown" className="bg-slate-50 border border-slate-200 rounded-3xl p-6 lg:p-8 animate-in slide-in-from-bottom-6 duration-500 scroll-mt-24">
           <div className="flex justify-between items-end mb-6">
              <div>
                 <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Users className="w-5 h-5 text-emerald-600"/>
                    Daftar Pegawai: <span className="text-emerald-700">{activeFilter.value}</span>
                 </h3>
                 <p className="text-slate-500 mt-1 text-sm">Menampilkan hasil filter interaktif.</p>
              </div>
              <button className="text-emerald-600 text-sm font-semibold flex items-center gap-1 hover:text-emerald-700">
                 Lihat Semua <ChevronRight className="w-4 h-4"/>
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredEmployees.slice(0, 8).map(emp => (
                 <div key={emp.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
                    <img 
                      src={emp.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=random`} 
                      alt="" 
                      className="w-12 h-12 rounded-full object-cover border border-slate-100"
                    />
                    <div className="overflow-hidden">
                       <p className="font-bold text-slate-800 text-sm truncate">{emp.name}</p>
                       <p className="text-xs text-slate-500 truncate mb-1">{emp.position}</p>
                       <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          emp.status === 'PNS' ? 'bg-blue-50 text-blue-600' : 
                          emp.status === 'PPPK' ? 'bg-amber-50 text-amber-600' :
                          'bg-slate-100 text-slate-500'
                       }`}>
                          {emp.status}
                       </span>
                    </div>
                 </div>
              ))}
           </div>
           {filteredEmployees.length === 0 && (
             <div className="text-center py-10 text-slate-500">
               Tidak ada data pegawai untuk kategori ini.
             </div>
           )}
           {filteredEmployees.length > 8 && (
             <div className="mt-4 text-center">
                <span className="text-xs text-slate-400 font-medium bg-slate-100 px-3 py-1 rounded-full">
                   +{filteredEmployees.length - 8} pegawai lainnya
                </span>
             </div>
           )}
        </div>
      )}

      {/* Bottom Section: Age, Education, Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Age Demographics (Interactive) */}
         <div className={`bg-white p-6 rounded-2xl shadow-sm border transition-all duration-300 ${activeFilter?.type === 'age' ? 'border-emerald-500 ring-4 ring-emerald-500/10' : 'border-slate-100'}`}>
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600"/> Demografi Usia
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart 
                data={ageData} 
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                onClick={(data) => {
                  if (data && data.activePayload) {
                    handleFilter('age', data.activePayload[0].payload.name);
                  }
                }}
                className="cursor-pointer"
              >
                <defs>
                  <linearGradient id="colorAge" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9"/>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#10b981" 
                    fillOpacity={activeFilter && activeFilter.type !== 'age' ? 0.5 : 1}
                    fill="url(#colorAge)" 
                    animationDuration={1000} 
                    activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Education (Interactive) */}
        <div className={`bg-white p-6 rounded-2xl shadow-sm border ${activeFilter?.type === 'education' ? 'border-emerald-500 ring-4 ring-emerald-500/10' : 'border-slate-100'} transition-all duration-300`}>
          <h3 className="text-lg font-bold text-slate-800 mb-4">Pendidikan</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={eduData} 
                layout="vertical"
                className="cursor-pointer"
              >
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 600}} width={30} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar 
                    dataKey="value" 
                    radius={[0, 4, 4, 0]} 
                    barSize={20} 
                    animationDuration={1000} 
                    onClick={(data) => handleFilter('education', data.name)}
                >
                      {eduData.map((entry, index) => (
                        <Cell 
                            key={`cell-edu-${index}`} 
                            fill="#0ea5e9"
                            fillOpacity={getOpacity('education', entry.name)}
                            className="cursor-pointer transition-all duration-300"
                        />
                      ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lists: Birthdays & Retirements */}
        <div className="flex flex-col gap-6">
           {/* Birthday Widget */}
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-1">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                 <Cake className="w-5 h-5 text-pink-500"/> Ulang Tahun Hari Ini
              </h3>
              <div className="overflow-auto max-h-[200px] pr-2 custom-scrollbar">
                 {birthdays.length > 0 ? (
                    <div className="space-y-3">
                       {birthdays.map((emp) => (
                          <div key={emp.id} className="flex items-center gap-3 p-3 rounded-xl bg-pink-50/50 border border-pink-100">
                             <img src={emp.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=random`} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-white" />
                             <div className="overflow-hidden">
                                <p className="text-sm font-bold text-slate-800 truncate">{emp.name}</p>
                                <p className="text-xs text-pink-600 font-medium truncate">
                                   Ke-{emp.age} Tahun • {getShortUnitName(emp.unit)}
                                </p>
                             </div>
                          </div>
                       ))}
                    </div>
                 ) : (
                    <div className="flex flex-col items-center justify-center py-6 text-slate-400 text-sm bg-slate-50/50 rounded-xl border border-slate-100 border-dashed">
                       <Cake className="w-8 h-8 mb-2 text-slate-300 opacity-50" />
                       Tidak ada yang ulang tahun.
                    </div>
                 )}
              </div>
           </div>

           {/* Retirement Widget */}
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-1">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500"/> Persiapan Pensiun
              </h3>
              <div className="overflow-auto max-h-[200px] pr-2 custom-scrollbar">
                {retirees.length > 0 ? (
                  <div className="space-y-3">
                    {retirees.map((emp) => (
                      <div key={emp.id} className="flex items-center gap-3 p-2 rounded-lg bg-amber-50/50 border border-amber-100 animate-in slide-in-from-right-2">
                        <img src={emp.imageUrl} alt="" className="w-8 h-8 rounded-full object-cover"/>
                        <div className="overflow-hidden">
                            <p className="text-sm font-semibold text-slate-800 truncate">{emp.name}</p>
                            <p className="text-xs text-amber-700">{emp.age} Tahun - {emp.unit}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-6 text-slate-400 text-sm bg-slate-50/50 rounded-xl border border-slate-100 border-dashed">
                    <UserCheck className="w-8 h-8 mb-2 opacity-50"/>
                    Tidak ada pegawai {'>'} 55 tahun.
                  </div>
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, subtext, color, isActive }: any) => (
  <div className={`bg-white p-6 rounded-2xl shadow-sm border transition-all duration-300 hover:-translate-y-1 ${isActive ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-100'}`}>
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h4 className="text-3xl font-bold text-slate-800 mt-1 animate-in zoom-in">{value}</h4>
      </div>
      <div className={`p-3 rounded-xl shadow-lg shadow-slate-200 ${color} bg-opacity-90`}>
        {icon}
      </div>
    </div>
    {trend && (
      <div className="flex items-center text-emerald-600 text-sm font-medium bg-emerald-50 w-fit px-2 py-1 rounded-lg">
        <span>{trend}</span>
        <span className="ml-1 text-emerald-600">dari bulan lalu</span>
      </div>
    )}
    {subtext && (
       <div className="text-sm text-slate-400 font-medium">
        {subtext}
      </div>
    )}
  </div>
);

export default Dashboard;