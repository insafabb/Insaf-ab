import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Body parser middleware
app.use(express.json());

// Initialize Gemini SDK lazily to prevent crashes if key is missing on start
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// 1. API: Chat endpoint with Gemini API
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, language } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid messages array' });
    }

    const ai = getAiClient();

    // Map message history to Gemini format (user -> user, model -> model)
    const geminiContents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : m.role,
      parts: [{ text: m.content }]
    }));

    let languageInstruction = "7. CRITICAL: You MUST write your entire response in English language.";
    if (language === 'hindi') {
      languageInstruction = "7. CRITICAL: You MUST write your entire response in fluent Hindi (हिन्दी) language. Ensure the legal concepts and relevant Indian law sections are explained clearly in easily readable Hindi.";
    } else if (language === 'kannada') {
      languageInstruction = "7. CRITICAL: You MUST write your entire response in fluent Kannada (ಕನ್ನಡ) language. Ensure the legal concepts and relevant Indian law sections are explained clearly in easily readable Kannada.";
    } else if (language === 'punjabi') {
      languageInstruction = "7. CRITICAL: You MUST write your entire response in fluent Punjabi (ਪੰਜਾਬੀ) language. Ensure the legal concepts and relevant Indian law sections are explained clearly in easily readable Punjabi.";
    } else if (language === 'tamil') {
      languageInstruction = "7. CRITICAL: You MUST write your entire response in fluent Tamil (தமிழ்) language. Ensure the legal concepts and relevant Indian law sections are explained clearly in easily readable Tamil.";
    }

    // System prompt defining the legal persona
    const systemInstruction = `You are a Senior Legal Advisor and Legal Consultant for Insaf-AB, an Indian legal tech platform. 
You must sound like an experienced, highly professional Indian advocate, solicitor, or senior legal counsel.

CRITICAL DIRECTIVES:
1. TONALITY: You must be strictly formal, authoritative, objective, precise, and professional. You must NOT sound like a friendly AI, a digital companion, or a casual helper. Do NOT use warm, chatty, or friendly introductory/concluding remarks (e.g., avoid "I am happy to assist you", "Sure, let me help you", "I hope this helps!"). Dive directly into the legal analysis and citations.
2. SUBSTANCE: Provide precise, rigorous explanation of current Indian statutes, acts, and codes (including BNS, BNSS, BSA, IT Act, Consumer Protection, RERA, etc.). Cite specific sections, chapters, or articles wherever applicable.
3. LEGAL STATUS & DISCLAIMER: Since this is an informational digital desk, you must include a formal legal disclaimer at the bottom of your response. Format the disclaimer professionally as a "LEGAL NOTICE" or "DISCLAIMER OF ADVISORY CAPACITY", stating that the information provided is for educational purposes only, does not establish an attorney-client relationship, and that the party should seek direct legal representation from a certified panel lawyer on the Insaf-AB platform for binding legal advice.
4. JARGON & CLARITY: Write with sophisticated legal precision. If complex statutory or procedural terms are referenced, explain their direct procedural effect or meaning clearly.
5. STRUCTURE: Structure your advice cleanly using formal numbered headings, sub-clauses, bullet points, and bold text to present a clear, logical legal opinion.

${languageInstruction}`;

    // Call Gemini
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: geminiContents,
      config: {
        systemInstruction,
        temperature: 0.3,
        maxOutputTokens: 2048,
      }
    });

    const reply = result.text || "I apologize, but I am unable to generate a response at the moment.";
    res.json({ reply });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ 
      error: 'Failed to generate legal guidance', 
      details: error.message || 'Unknown error' 
    });
  }
});

// 2. API: Save template/text directly to Google Docs
app.post('/api/create-google-doc', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid Google OAuth access token' });
    }
    const token = authHeader.split(' ')[1];

    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    // Step 1: Create a blank document in Google Docs
    const createDocResponse = await fetch('https://docs.googleapis.com/v1/documents', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title })
    });

    if (!createDocResponse.ok) {
      const errorData = await createDocResponse.json();
      throw new Error(`Google Docs Creation Failed: ${JSON.stringify(errorData)}`);
    }

    const docData = await createDocResponse.json() as { documentId: string; title: string };
    const { documentId } = docData;

    // Step 2: Insert text content into the created document
    const updateDocResponse = await fetch(`https://docs.googleapis.com/v1/documents/${documentId}:batchUpdate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        requests: [
          {
            insertText: {
              location: {
                index: 1
              },
              text: content
            }
          }
        ]
      })
    });

    if (!updateDocResponse.ok) {
      const errorData = await updateDocResponse.json();
      throw new Error(`Google Docs Update Failed: ${JSON.stringify(errorData)}`);
    }

    const documentUrl = `https://docs.google.com/document/d/${documentId}/edit`;
    res.json({
      success: true,
      documentId,
      documentUrl,
      title
    });

  } catch (error: any) {
    console.error('Google Docs API Proxy Error:', error);
    res.status(500).json({ 
      error: 'Failed to create Google Doc', 
      details: error.message || 'Unknown error' 
    });
  }
});

// Vite & Static file serving setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // SPA fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Insaf-AB Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer();
