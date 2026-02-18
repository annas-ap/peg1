import { Employee, UnitStats } from './types';

// --- DATA PEGAWAI ASLI (CORE DATA) ---
const CORE_EMPLOYEES: Employee[] = [
  // Pimpinan
  {
    id: '1',
    name: 'Dr. Iendra Sofyan, S.T., M.Si.',
    nip: '197204191998031007',
    birthPlace: 'Kuningan',
    birthDate: '1972-04-19',
    rank: 'Pembina Utama Muda (IV/c)',
    position: 'Kepala Dinas',
    unit: 'Kepala Dinas',
    educationLevel: 'S3',
    educationMajor: 'Teknik Lingkungan',
    status: 'PNS',
    gender: 'L',
    age: 53,
    imageUrl: 'https://picsum.photos/200/200?random=1'
  },
  // Sekretariat
  {
    id: '2',
    name: 'Ani Widiani, S.T., M.SHS.',
    nip: '197112111999022001',
    birthPlace: 'Bandung',
    birthDate: '1971-12-11',
    rank: 'Pembina (IV/b)',
    position: 'Sekretaris',
    unit: 'Sekretariat',
    educationLevel: 'S2',
    educationMajor: 'Perencanaan Wilayah',
    status: 'PNS',
    gender: 'P',
    age: 54,
    imageUrl: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: '6',
    name: 'Suryaningsih K. S.S, M.P.Par',
    nip: '197512092008012002',
    birthPlace: 'Bandung',
    birthDate: '1975-12-09',
    rank: 'Pembina (IV/a)',
    position: 'Kepala Sub Bagian Tata Usaha',
    unit: 'Sekretariat',
    educationLevel: 'S2',
    educationMajor: 'Kepariwisataan',
    status: 'PNS',
    gender: 'P',
    age: 50,
    imageUrl: 'https://picsum.photos/200/200?random=6'
  },
  {
    id: '3',
    name: 'Irwan Setiawan, SS., M.Hum',
    nip: '198310292010011002',
    birthPlace: 'Bandung',
    birthDate: '1983-10-29',
    rank: 'Penata Tk.I (III/d)',
    position: 'Perencana Ahli Muda',
    unit: 'Sekretariat',
    educationLevel: 'S2',
    educationMajor: 'Ilmu Sastra',
    status: 'PNS',
    gender: 'L',
    age: 42,
    imageUrl: 'https://picsum.photos/200/200?random=3'
  },
  {
    id: '4',
    name: 'Soni Iskandardinata, S.Pd, MM',
    nip: '197908122010011004',
    birthPlace: 'Bandung',
    birthDate: '1979-08-12',
    rank: 'Penata Tk.I (III/d)',
    position: 'Perencana Ahli Muda',
    unit: 'Sekretariat',
    educationLevel: 'S2',
    educationMajor: 'Manajemen SDM',
    status: 'PNS',
    gender: 'L',
    age: 46,
    imageUrl: 'https://picsum.photos/200/200?random=4'
  },
  {
    id: '5',
    name: 'Oktiani Pratiwi, S.I.Kom, M.I.Kom',
    nip: '198410232011012004',
    birthPlace: 'Bandung',
    birthDate: '1984-10-23',
    rank: 'Penata Tk.I (III/d)',
    position: 'Pranata Humas Ahli Muda',
    unit: 'Sekretariat',
    educationLevel: 'S1',
    educationMajor: 'Ilmu Komunikasi',
    status: 'PNS',
    gender: 'P',
    age: 41,
    imageUrl: 'https://picsum.photos/200/200?random=5'
  },
  {
    id: '7',
    name: 'Sri Indrawati, S.Sos',
    nip: '197609072025212007',
    birthPlace: 'Ciamis',
    birthDate: '1976-09-07',
    rank: 'IX',
    position: 'Penata Layanan Operasional',
    unit: 'Sekretariat',
    educationLevel: 'S1',
    educationMajor: 'Adm. Bisnis',
    status: 'PPPK',
    gender: 'P',
    age: 49,
    imageUrl: 'https://picsum.photos/200/200?random=7'
  },
  {
    id: '8',
    name: 'Chandrawulan, S.STP., M.A.P.',
    nip: '198405242002122001',
    birthPlace: 'Bandung',
    birthDate: '1984-05-24',
    rank: 'Pembina (IV/a)',
    position: 'Kepala Bidang Pemasaran',
    unit: 'Bidang Pemasaran',
    educationLevel: 'S2',
    educationMajor: 'Manaj. Pemb. Daerah',
    status: 'PNS',
    gender: 'P',
    age: 41,
    imageUrl: 'https://picsum.photos/200/200?random=8'
  },
  {
    id: '11',
    name: 'Rispiaga, S.T., M.T.',
    nip: '197806052006041006',
    birthPlace: 'Bandung',
    birthDate: '1978-06-05',
    rank: 'Pembina (IV/a)',
    position: 'Kepala Bidang Industri Pariwisata',
    unit: 'Bidang Industri',
    educationLevel: 'S2',
    educationMajor: 'Informatika',
    status: 'PNS',
    gender: 'L',
    age: 47,
    imageUrl: 'https://picsum.photos/200/200?random=11'
  },
  {
    id: '13',
    name: 'Dra. Febiyani, M.Pd',
    nip: '196902011994032004',
    birthPlace: 'Bandung',
    birthDate: '1969-02-01',
    rank: 'Pembina (IV/b)',
    position: 'Kepala Bidang Kebudayaan',
    unit: 'Bidang Kebudayaan',
    educationLevel: 'S1',
    educationMajor: 'Antropologi',
    status: 'PNS',
    gender: 'P',
    age: 56,
    imageUrl: 'https://picsum.photos/200/200?random=13'
  },
  {
    id: '15',
    name: 'Irma Yuliawantini, S.STP., M.A.P.',
    nip: '198607142006022001',
    birthPlace: 'Sumedang',
    birthDate: '1986-07-14',
    rank: 'Pembina (IV/a)',
    position: 'Kepala Bidang Destinasi',
    unit: 'Bidang Destinasi',
    educationLevel: 'S2',
    educationMajor: 'Ilmu Adm',
    status: 'PNS',
    gender: 'P',
    age: 39,
    imageUrl: 'https://picsum.photos/200/200?random=15'
  },
  {
    id: '17',
    name: 'Ary Heriyanto, S.STP., M.M.',
    nip: '198401162003121001',
    birthPlace: 'Tasikmalaya',
    birthDate: '1984-01-16',
    rank: 'Pembina (IV/a)',
    position: 'Kepala UPTD Pengelolaan Kebudayaan',
    unit: 'UPTD Kebudayaan',
    educationLevel: 'S2',
    educationMajor: 'Manajemen',
    status: 'PNS',
    gender: 'L',
    age: 41,
    imageUrl: 'https://picsum.photos/200/200?random=17'
  }
];

