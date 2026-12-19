import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Initialize Google GenAI SDK if API key is present
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// API Endpoints
app.post('/api/ai/risk-analysis', async (req, res) => {
  try {
    const { parcel, project } = req.body;
    
    if (!ai) {
      // Fallback response if API key is not configured
      return res.json({
        success: true,
        riskScore: parcel.riskScore || 35,
        riskLevel: 'Medium',
        prediction: 'Estimated 25 days delay due to title verification and local clearances.',
        recommendations: [
          'Verify co-sharer signatures on revenue records.',
          'Conduct joint joint-measurement survey with district surveyor.',
          'Expedite solatium calculation meeting.'
        ],
        mocked: true
      });
    }

    const prompt = `You are an expert AI Land Acquisition and Legal Risk Analyst for the Indian Government (SHORE System).
Analyze the following land parcel and infrastructure project for acquisition risk, potential delays, and actionable mitigation recommendations.

Project: ${JSON.stringify(project)}
Land Parcel: ${JSON.stringify(parcel)}

Return a strict JSON response with keys:
- riskScore (number between 0 and 100)
- riskLevel ("Low", "Medium", "High", "Critical")
- prediction (string summary of timeline delay risk)
- recommendations (array of 3-4 actionable mitigation steps)`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const result = JSON.parse(response.text || '{}');
    res.json({ success: true, ...result });
  } catch (error: any) {
    console.error('AI Risk Analysis Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/ai/grievance-assist', async (req, res) => {
  try {
    const { grievance, parcel } = req.body;

    if (!ai) {
      return res.json({
        success: true,
        suggestedResolution: 'Initiate formal arbitration under Section 64 of the Right to Fair Compensation and Transparency in Land Acquisition Act.',
        confidence: 'High',
        mocked: true
      });
    }

    const prompt = `You are a senior legal AI assistant for Indian Land Acquisition tribunals.
Grievance: ${JSON.stringify(grievance)}
Parcel Info: ${JSON.stringify(parcel)}

Provide a suggested legal resolution and response draft based on Indian land acquisition laws. Return JSON with keys: suggestedResolution (string), confidence (string).`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const result = JSON.parse(response.text || '{}');
    res.json({ success: true, ...result });
  } catch (error: any) {
    console.error('AI Grievance Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Vite middleware setup in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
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
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`SHORE server running on port ${PORT}`);
  });
}

startServer();
