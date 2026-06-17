import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';
import crypto from 'crypto-js';
import url from 'url';
import axios from 'axios';
import nodemailer from 'nodemailer';
import { jobMappings } from './src/jobMappingData';

let emailTransporter: nodemailer.Transporter | null = null;
nodemailer.createTestAccount().then((account) => {
  emailTransporter = nodemailer.createTransport({
    host: account.smtp.host,
    port: account.smtp.port,
    secure: account.smtp.secure,
    auth: { user: account.user, pass: account.pass },
  });
}).catch(err => console.error("Failed to create ethereal account", err));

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

let aiClient: GoogleGenAI | null = null;

function getAIClient() {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '50mb' }));

// In-Memory store for PostgreSQL Mock Requirement
// "This Example 1 Job Profile is stored anonymously in Table 1: Non-AI Job Profiles using PostgreSQL DB."
const jobProfilesTable: any[] = [];
const paymentsTable: any[] = [];

const adminUsers = [
  { email: 'admin@kaziwai.com', password: 'changemenow', role: 'kadmin' },
  { email: 'kdba@kaziwai.com', password: 'changemenow', role: 'kdba' },
];

app.post('/api/send-email', async (req, res) => {
  const { emailAddress, pdfBase64 } = req.body;
  if (!emailAddress || !pdfBase64) {
    return res.status(400).json({ error: 'Missing emailAddress or pdf data' });
  }

  try {
    const pdfBuffer = Buffer.from(pdfBase64.split(',')[1] || pdfBase64, 'base64');
    
    if (emailTransporter) {
      const info = await emailTransporter.sendMail({
        from: '"AIJobs" <no-reply@aijobs.com>',
        to: emailAddress,
        subject: 'Your Customized Career Transformation Path',
        text: 'Hello, please find your AI-Agnostic Resume attached.',
        html: '<p>Hello, please find your <b>AI-Agnostic Resume</b> attached.</p>',
        attachments: [
          {
            filename: 'AI_Agnostic_Resume.pdf',
            content: pdfBuffer,
            contentType: 'application/pdf',
          }
        ]
      });
      console.log('Message sent: %s', info.messageId);
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
      res.json({ success: true, previewUrl: nodemailer.getTestMessageUrl(info) });
    } else {
      console.warn('Email transporter not ready, mocking send.');
      res.json({ success: true, mocked: true });
    }
  } catch (error: any) {
    console.error('Email send failed:', error);
    res.status(500).json({ error: error.message });
  }
});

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
  const ai = getAIClient();
  if (!ai) {
    console.log("No GEMINI_API_KEY present, using mock risk profile.");
    return JSON.stringify({ riskPercentage: 85, timeline: "Within 3 years" });
  }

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

    const mapping = jobMappings.find(
      (m) =>
        m.originalTitle.toLowerCase() === profile.jobTitle.toLowerCase() ||
        m.category.toLowerCase() === profile.jobTitle.toLowerCase()
    );

    const mappingInfo = mapping
      ? `BASE TRANSFORMATION TARGET:
    - New Job Title: ${mapping.newJobTransformation}
    - Institute: ${mapping.institute}
    - Course: ${mapping.course}
    - Primary Technical Shifts: ${mapping.technical}
    - Primary Strategic Shifts: ${mapping.strategic}
    - Primary Operational Shifts: ${mapping.operational}`
      : `BASE TRANSFORMATION TARGET:
    - You must invent a highly plausible "AI-Augmented" or "Autonomous" job title that naturally evolves from "${profile.jobTitle}".
    - Invent a futuristic AI institute and specific certification course.`;

    const prompt = `You are an expert AI Career Transition Architect. Given the user's current Job Profile and the BASE TRANSFORMATION TARGET, generate a tailored and highly convincing AI Transformation Professional Resume.

    CURRENT USER PROFILE:
    ${JSON.stringify(profile, null, 2)}
    
    ${mappingInfo}
    
    CRITICAL INSTRUCTIONS: 
    1. EXPLICITLY BLEND THE DATA: Take the user's current competencies (competency1, competency2, competency3) and past experiences, and intelligently upgrade/translate them into the new AI context using the Base Transformation Target skills as inspiration. The output MUST feel like their actual past profile was "levelled up" for the AI era.
    2. RESUME FORMAT: The output MUST be in the format of a futuristic "AI-Augmented Resume" (set in 2026-2027).
    3. If baseline data is provided above, you MUST explicitly use the provided New Job Title, Institute, Course, and heavily weave the technical/strategic/operational shifts into the resume fields.
    4. NO REAL BRAND NAMES: DO NOT use any real-world brand names such as Coursera, Harvard, IBM, Udemy, edX, etc. for any institutions. Instead use futuristic, fictional institutes (e.g., Global Academy for Autonomous Systems).
    5. BE COMPREHENSIVE: Include multiple skills, specific AI tools, and adapt their reported projects into an AI context.
    
    Return ONLY a valid JSON object in exactly this format, with no markdown formatting:
    {
      "newJobTitle": "AI-Augmented Marketing Strategist",
      "professionalSynopsis": "Future-ready professional with native fluency in generative AI workflows. Successfully transitioned from traditional [User's Old Job] to orchestrating autonomous agents...",
      "futuristicSkillsMatrix": [
        { "category": "AI Collaboration & Governance", "skills": ["LLM Prompt Engineering", "Autonomous Agent Orchestration", "[Upgrade of their Competency 1]"] }
      ],
      "certifiedEducation": [
        { "credential": "[New Course Name]", "institution": "[New Institute Name]", "focus": "[Relevant Focus]", "year": "2026" }
      ],
      "professionalExperience": [
        { "title": "[New Job Title]", "organization": "Decentralized DAO", "duration": "Jan 2025 – Present", "achievements": ["[Achievement upgrading their Work Exp 1]", "[Achievement upgrading their Work Exp 2]"] }
      ],
      "projects": [
        { "title": "[AI evolution of their Recent Project]", "description": "Designed an AI agent..." }
      ],
      "technicalTools": [
        { "category": "AI Frameworks", "tools": "LangChain, Vector Stores, Custom Tools" }
      ],
      "adaptabilityMetrics": [
        "AI Literacy Score (Certified): 98th percentile"
      ],
      "languagesAndInterfaces": [
        "Neural APIs: GPT integration (read/write)"
      ],
      "philosophy": "I do not compete with AI. I compete with professionals who fear it."
    }`;

    const resultText = await generateTransformation(prompt, profile, mapping);
    const jsonResult = JSON.parse(resultText || "{}");

    res.json(jsonResult);
  } catch (error) {
    console.error('Error generating transformation:', error);
    res.status(500).json({ error: 'Failed to generate transformation path' });
  }
});