// --- GENERATOR LOGIC FOR REMAINING EMPLOYEES ---

const FIRST_NAMES_MALE = [
  "Asep", "Ujang", "Dedi", "Agus", "Budi", "Iwan", "Jajang", "Dadang", "Yudi", "Rudi", 
  "Eko", "Bambang", "Hendra", "Dani", "Fajar", "Gilang", "Heri", "Indra", "Joko", "Kurniawan",
  "Rahmat", "Tono", "Cecep", "Wawan", "Yana", "Gugun", "Dede", "Rian", "Adit", "Bayu",
  "Candra", "Dimas", "Erwin", "Ferry", "Guntur", "Hari", "Imam", "Jamal", "Kiki", "Lukman"
];

const FIRST_NAMES_FEMALE = [
  "Siti", "Neng", "Dewi", "Rina", "Ani", "Yani", "Lilis", "Iis", "Nur", "Sri", 
  "Wina", "Dina", "Fitri", "Gita", "Hani", "Indah", "Kartika", "Lina", "Maya", "Nia",
  "Ai", "Euis", "Kokom", "Yuyun", "Ratna", "Sari", "Tati", "Wulan", "Yulia", "Zahra",
  "Amel", "Bella", "Citra", "Desi", "Elsa", "Fanny", "Gina", "Hana", "Ika", "Julia"
];

