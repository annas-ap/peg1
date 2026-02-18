import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' })); // Limit besar untuk menerima context data pegawai

// --- MOCK DATA GENERATOR (Server Side) ---
// Kita memindahkan logika generasi data ke server agar menjadi "Single Source of Truth"
const FIRST_NAMES = ["Asep", "Ujang", "Dedi", "Agus", "Budi", "Siti", "Neng", "Dewi", "Rina", "Ani"];
const LAST_NAMES = ["Suryana", "Hidayat", "Setiawan", "Permana", "Kusuma"];
const UNITS = ['Sekretariat', 'Bidang Pemasaran', 'Bidang Industri', 'Bidang Kebudayaan', 'Bidang Destinasi', 'UPTD Kebudayaan'];

const generateEmployees = () => {
  const employees = [];
  for (let i = 1; i <= 50; i++) {
    const unit = UNITS[Math.floor(Math.random() * UNITS.length)];
    employees.push({
      id: `server-${i}`,
      name: `${FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]} ${LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)]}`,
      nip: `198${Math.floor(Math.random() * 9)}01012010011${Math.floor(Math.random() * 999)}`,
      position: 'Staf Pelaksana',
      unit: unit,
      status: Math.random() > 0.7 ? 'PPPK' : 'PNS',
      rank: 'Penata Muda (III/a)',
      educationLevel: 'S1',
      educationMajor: 'Manajemen',
      age: Math.floor(Math.random() * (50 - 25 + 1) + 25),
      gender: Math.random() > 0.5 ? 'L' : 'P',
      birthDate: '1990-01-01',
      birthPlace: 'Bandung'
    });
  }
  return employees;
};

// Cache data di memory server
let SERVER_DATA = generateEmployees();

// --- ENDPOINTS ---

// 1. Get All Employees
app.get('/api/employees', (req, res) => {
  res.json(SERVER_DATA);
});

// 2. AI Chat Endpoint (Secure Proxy)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, context } = req.body;
    
    // Pastikan API Key ada di environment server
    if (!process.env.API_KEY) {
      return res.status(500).json({ error: "Server API_KEY not configured" });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const systemPrompt = `
      Anda adalah asisten AI "SiPeka" (Sistem Kepegawaian) Dinas Pariwisata Jawa Barat.
      
      DATA KONTEKS PEGAWAI:
      ${JSON.stringify(context)}

      INSTRUKSI:
      1. Jawab pertanyaan user berdasarkan data di atas.
      2. Gunakan bahasa Indonesia formal dan ramah.
      3. Format jawaban menggunakan Markdown yang rapi.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: systemPrompt + "\n\nUser Question: " + message }] }
      ]
    });

    res.json({ text: response.text });

  } catch (error) {
    console.error("Backend AI Error:", error);
    res.status(500).json({ error: "Failed to process AI request" });
  }
});

app.listen(PORT, () => {
  console.log(`SiPeka Backend running on http://localhost:${PORT}`);
});
