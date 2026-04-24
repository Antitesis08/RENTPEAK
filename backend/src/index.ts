import express from 'express';
import authRoutes from './routes/authRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware wajib agar sistem bisa membaca data JSON yang dikirim user
app.use(express.json());

// Sambungkan rute auth yang tadi dibuat
app.use('/api/auth', authRoutes);

// Rute tes buat ngecek server idup atau nggak
app.get('/', (req, res) => {
  res.send('🚀 Backend RENTPEAK is running!');
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server RENTPEAK ngegas di http://localhost:${PORT}`);
});