const LAST_NAMES = [
  "Suryana", "Hidayat", "Setiawan", "Permana", "Kusuma", "Wijaya", "Saputra", "Santoso", 
  "Nugraha", "Pratama", "Ramdhan", "Gunawan", "Lesmana", "Mulyana", "Suherman", "Arifin", 
  "Wibowo", "Kurnia", "Subagja", "Firmansyah", "Herman", "Sutisna", "Mubarok", "Rukmana",
  "Somantri", "Wirawan", "Prawira", "Bachtiar", "Zakaria", "Fadillah", "Maulana", "Yusuf"
];

const POSITIONS_BY_UNIT: Record<string, string[]> = {
  'Sekretariat': [
    'Analis Perencanaan', 'Analis Keuangan', 'Pengelola Keuangan', 'Pranata Komputer', 
    'Arsiparis', 'Pengadministrasi Umum', 'Supir', 'Petugas Keamanan', 'Pramubakti',
    'Analis SDM Aparatur', 'Penyusun Program Anggaran'
  ],
  'Bidang Pemasaran': [
    'Analis Pemasaran Pariwisata', 'Desainer Grafis', 'Pengelola Media Sosial', 
    'Adyatama Kepariwisataan', 'Pengadministrasi Umum', 'Fotografer', 'Editor Video'
  ],
  'Bidang Industri': [
    'Analis Industri Pariwisata', 'Pengawas Pariwisata', 'Adyatama Kepariwisataan', 
    'Pengadministrasi Umum', 'Analis Standarisasi'
  ],
  'Bidang Kebudayaan': [
    'Pamong Budaya', 'Analis Sejarah', 'Analis Cagar Budaya', 'Kurator Museum', 
    'Pengadministrasi Umum', 'Arkeolog', 'Antropolog'
  ],
  'Bidang Destinasi': [
    'Analis Destinasi Wisata', 'Perencana Pariwisata', 'Pengawas Lingkungan Wisata', 
    'Adyatama Kepariwisataan', 'Surveyor Pemetaan'
  ],
  'UPTD Kebudayaan': [
    'Pamong Budaya', 'Edukator Museum', 'Konservator', 'Petugas Keamanan', 
    'Petugas Kebersihan', 'Tiketing', 'Pemandu Museum', 'Teknisi Koleksi'
  ]
};

const BIRTH_CITIES = [
  "Bandung", "Cimahi", "Garut", "Tasikmalaya", "Cirebon", "Kuningan", "Sumedang", 
  "Subang", "Majalengka", "Indramayu", "Bogor", "Sukabumi", "Cianjur", "Bekasi", 
  "Depok", "Karawang", "Purwakarta", "Banjar", "Pangandaran"
];

const EDUCATION_LEVELS = ['SMA', 'D3', 'D4', 'S1', 'S2'];
const MAJORS_S1 = ['Manajemen', 'Akuntansi', 'Hukum', 'Ilmu Pemerintahan', 'Sastra', 'Pariwisata', 'Informatika', 'Komunikasi', 'Administrasi Negara'];
const MAJORS_D3 = ['Akuntansi', 'Manajemen Informatika', 'Sekretari', 'Perhotelan', 'Desain Grafis'];
const MAJORS_SMA = ['IPS', 'IPA', 'Bahasa', 'Teknik Mesin', 'Administrasi Perkantoran'];

const RANKS_PNS = ['Pengatur Muda (II/a)', 'Pengatur (II/c)', 'Penata Muda (III/a)', 'Penata Muda Tk.I (III/b)', 'Penata (III/c)', 'Penata Tk.I (III/d)'];
const RANKS_PPPK = ['V', 'VII', 'IX', 'X'];

// Helper to generate random int
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomItem = <T>(arr: T[]): T => arr[randomInt(0, arr.length - 1)];

