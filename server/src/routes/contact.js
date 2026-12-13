import express from 'express';
import rateLimit from 'express-rate-limit';
import Message from '../models/Message.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 messages per window
  message: { success: false, error: 'Too many messages sent. Please try again later.' },
});

router.post('/', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required.',
      });
    }

    const saved = await Message.create({ name, email, subject, message });
    return res.status(201).json({
      success: true,
      message: 'Message received! Thanks for reaching out.',
      id: saved._id,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const firstError = Object.values(err.errors)[0]?.message || 'Invalid input';
      return res.status(400).json({ success: false, error: firstError });
    }
    console.error('Contact API Error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  }
});

export default router;