async function generateTransformation(prompt: string, profile?: any, mapping?: any, maxRetries = 3) {
  const getContextualFallback = () => {
    const jobTitle = profile?.jobTitle || "Professional";
    const mappedTitle = mapping?.newJobTransformation || `AI-Augmented ${jobTitle}`;
    const skills = mapping?.technical ? [mapping.technical] : ["Prompt Engineering", "AI Workflow Automation"];
    
    return JSON.stringify({
      newJobTitle: mappedTitle,
      professionalSynopsis: `Future-ready professional building on a strong foundation as a ${jobTitle}, now specializing in AI-augmented operations and intelligent systems.`,
      futuristicSkillsMatrix: [
        { category: "Core AI Capabilities", skills: skills }
      ],
      certifiedEducation: [
        { credential: mapping?.course || "Advanced AI Integration Certificate", institution: mapping?.institute || "Global AI Academy", focus: "Applied AI", year: "2026" }
      ],
      professionalExperience: [
        { title: `Transitional ${jobTitle}`, organization: "Innovative Enterprise", duration: "Jan 2025 - Present", achievements: ["Spearheaded AI tool adoption in daily workflows.", "Optimized processes reducing manual effort by 40%."] }
      ],
      projects: [
        { title: `${jobTitle} AI Optimization`, description: "Integrated LLMs into standard industry procedures." }
      ],
      technicalTools: [
        { category: "AI Models & Frameworks", tools: "ChatGPT, Claude, Custom GPTs" }
      ],
      adaptabilityMetrics: [
        "AI Literacy Score: 95th percentile",
        "Learning Velocity: High"
      ],
      languagesAndInterfaces: [
        "Natural Language Prompting"
      ],
      philosophy: "I leverage AI as a collaborative partner to exponentially increase value."
    });
  };

  const ai = getAIClient();
  if (!ai) {
    console.log("No GEMINI_API_KEY present, using mock transformation profile.");
    return getContextualFallback();
  }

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
        return getContextualFallback();
      }
      console.log(`Transformation Attempt ${attempt} failed, retrying...`);
      await new Promise(res => setTimeout(res, 2000 * attempt));
    }
  }
}

