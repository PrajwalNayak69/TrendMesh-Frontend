import { NextRequest, NextResponse } from 'next/server'


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const q = body.q || body.query;
    if (!q) {
      return NextResponse.json({ error: 'Missing query parameter' }, { status: 400 });
    }

    const backendRes = await fetch('http://localhost:8000/search/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q })
    });

    if (!backendRes.ok) {
      return NextResponse.json({ error: 'Backend fetch failed' }, { status: 502 });
    }
    const data = await backendRes.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch from backend' }, { status: 500 });
  }
}
