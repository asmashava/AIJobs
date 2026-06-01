import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';
import crypto from 'crypto-js';
import url from 'url';
import axios from 'axios';

class PayLink {
  config = {
    apiEndPoint: "",
    applicationId: "",
    applicationKey: "",
  };

  constructor({ apiEndPoint, applicationId, applicationKey }: any) {
    this.config = {
      apiEndPoint,
      applicationId,
      applicationKey,
    };
    if (Object.values(this.config).some((value) => value === "")) {
      throw new Error("Please provide all required configuration values");
    }
  }

  async createPaylink(request: any) {
    const requestBody = JSON.stringify(request);

    const payloadToSign = this.createPayloadToSign(this.config.apiEndPoint, requestBody);
    const signature = crypto
      .HmacSHA256(payloadToSign, this.config.applicationKey.trim())
      .toString(crypto.enc.Hex);

    const response = await axios.post(this.config.apiEndPoint, request, {
      headers: {
        Accept: "application/json",
        "IK-APPID": this.config.applicationId.trim(),
        "IK-SIGN": signature.trim(),
      },
    });
    const { responseCode, paylinkUrl, paylinkID, externalTransactionID } =
      response.data;
    return {
      responseCode,
      paylinkUrl,
      paylinkID,
      externalTransactionID,
    };
  }

  createPayloadToSign(urlPath: string, body: string = "") {
    const parsedUrl = new url.URL(urlPath);
    const basePath = parsedUrl.pathname;

    if (!basePath) throw new Error("No basePath in url");
    const payload = basePath + body;
    return payload.replace(/[\"']/g, "\\$&").replace(/\u0000/g, "\\0");
  }
}

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory store for PostgreSQL Mock Requirement
// "This Example 1 Job Profile is stored anonymously in Table 1: Non-AI Job Profiles using PostgreSQL DB."
const jobProfilesTable: any[] = [];
const paymentsTable: any[] = [];

const adminUsers = [
  { email: 'admin@kaziwai.com', password: 'changemenow', role: 'kadmin' },
  { email: 'kdba@kaziwai.com', password: 'changemenow', role: 'kdba' },
];

app.post('/api/profile', async (req, res) => {
  try {
    const profile = req.body;
    
    // Store profile in mock DB
    jobProfilesTable.push({
      id: Date.now(),
      ...profile
    });
    console.log('Saved to PostgreSQL (mock) Table: Non-AI Job Profiles:', profile);

    const prompt = `Given this user's current Job Profile, calculate a risk profile for this job being replaced by AI Automation.
    Job Profile: ${JSON.stringify(profile)}
    
    Calculate the Risk of Job Being Replaced by AI Automation (as a percentage, e.g. 80%) and the Timeline (e.g. "Within 2 years").
    Return ONLY a valid JSON object in exactly this format, with no markdown formatting:
    {
      "riskPercentage": 80,
      "timeline": "Within 2 years"
    }`;

    const resultText = await generateRiskProfile(prompt);
    const jsonResult = JSON.parse(resultText || "{}");

    res.json(jsonResult);
  } catch (error) {
    console.error('Error calculating risk profile:', error);
    res.status(500).json({ error: 'Failed to calculate risk profile' });
  }
});

async function generateRiskProfile(prompt: string, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      return response.text;
    } catch (error: any) {
      if (attempt === maxRetries) {
        console.error('Gemini API failed after retries, using fallback mock.', error);
        return JSON.stringify({ riskPercentage: 85, timeline: "Within 3 years" });
      }
      console.log(`Risk Profile Attempt ${attempt} failed, retrying...`);
      await new Promise(res => setTimeout(res, 2000 * attempt));
    }
  }
}

app.post('/api/transform', async (req, res) => {
  try {
    const { profile, gateway } = req.body;
    
    // Store mock payment
    paymentsTable.push({
      id: Date.now(),
      jobTitle: profile.jobTitle,
      gateway: gateway || 'paypal',
      amount: 49.99,
      date: new Date().toISOString()
    });

    const prompt = `Given this user's current Job Profile, generate a new AI Job Title and a transformation path recommendation.
    Job Profile: ${JSON.stringify(profile)}
    
    Include:
    - Recommended Training Institute (e.g. Coursera.org)
    - Course (e.g. IBM Generative AI Engineering Professional Certificate)
    - Skills Gained (an array of objects with 'category' and 'skill')
    - Tools Learned (an array of objects with 'category' and 'tool')
    
    Return ONLY a valid JSON object in exactly this format, with no markdown formatting:
    {
      "newJobTitle": "AI Development Engineer",
      "recommendedTrainingInstitute": "Coursera.org",
      "course": "IBM Generative AI Engineering Professional Certificate",
      "skillsGained": [
        { "category": "Data Wrangling", "skill": "Data Wrangling" }
      ],
      "toolsLearned": [
        { "category": "ChatGPT", "tool": "ChatGPT" }
      ]
    }`;

    const resultText = await generateTransformation(prompt);
    const jsonResult = JSON.parse(resultText || "{}");

    res.json(jsonResult);
  } catch (error) {
    console.error('Error generating transformation:', error);
    res.status(500).json({ error: 'Failed to generate transformation path' });
  }
});

