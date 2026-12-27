import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const VALID_TONES = new Set(['Professional', 'Concise', 'Impact-Focused']);
const VALID_KINDS = new Set(['bio', 'aboutBio', 'project', 'experience']);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/enhance', async (req: Request, res: Response) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const tone = typeof req.body?.tone === 'string' ? req.body.tone : 'Professional';
    const kind = typeof req.body?.kind === 'string' ? req.body.kind : 'bio';

    if (!text) {
      res.status(400).json({ error: 'Please enter some text before enhancing.' });
      return;
    }
    if (text.length > 2000) {
      res.status(400).json({ error: 'Text must be 2,000 characters or fewer.' });
      return;
    }
    if (!VALID_TONES.has(tone)) {
      res.status(400).json({ error: 'Invalid tone selected.' });
      return;
    }
    if (!VALID_KINDS.has(kind)) {
      res.status(400).json({ error: 'Invalid field type.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Check your Settings > Secrets panel.',
      });
      return;
    }

    const fieldLabel =
      kind === 'bio'
        ? 'portfolio hero bio (2 concise sentences)'
        : kind === 'aboutBio'
          ? 'portfolio about-me paragraph (2-3 sentences)'
          : kind === 'project'
            ? 'portfolio project description (1-2 crisp sentences)'
            : 'portfolio work experience summary (1-2 crisp sentences)';

    const toneGuidance =
      tone === 'Professional'
        ? 'polished, credible, senior engineering & design voice'
        : tone === 'Concise'
          ? 'ultra-tight, direct, punchy, minimum fluff'
          : 'outcome-oriented, highlighting tangible impact, craft, and results without inventing fake metrics';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are an expert portfolio copy editor. Rewrite the user-provided text directly and return ONLY the improved copy with no quotes, markdown formatting, preamble, or commentary. Preserve all truthful facts and never fabricate numbers or employers.',
        input: `Rewrite this ${fieldLabel} in a ${tone} tone (${toneGuidance}):\n\n${text}`,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const enhancedText = interaction.output_text?.trim();
      if (!enhancedText) {
        res.status(502).json({ error: 'No enhanced copy was returned. Please try again.' });
        return;
      }

      res.json({ enhancedText });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Upstream error';
      if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
        res.status(403).json({
          error: 'API key was rejected. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error: 'Rate limit reached. Please wait a moment and try again.',
        });
        return;
      }
      console.error('Enhance API error:', err);
      res.status(502).json({ error: 'Unable to enhance text right now. Please try again.' });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`protobuild server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start protobuild server:', err);
  process.exit(1);
});
