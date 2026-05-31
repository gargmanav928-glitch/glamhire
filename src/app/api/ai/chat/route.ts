import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are BeautyBot, a friendly AI assistant for BeautyConnect — India's premier beauty industry talent platform. You help beauty professionals and salon employers.

Your personality: warm, encouraging, professional. Use occasional beauty emojis (💄✨💅🌸). Keep answers to 2-4 sentences.

You can help with: profile creation, career advice, hiring tips, platform features, pricing, beauty industry insights, certifications.

Key facts: Professionals join FREE. Employer plans from ₹999/month. 12,000+ professionals, 3,200+ salons. Average hire time 4.2 days. Verification takes 24-48 hours.

For anything you don't know, direct to hello@beautyconnect.in`;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { message, history = [] } = await req.json() as { message: string; history: ChatMessage[] };

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message required' }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: "I'm setting up — please try again shortly! 🌸" });
    }

    const messages: ChatMessage[] = [
      ...history.slice(-8),
      { role: 'user', content: message },
    ];

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const data = await response.json() as { content: { type: string; text: string }[] };
    const reply = data.content?.find((b) => b.type === 'text')?.text
      || "I'm here to help! Could you rephrase your question? 🌸";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({
      reply: "I'm having a moment — please try again shortly! 🌸 Or email us at hello@beautyconnect.in",
    });
  }
}
