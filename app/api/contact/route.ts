import { NextRequest, NextResponse } from 'next/server';
import { readJson, writeJson } from '@/lib/fs';
import { ContactRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, serviceInterest } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required form inputs' }, { status: 400 });
    }

    const currentContacts = await readJson<ContactRequest[]>('contacts.json', []);

    const newContact: ContactRequest = {
      id: `contact_${Date.now()}`,
      name,
      email,
      phone: phone || '',
      subject: subject || 'General Query',
      message,
      serviceInterest: serviceInterest || '',
      timestamp: new Date().toISOString(),
      status: 'unread',
    };

    currentContacts.unshift(newContact); // Add to beginning of array
    await writeJson('contacts.json', currentContacts);

    return NextResponse.json({ success: true, id: newContact.id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
