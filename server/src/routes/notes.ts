
import express from 'express';
import Note from '../models/Note';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = express.Router();

router.use(requireAuth);

router.get('/', async (req: AuthRequest, res) => {
  const userId = req.user.id;
  const notes = await Note.find({ userId }).sort({ createdAt: -1 });
  res.json({ notes });
});

router.post('/', async (req: AuthRequest, res) => {
  const userId = req.user.id;
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const note = await Note.create({ userId, title, content });
  res.json({ note });
});

router.delete('/:id', async (req: AuthRequest, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  const note = await Note.findOneAndDelete({ _id: id, userId });
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json({ ok: true });
});

export default router;
