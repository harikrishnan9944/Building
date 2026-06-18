import { NextRequest, NextResponse } from 'next/server';
import { readJson, writeJson } from '@/lib/fs';

const ALLOWED_FILES = [
  'services.json',
  'projects.json',
  'gallery.json',
  'blogs.json',
  'clients.json',
  'testimonials.json',
  'hero.json',
  'company.json',
  'contacts.json',
  'applications.json',
  'careers.json'
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const file = searchParams.get('file');

    if (!file) {
      return NextResponse.json({ error: 'Missing file parameter' }, { status: 400 });
    }

    if (!ALLOWED_FILES.includes(file)) {
      return NextResponse.json({ error: 'Unauthorized file request' }, { status: 403 });
    }

    const data = await readJson(file, null);
    
    if (data === null) {
      return NextResponse.json({ error: 'File not found or empty' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { file, data } = body;

    if (!file || data === undefined) {
      return NextResponse.json({ error: 'Missing file or data body parameters' }, { status: 400 });
    }

    if (!ALLOWED_FILES.includes(file)) {
      return NextResponse.json({ error: 'Unauthorized file modification' }, { status: 403 });
    }

    const success = await writeJson(file, data);

    if (!success) {
      return NextResponse.json({ error: 'Failed to write data to file' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