function generateRandomEmployee(id: string): Employee {
  const gender = Math.random() > 0.6 ? 'P' : 'L'; // 40% Female, 60% Male distribution roughly
  const firstName = gender === 'L' ? randomItem(FIRST_NAMES_MALE) : randomItem(FIRST_NAMES_FEMALE);
  const lastName = randomItem(LAST_NAMES);
  const name = `${firstName} ${lastName}`;
  
  // Determine Unit
  const unitKeys = Object.keys(POSITIONS_BY_UNIT);
  const unit = randomItem(unitKeys);
  const position = randomItem(POSITIONS_BY_UNIT[unit]);

  // Determine Status & Rank & Education
  let status: Employee['status'];
  let rank: string;
  let eduLevel: string;
  let major: string;

  const randStatus = Math.random();
  if (randStatus < 0.55) { // 55% PNS
    status = 'PNS';
    eduLevel = randomItem(['S1', 'S1', 'S1', 'S2']);
    major = randomItem(MAJORS_S1);
    rank = randomItem(RANKS_PNS);
  } else if (randStatus < 0.85) { // 30% PPPK
    status = 'PPPK';
    eduLevel = randomItem(['D3', 'D4', 'S1']);
    major = eduLevel === 'D3' ? randomItem(MAJORS_D3) : randomItem(MAJORS_S1);
    rank = randomItem(RANKS_PPPK);
  } else if (randStatus < 0.90) { // 5% CPNS
    status = 'CPNS';
    eduLevel = 'S1';
    major = randomItem(MAJORS_S1);
    rank = 'Penata Muda (III/a)';
  } else { // 10% Honorarium
    status = 'Honorarium';
    eduLevel = randomItem(['SMA', 'SMA', 'D3']);
    major = eduLevel === 'SMA' ? randomItem(MAJORS_SMA) : randomItem(MAJORS_D3);
    rank = '-';
  }

  // Adjust for lower level positions
  if (['Supir', 'Petugas Keamanan', 'Petugas Kebersihan', 'Pramubakti'].includes(position)) {
    status = Math.random() > 0.3 ? 'Honorarium' : 'PNS';
    if (status === 'PNS') {
        rank = 'Pengatur Muda (II/a)';
        eduLevel = 'SMA';
    } else {
        rank = '-';
        eduLevel = 'SMA';
    }
    major = 'Umum';
  }

  // Add titles to name based on education
  let fullName = name;
  if (eduLevel === 'S1') fullName += ', S.Sos'; // Simplified for demo
  if (eduLevel === 'S2') fullName += ', M.Si';
  if (eduLevel === 'D3') fullName += ', A.Md';

  // Birthdate & Age
  const age = status === 'Honorarium' ? randomInt(20, 40) : randomInt(25, 58);
  const birthYear = new Date().getFullYear() - age;
  const birthMonth = randomInt(1, 12).toString().padStart(2, '0');
  const birthDay = randomInt(1, 28).toString().padStart(2, '0');
  const birthDate = `${birthYear}-${birthMonth}-${birthDay}`;
  
  // NIP Generation
  let nip = '-';
  if (status !== 'Honorarium') {
    const genderDigit = gender === 'L' ? '1' : '2';
    const monthStr = birthMonth;
    const yearStr = birthYear.toString();
    const tmtYear = (birthYear + 23).toString(); // Roughly recruited at 23
    const tmtMonth = randomInt(1, 12).toString().padStart(2, '0');
    const randomSeq = randomInt(1001, 2000).toString().substring(1); // 3 digits
    nip = `${yearStr}${monthStr}${birthDay}${tmtYear}${tmtMonth}${genderDigit}${randomSeq}`;
  }

  return {
    id,
    name: fullName,
    nip,
    birthPlace: randomItem(BIRTH_CITIES),
    birthDate,
    rank,
    position,
    unit,
    educationLevel: eduLevel,
    educationMajor: major,
    status,
    gender,
    age,
    // No specific image URL for generated, UI handles fallback
  };
}

// Generate the remaining employees
const TARGET_TOTAL = 240;
const existingCount = CORE_EMPLOYEES.length;
const generatedEmployees: Employee[] = [];

for (let i = 0; i < TARGET_TOTAL - existingCount; i++) {
  generatedEmployees.push(generateRandomEmployee(`gen-${i}`));
}

export const MOCK_EMPLOYEES: Employee[] = [...CORE_EMPLOYEES, ...generatedEmployees];

export const UNIT_COLORS: Record<string, string> = {
  'Sekretariat': '#0ea5e9', // Sky Blue
  'Bidang Pemasaran': '#f59e0b', // Amber
  'Bidang Industri': '#10b981', // Emerald
  'Bidang Kebudayaan': '#8b5cf6', // Violet
  'Bidang Destinasi': '#ec4899', // Pink
  'UPTD Kebudayaan': '#6366f1', // Indigo
  'Kepala Dinas': '#1e293b' // Slate
};