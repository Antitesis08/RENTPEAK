import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

// 1. Ambil URL database dari file .env
const connectionString = process.env.DATABASE_URL as string;

// 2. Buat jembatan koneksi (Pool) ke PostgreSQL
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 3. Masukkan adapter tersebut ke dalam PrismaClient
export const prisma = new PrismaClient({ adapter });