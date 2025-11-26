// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sheetsRouter } from './routes/sheets.js';
import { authRouter } from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: [
    'http://localhost:5173'
  ],
  credentials: true,
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api', sheetsRouter);

app.get('/', (req, res) => {
  res.send("POS Backend API Running");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