async function generateTransformation(prompt: string, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      return response.text;
    } catch (error: any) {
      if (attempt === maxRetries) {
        console.error('Gemini API failed after retries, using fallback mock.', error);
        return JSON.stringify({
          newJobTitle: "AI Development Analyst",
          recommendedTrainingInstitute: "Coursera",
          course: "Prompt Engineering Specialization",
          skillsGained: [{ category: "AI Tools", skill: "Prompt Design" }],
          toolsLearned: [{ category: "LLMs", tool: "ChatGPT" }]
        });
      }
      console.log(`Transformation Attempt ${attempt} failed, retrying...`);
      await new Promise(res => setTimeout(res, 2000 * attempt));
    }
  }
}

app.post('/api/assistant/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    const contents = messages.map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // updated to a standard model
      contents: contents,
      config: {
        systemInstruction: "You are a helpful and expert AI assistant for Kaziwai's AIJobs app, helping users transition and upskill in their careers amid AI revolution. Provide short, concise, and helpful answers.",
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error("Assistant chat error:", error);
    res.status(500).json({ error: "Failed to process chat" });
  }
});

app.post('/api/assistant/tip', async (req, res) => {
  try {
    const { pathname } = req.body;
    let pageContext = 'a page within AIJobs';
    if (pathname === '/') pageContext = 'the landing page explaining the benefits of AIJobs';
    else if (pathname === '/signup') pageContext = 'the signup page';
    else if (pathname === '/login') pageContext = 'the login page';
    else if (pathname === '/profile') pageContext = 'the user profile page where they input current job details for AI transformation';
    else if (pathname === '/risk-analysis') pageContext = 'the risk analysis page showing AI impact on their current job';
    else if (pathname === '/pay') pageContext = 'the payment page to unlock full AI transformation plans';
    else if (pathname === '/result') pageContext = 'the transformation result page showing their new AI-proof career plan';
    else if (pathname === '/admin/dashboard') pageContext = 'the admin dashboard';

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a single, short, helpful 1-sentence tip (maximum 15 words) for a user currently viewing ${pageContext}. Do not include quotes or conversational filler. Keep it actionable and friendly.`,
      config: {
        temperature: 0.8,
      }
    });

    res.json({ tip: response.text });
  } catch (error) {
    console.error("AI Tip Error:", error);
    res.status(500).json({ error: "Failed to generate AI tip" });
  }
});

// Admin Auth
app.post('/api/gotyme/paylink', async (req, res) => {
  try {
    const apiEndPoint = "https://api.ikhokha.com/public-api/v1/api/payment";
    const ApplicationId = process.env.GOTYME_APP_ID || "Your Application Id Here";
    const ApplicationKey = process.env.GOTYME_APP_KEY || "Your Application Key Here";

    const payLink = new PayLink({
      apiEndPoint,
      applicationId: ApplicationId,
      applicationKey: ApplicationKey,
    });

    const host = req.get('host');
    const protocol = req.protocol;
    const isDev = process.env.NODE_ENV !== 'production';
    // Assume proxy handles HTTPS correctly, but let's use the origin header if possible
    const originUrl = req.get('origin') || `${protocol}://${host}`;

    const request = {
      entityID: Date.now().toString(),
      externalEntityID: Date.now().toString(),
      amount: 2000, // ZAR equivalent or default
      currency: "ZAR",
      requesterUrl: `${originUrl}/pay`,
      description: "AI Job Transformation Plan",
      paymentReference: Date.now().toString(),
      mode: "live",
      externalTransactionID: Date.now().toString(),
      urls: {
        callbackUrl: `${originUrl}/api/gotyme/callback`,
        successPageUrl: `${originUrl}/result?gotyme=success`,
        failurePageUrl: `${originUrl}/pay?gotyme=failure`,
        cancelUrl: `${originUrl}/pay?gotyme=cancel`,
      },
    };

    const response = await payLink.createPaylink(request);
    
    // Store mock payment as pending
    paymentsTable.push({
      id: response.externalTransactionID,
      jobTitle: req.body.profile?.jobTitle || 'Unknown',
      gateway: 'gotyme',
      amount: 20, // USD default display
      date: new Date().toISOString(),
      status: 'pending'
    });

    res.json(response);
  } catch (error: any) {
    console.error('Error creating GoTyme paylink:', error?.response?.data || error.message);
    res.status(500).json({ error: 'Failed to create paylink', details: error?.response?.data || error.message });
  }
});

app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;
  const user = adminUsers.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ token: 'mock-admin-token', role: user.role, email: user.email });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Admin Dashboard Reports
app.get('/api/admin/reports', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader !== 'Bearer mock-admin-token') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const formCount = jobProfilesTable.length;
  const profilesByJob = jobProfilesTable.reduce((acc, profile) => {
    acc[profile.jobTitle] = (acc[profile.jobTitle] || 0) + 1;
    return acc;
  }, {});

  const totalSales = paymentsTable.reduce((sum, p) => sum + p.amount, 0);
  const salesByGateway = paymentsTable.reduce((acc, p) => {
    acc[p.gateway] = (acc[p.gateway] || 0) + p.amount;
    return acc;
  }, {});

  res.json({
    profiles: {
      total: formCount,
      byJob: profilesByJob,
      recent: jobProfilesTable.slice(-10)
    },
    sales: {
      totalAmount: totalSales,
      transactions: paymentsTable.length,
      byGateway: salesByGateway,
      recent: paymentsTable.slice(-10)
    }
  });
});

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
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
