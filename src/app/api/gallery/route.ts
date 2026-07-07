import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function GET() {
  const dataPath = path.join(process.cwd(), 'data', 'gallery.json');
  try {
    const fileContents = fs.readFileSync(dataPath, 'utf8');
    return new NextResponse(fileContents, {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error("Gallery API Error:", error);
    return NextResponse.json([]);
  }
}
