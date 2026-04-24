import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';

const SECRET_KEY = process.env.JWT_SECRET || 'rahasia-negara-rentpeak';

// --- FITUR REGISTER ---
export const register = async (req: Request, res: Response) => {
  try {
    const { nama, email, NIK, password, peran } = req.body;

    // 1. Hash password biar aman
    const hashedPassword = await bcrypt.hash(password, 10);

    // 2. Simpan user ke database
    const newUser = await prisma.user.create({
      data: {
        nama,
        email,
        NIK,
        password: hashedPassword,
        peran: peran || 'CUSTOMER', // Default jadi customer
      },
    });

    res.status(201).json({ message: 'Registrasi berhasil!', data: newUser });
  } catch (error) {
    res.status(400).json({ error: 'Gagal registrasi. Email atau NIK mungkin sudah dipakai.' });
  }
};

// --- FITUR LOGIN ---
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // 1. Cari user berdasarkan email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ error: 'User tidak ditemukan!' });

    // 2. Cek apakah password cocok
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Password salah!' });

    // 3. Buat token JWT
    const token = jwt.sign(
      { id: user.id, peran: user.peran },
      SECRET_KEY,
      { expiresIn: '1d' } // Token berlaku 1 hari
    );

    res.json({ message: 'Login berhasil!', token });
  } catch (error) {
    res.status(500).json({ error: 'Terjadi kesalahan pada server.' });
  }
};