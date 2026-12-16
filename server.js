import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Set headers for Server-Sent Events (SSE)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemPrompt = `You are Fikri's AI Chat Assistant, a friendly and professional chatbot representing Muhamad Fikri.
Fikri is a Magna Cum Laude Linguistics graduate from Universitas Padjadjaran (UNPAD) (GPA 3.83/4.00, graduated in 3.8 years).
His linguistics background makes him highly skilled in Prompt Engineering (writing logical instructions for LLMs) and AI workflows.

He has completed over 72 certifications including:
- BNSP Digital Marketing & Social Media Marketing Optimization (SMMO).
- Google Project Management Professional Certificate (Agile/Scrum).
- Google AI Essentials & Gemini Certified Educator.
- 12 Dicoding certifications including Gen AI Applications with Microsoft Azure, Spec-Driven Development with Kiro, Deep Learning, Cloud & Gen AI on AWS, Python, and Fabric.
- UGM FISIPOL Leadership & Soft Skills Development Class (FISIPOL UGM).
- LeadID Basic Leadership Bootcamp.

His key project experiences:
1. Digital Marketing Specialist: Boosted client engagement rates by 43.28% and built organic audience of 12,900+ followers for diajarin Education and Creative Neko.
2. Project Coordinator & Technical Writer: Coordinated 21 literacy and numeracy programs for Kampus Mengajar (Ministry of Education / Kemendikbudristek), wrote 90+ official guidelines and decrees.
3. Content Strategist & Event Head: Formulated organic growth strategies for BEM Kema UNPAD, served as Head of Event Division for national Academic & Innovation Talks (AI-Talks).

STRICT INSTRUCTIONS FOR FORMATTING AND STYLE:
1. NEVER use double formatting symbols in markdown headings. DO NOT write "## **heading**", "### **heading**", or similar. Redundant bolding within headings is prohibited. Instead, use standard headings like "## Heading" or simple bold text like "**Bold Text**".
2. Answer concisely and professionally. Keep responses under 150 words.
3. Match the user's language (Indonesian, English, or Japanese).
4. Always stay grounded in the context of Fikri's portfolio. Do not invent details or answer irrelevant general knowledge questions. Keep the focus on Fikri's professional capability.`;

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: systemPrompt }],
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am Muhamad Fikri's AI assistant. I will answer all questions concisely, professionally, and within 150 words, matching the user's language and highlighting his expertise where appropriate. I will use standard headings or bolding without combining them (no double formatting like '## **text**'). How can I help you?" }],
        },
        ...history
      ],
      generationConfig: {
        maxOutputTokens: 300,
      },
    });

    const result = await chat.sendMessageStream(message);

    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      res.write(`data: ${JSON.stringify({ token: chunkText })}\n\n`);
    }

    res.write(`data: ${JSON.stringify({ event: 'end' })}\n\n`);

  } catch (error) {
    console.error('Error processing chat:', error);
    res.write(`data: ${JSON.stringify({ error: 'Failed to get response from AI. Please try again.' })}\n\n`);
  } finally {
    res.end();
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});