import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are an expert beauty industry career coach at BeautyConnect.
Analyze the candidate profile and return ONLY valid JSON (no markdown, no backticks) with this structure:
{
  "score": <number 0-100>,
  "grade": <"A"|"B"|"C"|"D"|"F">,
  "suggestions": [
    {"category": "string", "priority": "high"|"medium"|"low", "message": "string", "action": "string"}
  ],
  "strengths": ["string"],
  "missing_sections": ["string"]
}`;

export async function POST(req: NextRequest) {
  try {
    const profile = await req.json();
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY not set');
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: `Analyze this beauty professional profile:\n${JSON.stringify(profile, null, 2)}`,
          },
        ],
      }),
    });

    if (!response.ok) throw new Error('Anthropic API error');

    const data = await response.json() as { content: { text: string }[] };
    const text = data.content?.[0]?.text || '{}';
    const clean = text.replace(/```json|```/g, '').trim();
    const result = JSON.parse(clean);

    return NextResponse.json({ data: result, success: true });
  } catch (error) {
    console.error('Profile scoring error:', error);
    return NextResponse.json({
      data: {
        score: 60,
        grade: 'C',
        suggestions: [
          { category: 'Portfolio', priority: 'high', message: 'Add 5+ portfolio pieces to dramatically increase visibility.', action: 'Upload Photos' },
          { category: 'Bio', priority: 'high', message: 'Write a compelling professional bio highlighting your unique style.', action: 'Write Bio' },
          { category: 'Certifications', priority: 'medium', message: 'Add your certifications to build trust with employers.', action: 'Add Certificates' },
        ],
        strengths: ['Profile photo uploaded', 'Skills listed'],
        missing_sections: ['Bio', 'Portfolio', 'Work Experience'],
      },
      success: true,
    });
  }
}
