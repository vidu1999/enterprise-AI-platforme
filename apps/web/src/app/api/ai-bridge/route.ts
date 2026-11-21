import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const vercelKey = (
    process.env.OPENROUTER_API_KEY ||
    process.env.NEXT_PUBLIC_OPENROUTER_API_KEY ||
    ''
  ).trim();

  return NextResponse.json({
    ok: true,
    vercelOpenRouterConfigured: Boolean(vercelKey),
    model: process.env.OPENROUTER_MODEL || 'openrouter/auto',
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const authHeader = req.headers.get('authorization') || '';

    const rawTarget = (
      process.env.INTERNAL_API_URL ||
      process.env.API_INTERNAL_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      'http://127.0.0.1:3001'
    ).trim();
    const apiBase = rawTarget.replace(/\/+$/, '').replace(/\/api$/i, '');

    // Automatically pick up OPENROUTER_API_KEY if the user configured it in Vercel env vars!
    const vercelOpenRouterKey = (
      process.env.OPENROUTER_API_KEY ||
      process.env.NEXT_PUBLIC_OPENROUTER_API_KEY ||
      ''
    ).trim();

    const payload = {
      ...body,
      openRouterKey: body.openRouterKey || vercelOpenRouterKey || undefined,
      openRouterModel: body.openRouterModel || process.env.OPENROUTER_MODEL || undefined,
    };

    const upstream = await fetch(`${apiBase}/api/ai/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const data = await upstream.json().catch(() => ({}));
    return NextResponse.json(data, { status: upstream.status });
  } catch (err: any) {
    return NextResponse.json(
      { message: err?.message || 'AI bridge request failed' },
      { status: 500 },
    );
  }
}
