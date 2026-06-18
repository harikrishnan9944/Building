import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename to prevent directory traversal
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const extension = path.extname(safeName).toLowerCase();
    const isDocument = ['.pdf', '.doc', '.docx', '.txt'].includes(extension);

    // Set storage target path
    const uploadFolder = isDocument ? 'resumes' : 'images';
    const relativePath = `/uploads/${uploadFolder}/${Date.now()}_${safeName}`;
    const absolutePath = path.join(process.cwd(), 'public', relativePath);

    // Ensure storage folder exists
    await fs.mkdir(path.dirname(absolutePath), { recursive: true });

    // Write buffer to disk
    await fs.writeFile(absolutePath, buffer);

    return NextResponse.json({ success: true, url: relativePath });
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
