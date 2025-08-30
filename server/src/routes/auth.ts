
import express from 'express';
import User from '../models/User';
import jwt from 'jsonwebtoken';
import {OAuth2Client} from 'google-auth-library';
import dotenv from 'dotenv';

dotenv.config();
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

// In-memory OTP store (email -> otp). Replace with DB/email sending in production.
const otpStore = new Map<string,string>();

router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string') return res.status(400).json({ error: 'Email required' });
  const otp = Math.floor(100000 + Math.random()*900000).toString();
  otpStore.set(email, otp);
  console.log('OTP for', email, otp); // For demo - in prod email this OTP
  return res.json({ ok: true, message: 'OTP sent (check server logs in demo)' });
});

router.post('/verify-otp', async (req, res) => {
  const { email, otp, name } = req.body;
  if (!email || !otp) return res.status(400).json({ error: 'Email and OTP required' });
  const stored = otpStore.get(email);
  if (stored !== otp) return res.status(400).json({ error: 'Invalid OTP' });
  // find or create user
  let user = await User.findOne({ email });
  if (!user) user = await User.create({ email, name });
  const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
  otpStore.delete(email);
  return res.json({ token, user: { email: user.email, name: user.name, id: user._id } });
});

router.post('/google-login', async (req, res) => {
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ error: 'idToken required' });
  try {
    const ticket = await client.verifyIdToken({ idToken, audience: GOOGLE_CLIENT_ID });
    const payload = ticket.getPayload();
    if (!payload || !payload.email) return res.status(400).json({ error: 'Invalid token' });
    const email = payload.email;
    let user = await User.findOne({ email });
    if (!user) user = await User.create({ email, name: payload.name, google: true });
    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({ token, user: { email: user.email, name: user.name, id: user._id } });
  } catch (err:any) {
    return res.status(400).json({ error: 'Google token verification failed', details: err.message });
  }
});

export default router;