app.post('/api/assistant/chat', async (req, res) => {
  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json({ text: "I'm currently in offline mode because the Gemini API key is not configured. Please set the GEMINI_API_KEY environment variable to chat with me!" });
    }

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
    const ai = getAIClient();
    if (!ai) {
      return res.json({ tip: "Set your GEMINI_API_KEY to see AI-generated tips!" });
    }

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

app.get('/api/payments/paypal/config', (req, res) => {
  const clientId = process.env.PAYPAL_CLIENT_ID || process.env.VITE_PAYPAL_CLIENT_ID || null;
  res.json({
    clientId: clientId && clientId.trim() !== '' ? clientId.trim() : null
  });
});

// Admin Auth
app.post('/api/payments/paypal/create-order', async (req, res) => {
  try {
    const { storeId, cart, customerName, customerEmail, fulfillment, shippingAddress } = req.body;
    
    // Calculate total
    const total = cart.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    
    const _rawClientId = process.env.PAYPAL_CLIENT_ID || process.env.VITE_PAYPAL_CLIENT_ID || null;
    const PAYPAL_CLIENT_ID = _rawClientId && _rawClientId.trim() !== '' ? _rawClientId.trim() : null;
    const PAYPAL_SECRET_KEY = process.env.PAYPAL_SECRET_KEY;
    
    if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET_KEY) {
      if (!PAYPAL_CLIENT_ID) {
        // Fallback for mock environment
        return res.json({ orderId: "PAYPAL_MOCK_" + Date.now() });
      }
      return res.status(500).json({ error: 'PAYPAL_SECRET_KEY is not configured in server environment.' });
    }

    const PAYPAL_API_BASE = 'https://api-m.paypal.com';

    // Generate access token
    const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET_KEY}`).toString('base64');
    const tokenResponse = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
      method: 'POST',
      body: 'grant_type=client_credentials',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok) {
      throw new Error(`Failed to get PayPal token: ${tokenData.error_description || tokenData.error}`);
    }
    
    const accessToken = tokenData.access_token;
    
    // Create order
    const orderResponse = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "USD",
              value: total.toFixed(2),
            },
          },
        ],
      }),
    });

    const orderData = await orderResponse.json();
    if (!orderResponse.ok) {
      throw new Error(`Failed to create PayPal order: ${orderData.message || JSON.stringify(orderData)}`);
    }

    res.json({ orderId: orderData.id });
  } catch (error: any) {
    console.error('Error creating paypal order:', error);
    res.status(500).json({ error: error.message || 'Failed to create paypal order' });
  }
});

app.post('/api/payments/paypal/capture-order', async (req, res) => {
  try {
    const { orderId } = req.body;

    const _rawClientId = process.env.PAYPAL_CLIENT_ID || process.env.VITE_PAYPAL_CLIENT_ID || null;
    const PAYPAL_CLIENT_ID = _rawClientId && _rawClientId.trim() !== '' ? _rawClientId.trim() : null;
    const PAYPAL_SECRET_KEY = process.env.PAYPAL_SECRET_KEY;
    
    // Note: since we're using a mockOrderId for fallback, we can simulate a capture success:
    if (orderId && orderId.startsWith('PAYPAL_MOCK_')) {
      // Store mock payment
      paymentsTable.push({
        id: orderId,
        gateway: 'paypal',
        amount: 10.00,
        date: new Date().toISOString(),
        status: 'completed'
      });
      return res.json({ status: "COMPLETED", id: orderId });
    }

    if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET_KEY) {
      return res.status(500).json({ error: 'PAYPAL_SECRET_KEY is not configured in server environment.' });
    }

    const PAYPAL_API_BASE = 'https://api-m.paypal.com';

    // Generate access token
    const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET_KEY}`).toString('base64');
    const tokenResponse = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
      method: 'POST',
      body: 'grant_type=client_credentials',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok) {
      throw new Error(`Failed to get PayPal token: ${tokenData.error_description || tokenData.error}`);
    }
    
    const accessToken = tokenData.access_token;
    
    // Capture order
    const captureResponse = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${orderId}/capture`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const captureData = await captureResponse.json();
    if (!captureResponse.ok) {
      throw new Error(`Failed to capture PayPal order: ${captureData.message || JSON.stringify(captureData)}`);
    }
    
    // Update our store
    paymentsTable.push({
      id: orderId,
      gateway: 'paypal',
      amount: parseFloat(captureData.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.value || "10.00"),
      date: new Date().toISOString(),
      status: captureData.status.toLowerCase()
    });

    res.json(captureData);
  } catch (error: any) {
    console.error('Error capturing paypal order:', error);
    res.status(500).json({ error: error.message || 'Failed to capture paypal order' });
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
      server: { middlewareMode: true, allowedHosts: true },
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

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
