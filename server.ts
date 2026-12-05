import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  FileFrameStore,
  decodeBase64Image,
  isValidSlotId,
  sanitizeBoardId,
} from './server/frameStore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const STORE_ROOT = path.resolve(__dirname, '.storage');

const frameStore = new FileFrameStore(STORE_ROOT);

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/frames', (req: Request, res: Response) => {
    const boardId = sanitizeBoardId(
      typeof req.query.board === 'string' ? req.query.board : undefined
    );
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      boardId,
      frames: frameStore.getBoardFrames(boardId),
    });
  });

  app.post('/api/frames/:slotId/upload', (req: Request, res: Response) => {
    const { slotId } = req.params;
    if (!isValidSlotId(slotId)) {
      res.status(400).json({ error: 'Unknown photo frame slot.' });
      return;
    }

    const body = req.body as {
      imageBase64?: unknown;
      caption?: unknown;
      boardId?: unknown;
    };

    if (typeof body?.imageBase64 !== 'string') {
      res.status(400).json({ error: 'Missing image data.' });
      return;
    }

    const buffer = decodeBase64Image(body.imageBase64);
    if (!buffer) {
      res.status(400).json({
        error: 'Image is invalid or exceeds the 5 MB upload limit.',
      });
      return;
    }

    const boardId = sanitizeBoardId(
      typeof body.boardId === 'string' ? body.boardId : undefined
    );
    const caption = typeof body.caption === 'string' ? body.caption : undefined;

    try {
      const result = frameStore.saveUploadedImage(boardId, slotId, buffer, caption);
      res.json({
        boardId,
        slotId,
        override: result.override,
        frames: result.frames,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to save uploaded photo.';
      res.status(400).json({ error: message });
    }
  });

  app.put('/api/frames/:slotId', (req: Request, res: Response) => {
    const { slotId } = req.params;
    if (!isValidSlotId(slotId)) {
      res.status(400).json({ error: 'Unknown photo frame slot.' });
      return;
    }

    const body = req.body as {
      imageUrl?: unknown;
      caption?: unknown;
      boardId?: unknown;
    };

    const imageUrl = typeof body?.imageUrl === 'string' ? body.imageUrl : '';
    const caption = typeof body?.caption === 'string' ? body.caption : undefined;
    const boardId = sanitizeBoardId(
      typeof body?.boardId === 'string' ? body.boardId : undefined
    );

    try {
      const result = frameStore.updateSlotMetadata(boardId, slotId, imageUrl, caption);
      res.json({
        boardId,
        slotId,
        override: result.override,
        frames: result.frames,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to update photo frame.';
      res.status(400).json({ error: message });
    }
  });

  app.delete('/api/frames/:slotId', (req: Request, res: Response) => {
    const { slotId } = req.params;
    if (!isValidSlotId(slotId)) {
      res.status(400).json({ error: 'Unknown photo frame slot.' });
      return;
    }

    const boardId = sanitizeBoardId(
      typeof req.query.board === 'string' ? req.query.board : undefined
    );

    try {
      const frames = frameStore.resetSlot(boardId, slotId);
      res.json({ ok: true, boardId, frames });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reset frame.';
      res.status(400).json({ error: message });
    }
  });

  app.get('/uploads/:filename', (req: Request, res: Response) => {
    const filePath = frameStore.getUploadFilePath(req.params.filename);
    if (!filePath || !fs.existsSync(filePath)) {
      res.status(404).send('Not found');
      return;
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(filePath);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
