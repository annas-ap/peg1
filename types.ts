export type EmployeeStatus = 'PNS' | 'CPNS' | 'PPPK' | 'Honorarium';
export type Gender = 'L' | 'P';

export interface Employee {
  id: string;
  name: string;
  nip: string;
  birthPlace: string;
  birthDate: string;
  rank: string; // Pangkat/Golongan
  position: string; // Jabatan
  unit: string; // Bidang/UPTD
  educationLevel: string; // S1, S2, etc.
  educationMajor: string;
  status: EmployeeStatus;
  gender: Gender;
  age: number;
  imageUrl?: string;
}

export interface UnitStats {
  name: string;
  count: number;
  color: string;
}

export interface DashboardStats {
  totalEmployees: number;
  totalPNS: number;
  totalPPPK: number;
  genderRatio: { male: number; female: number };
}