import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Employee, EmployeeStatus } from '../types';
import { Search, Filter, MoreHorizontal, ChevronLeft, ChevronRight, Download, X, Briefcase, GraduationCap, MapPin, Calendar, BadgeCheck, Eye, EyeOff, Users } from 'lucide-react';
import { UNIT_COLORS } from '../constants';

interface EmployeeListProps {
  employees: Employee[];
}

// Komponen Helper untuk Highlight Teks Pencarian
const HighlightText = ({ text, highlight }: { text: string, highlight: string }) => {
  if (!highlight.trim()) return <>{text}</>;
  
  const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
  return (
    <>
      {parts.map((part, i) => 
        part.toLowerCase() === highlight.toLowerCase() ? 
        <span key={i} className="bg-emerald-100 text-emerald-700 font-bold px-0.5 rounded shadow-sm">{part}</span> : 
        part
      )}
    </>
  );
};

const EmployeeList: React.FC<EmployeeListProps> = ({ employees }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterUnit, setFilterUnit] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [highlightedUnit, setHighlightedUnit] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const itemsPerPage = 8;

  // Shortcut Keyboard Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const units = useMemo(() => ['All', ...Array.from(new Set(employees.map(e => e.unit)))], [employees]);
  const statuses = ['All', 'PNS', 'PPPK', 'CPNS', 'Honorarium'];

  const filteredEmployees = useMemo(() => {
    return employees.filter(employee => {
      const term = searchTerm.toLowerCase();
      const matchesSearch = 
        employee.name.toLowerCase().includes(term) ||
        employee.position.toLowerCase().includes(term) ||
        employee.nip.includes(term);
      const matchesUnit = filterUnit === 'All' || employee.unit === filterUnit;
      const matchesStatus = filterStatus === 'All' || employee.status === filterStatus;
      
      return matchesSearch && matchesUnit && matchesStatus;
    });
  }, [employees, searchTerm, filterUnit, filterStatus]);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterUnit, filterStatus]);

  // Hitung jumlah rekan se-unit untuk modal
  const unitMateCount = useMemo(() => {
    if (!selectedEmployee) return 0;
    return employees.filter(e => e.unit === selectedEmployee.unit && e.id !== selectedEmployee.id).length;
  }, [selectedEmployee, employees]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in duration-500">
        
        {/* Controls Header */}
        <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          <div className="relative w-full lg:w-96 group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Cari Nama, NIP, atau Jabatan... (Ctrl+K)"
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-sm transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-all animate-in zoom-in"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
          
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <div className="relative">
               <select 
                 className="appearance-none pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 cursor-pointer hover:bg-slate-50 transition-colors"
                 value={filterUnit}
                 onChange={(e) => setFilterUnit(e.target.value)}
               >
                 {units.map(u => <option key={u} value={u}>{u === 'All' ? 'Semua Unit' : u}</option>)}
               </select>
               <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
            </div>

            <div className="relative">
               <select 
                 className="appearance-none pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 cursor-pointer hover:bg-slate-50 transition-colors"
                 value={filterStatus}
                 onChange={(e) => setFilterStatus(e.target.value)}
               >
                 {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'Semua Status' : s}</option>)}
               </select>
               <BadgeCheck className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
            </div>
            
            <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm shadow-emerald-200">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">Pegawai</th>
                <th className="px-6 py-4">Jabatan & Unit</th>
                <th className="px-6 py-4">Status & Gol</th>
                <th className="px-6 py-4">Pendidikan</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedEmployees.length > 0 ? (
                paginatedEmployees.map((employee) => {
                  const isHighlighted = highlightedUnit === employee.unit;
                  const isDimmed = highlightedUnit && !isHighlighted;

                  return (
                    <tr 
                      key={employee.id} 
                      onClick={() => setSelectedEmployee(employee)}
                      className={`transition-all duration-300 group cursor-pointer border-l-4 ${
                        isHighlighted 
                          ? 'bg-amber-50 border-l-amber-400 shadow-sm scale-[1.01] z-10 relative' 
                          : isDimmed 
                            ? 'border-l-transparent opacity-40 grayscale-[0.8] hover:opacity-80 hover:grayscale-0'
                            : 'border-l-transparent hover:bg-emerald-50/30'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={employee.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=random`} 
                            alt="" 
                            className={`w-10 h-10 rounded-full object-cover border transition-transform group-hover:scale-105 ${isHighlighted ? 'border-amber-200 ring-2 ring-amber-100' : 'border-slate-200'}`}
                          />
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                               <HighlightText text={employee.name} highlight={searchTerm} />
                            </p>
                            <p className="text-xs text-slate-500 font-mono">
                               NIP: <HighlightText text={employee.nip} highlight={searchTerm} />
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                           <span className="text-sm text-slate-700 font-medium">
                              <HighlightText text={employee.position} highlight={searchTerm} />
                           </span>
                           <span 
                            className="text-xs px-2 py-0.5 rounded-full w-fit font-medium transition-colors"
                            style={{ 
                                backgroundColor: isHighlighted ? '#fef3c7' : `${UNIT_COLORS[employee.unit.replace('Bidang ', '').replace('UPTD ', 'UPTD ')] || '#e2e8f0'}20`,
                                color: isHighlighted ? '#b45309' : (UNIT_COLORS[employee.unit.replace('Bidang ', '').replace('UPTD ', 'UPTD ')] || '#64748b'),
                                border: isHighlighted ? '1px solid #fcd34d' : 'none'
                            }}
                           >
                             {employee.unit}
                             {isHighlighted && <span className="ml-1">✨</span>}
                           </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${
                            employee.status === 'PNS' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 
                            employee.status === 'PPPK' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                            'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}>
                            {employee.status}
                          </span>
                          <p className="text-xs text-slate-500">{employee.rank}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-600">
                          <span className="font-semibold text-slate-800">{employee.educationLevel}</span> - {employee.educationMajor}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-emerald-600 p-2 rounded-lg hover:bg-emerald-50 transition-colors">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center">
                        <div className="p-4 bg-slate-50 rounded-full mb-3">
                            <Search className="w-8 h-8 text-slate-300" />
                        </div>
                        <p className="font-medium text-slate-600">Tidak ada data pegawai yang ditemukan.</p>
                        <p className="text-sm text-slate-400 mt-1">Coba kata kunci lain atau ubah filter.</p>
                        {searchTerm && (
                            <button 
                                onClick={() => setSearchTerm('')}
                                className="mt-4 text-sm text-emerald-600 font-medium hover:underline"
                            >
                                Hapus Pencarian
                            </button>
                        )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
          <p className="text-sm text-slate-500">
            Menampilkan <span className="font-semibold text-slate-800">{filteredEmployees.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}</span> sampai <span className="font-semibold text-slate-800">{Math.min(currentPage * itemsPerPage, filteredEmployees.length)}</span> dari <span className="font-semibold text-slate-800">{filteredEmployees.length}</span> data
          </p>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-white hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-white hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setSelectedEmployee(null)} />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Modal Header Background */}
            <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-600 relative">
               <button 
                onClick={() => setSelectedEmployee(null)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
               >
                 <X className="w-5 h-5" />
               </button>
            </div>

            {/* Profile Content */}
            <div className="px-8 pb-8">
              <div className="relative flex justify-between items-end -mt-12 mb-6">
                <img 
                  src={selectedEmployee.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedEmployee.name)}&background=random`} 
                  alt="" 
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                />
                <div className="mb-1">
                   <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                          selectedEmployee.status === 'PNS' ? 'bg-blue-100 text-blue-700' : 
                          selectedEmployee.status === 'PPPK' ? 'bg-amber-100 text-amber-700' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                      {selectedEmployee.status}
                   </span>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">{selectedEmployee.name}</h2>
                <p className="text-slate-500 font-mono text-sm mt-1">{selectedEmployee.nip}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                   <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-400 font-semibold uppercase">Jabatan & Unit</p>
                        <p className="text-sm font-medium text-slate-700">{selectedEmployee.position}</p>
                        
                        <div className="flex items-center gap-2 mt-2">
                           <p className="text-xs px-2 py-0.5 bg-slate-100 rounded text-slate-600">{selectedEmployee.unit}</p>
                           
                           {/* Dedicated Highlight Toggle Button */}
                           <button 
                             onClick={() => {
                               setHighlightedUnit(prev => prev === selectedEmployee.unit ? null : selectedEmployee.unit);
                             }}
                             className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all shadow-sm ${
                               highlightedUnit === selectedEmployee.unit
                                 ? 'bg-amber-100 text-amber-700 border border-amber-200 hover:bg-amber-200'
                                 : 'bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-100'
                             }`}
                           >
                             {highlightedUnit === selectedEmployee.unit ? (
                               <>
                                 <EyeOff className="w-3 h-3" /> Hapus Sorotan
                               </>
                             ) : (
                               <>
                                 <Eye className="w-3 h-3" /> Sorot Rekan Unit
                               </>
                             )}
                           </button>
                        </div>
                        
                        {/* Unit Mates Info */}
                        <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                           <Users className="w-3 h-3"/>
                           <span>{unitMateCount} rekan kerja lain di unit ini</span>
                        </div>
                      </div>
                   </div>

                   <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <BadgeCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-semibold uppercase">Pangkat / Gol</p>
                        <p className="text-sm font-medium text-slate-700">{selectedEmployee.rank}</p>
                      </div>
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-semibold uppercase">Pendidikan</p>
                        <p className="text-sm font-medium text-slate-700">{selectedEmployee.educationLevel} - {selectedEmployee.educationMajor}</p>
                      </div>
                   </div>

                   <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-semibold uppercase">Kelahiran</p>
                        <p className="text-sm font-medium text-slate-700">{selectedEmployee.birthPlace}, {selectedEmployee.birthDate}</p>
                        <p className="text-xs text-slate-500">{selectedEmployee.age} Tahun</p>
                      </div>
                   </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;