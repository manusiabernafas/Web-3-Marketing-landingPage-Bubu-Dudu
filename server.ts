import * as dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  createCommunityMessage,
  createSavedEstimate,
  deleteCommunityMessageForUid,
  deleteSavedEstimateForUid,
  getOrCreateUser,
  likeCommunityMessage,
  listCommunityMessages,
  listSavedEstimatesForUid,
} from './src/db/queries.ts';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_MOODS = new Set(['bucin', 'rocket', 'diamond', 'smile']);

const SIMULATED_PRICE_USD = 0.00042;
const SIMULATED_SOL_PRICE_USD = 168;

async function startServer() {
  const app = express();
  const isProd = process.env['NODE_ENV'] === 'production';
  const port = Number(process.env['PORT'] || 3000);

  app.use(express.json({ limit: '100kb' }));

  // Public community messages feed
  app.get('/api/messages', async (_req, res) => {
    try {
      const messages = await listCommunityMessages(30);
      res.json({ messages });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal memuat pesan komunitas.';
      res.status(500).json({ error: message });
    }
  });

  // Create community message (authenticated)
  app.post('/api/messages', requireAuth, async (req: AuthRequest, res) => {
    try {
      const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      const rawMood = typeof req.body?.mood === 'string' ? req.body.mood.trim() : 'bucin';
      const rawAuthor = typeof req.body?.authorName === 'string' ? req.body.authorName.trim() : '';

      if (!rawMessage || rawMessage.length > 280) {
        res.status(400).json({ error: 'Pesan harus berisi 1 hingga 280 karakter.' });
        return;
      }

      const mood = ALLOWED_MOODS.has(rawMood) ? rawMood : 'bucin';
      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const fallbackName = req.user!.name ?? email.split('@')[0] ?? 'Bubu Fan';
      const authorName = (rawAuthor || fallbackName).slice(0, 40);

      const userRow = await getOrCreateUser(uid, email, fallbackName);
      const created = await createCommunityMessage({
        userId: userRow.id,
        authorName,
        mood,
        message: rawMessage,
      });

      res.status(201).json({
        message: {
          id: created.id,
          authorName: created.authorName,
          authorUid: uid,
          mood: created.mood,
          message: created.message,
          likesCount: created.likesCount,
          createdAt: created.createdAt,
        },
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal mengirim pesan.';
      res.status(500).json({ error: message });
    }
  });

  // Like a community message (authenticated)
  app.post('/api/messages/:id/like', requireAuth, async (req: AuthRequest, res) => {
    try {
      const messageId = Number.parseInt(String(req.params['id']), 10);
      if (!Number.isInteger(messageId) || messageId <= 0) {
        res.status(400).json({ error: 'ID pesan tidak valid.' });
        return;
      }

      const updated = await likeCommunityMessage(messageId);
      if (!updated) {
        res.status(404).json({ error: 'Pesan tidak ditemukan.' });
        return;
      }

      res.json({ id: updated.id, likesCount: updated.likesCount });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal menyukai pesan.';
      res.status(500).json({ error: message });
    }
  });

  // Delete own community message (authenticated)
  app.delete('/api/messages/:id', requireAuth, async (req: AuthRequest, res) => {
    try {
      const messageId = Number.parseInt(String(req.params['id']), 10);
      if (!Number.isInteger(messageId) || messageId <= 0) {
        res.status(400).json({ error: 'ID pesan tidak valid.' });
        return;
      }

      const deleted = await deleteCommunityMessageForUid(messageId, req.user!.uid);
      if (!deleted) {
        res.status(404).json({ error: 'Pesan tidak ditemukan atau bukan milikmu.' });
        return;
      }

      res.json({ deleted: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal menghapus pesan.';
      res.status(500).json({ error: message });
    }
  });

  // List saved calculator estimates (authenticated)
  app.get('/api/estimates', requireAuth, async (req: AuthRequest, res) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const name = req.user!.name ?? email.split('@')[0] ?? 'Bubu Fan';
      await getOrCreateUser(uid, email, name);
      const estimates = await listSavedEstimatesForUid(uid);
      res.json({ estimates });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal memuat riwayat kalkulasi.';
      res.status(500).json({ error: message });
    }
  });

  // Save a calculator estimate (authenticated)
  app.post('/api/estimates', requireAuth, async (req: AuthRequest, res) => {
    try {
      const currency = req.body?.currency === 'SOL' ? 'SOL' : 'USD';
      const amount = Number(req.body?.amount);
      const note = typeof req.body?.note === 'string' ? req.body.note.trim().slice(0, 80) : '';

      if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000) {
        res.status(400).json({ error: 'Nominal harus lebih dari 0.' });
        return;
      }

      const usdValue = currency === 'USD' ? amount : amount * SIMULATED_SOL_PRICE_USD;
      const estimatedBubudu = usdValue / SIMULATED_PRICE_USD;

      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const name = req.user!.name ?? email.split('@')[0] ?? 'Bubu Fan';
      const userRow = await getOrCreateUser(uid, email, name);

      const created = await createSavedEstimate({
        userId: userRow.id,
        currency,
        amount,
        usdValue,
        estimatedBubudu,
        note,
      });

      res.status(201).json({ estimate: created });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal menyimpan simulasi.';
      res.status(500).json({ error: message });
    }
  });

  // Delete saved estimate (authenticated)
  app.delete('/api/estimates/:id', requireAuth, async (req: AuthRequest, res) => {
    try {
      const estimateId = Number.parseInt(String(req.params['id']), 10);
      if (!Number.isInteger(estimateId) || estimateId <= 0) {
        res.status(400).json({ error: 'ID simulasi tidak valid.' });
        return;
      }

      const deleted = await deleteSavedEstimateForUid(estimateId, req.user!.uid);
      if (!deleted) {
        res.status(404).json({ error: 'Simulasi tidak ditemukan.' });
        return;
      }

      res.json({ deleted: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Gagal menghapus simulasi.';
      res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Bubu & Dudu server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
