
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth';
import notesRouter from './routes/notes';

dotenv.config();
const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/notes', notesRouter);

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/note_app';

mongoose.connect(MONGO).then(()=>{
  console.log('Mongo connected');
  app.listen(PORT, ()=> console.log('Server listening on', PORT));
}).catch(err=>{
  console.error('Mongo connection error', err);
});
