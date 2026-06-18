import { NextRequest, NextResponse } from 'next/server';
import { readJson, writeJson } from '@/lib/fs';
import { CareerApplication } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jobId, jobTitle, name, email, phone, coverLetter, resumeUrl } = body;

    if (!jobId || !jobTitle || !name || !email || !resumeUrl) {
      return NextResponse.json({ error: 'Missing required application parameters' }, { status: 400 });
    }

    const currentApplications = await readJson<CareerApplication[]>('applications.json', []);

    const newApplication: CareerApplication = {
      id: `app_${Date.now()}`,
      jobId,
      jobTitle,
      name,
      email,
      phone: phone || '',
      coverLetter: coverLetter || '',
      resumeUrl,
      timestamp: new Date().toISOString(),
    };

    currentApplications.unshift(newApplication);
    await writeJson('applications.json', currentApplications);

    return NextResponse.json({ success: true, id: newApplication.id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
