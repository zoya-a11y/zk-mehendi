import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

// Helper functions
function getGalleryData() {
  try {
    const dataPath = path.join(process.cwd(), 'data', 'gallery.json');
    return JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  } catch (e) {
    return [];
  }
}

function saveGalleryData(data: any) {
  const dataPath = path.join(process.cwd(), 'data', 'gallery.json');
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

export async function GET() {
  const data = getGalleryData();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    
    const file = formData.get('file') as File;
    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(process.cwd(), 'public', 'gallery_media', fileName);
    
    fs.writeFileSync(filePath, buffer);
    
    const isVideo = fileName.endsWith('.mp4');

    const newItem = {
      id: `gd-${Date.now()}`,
      title: (formData.get('title') as string) || (isVideo ? 'Mehendi Design Video' : 'Mehendi Design'),
      description: (formData.get('description') as string) || 'Beautiful mehendi design by ZK Mehendi.',
      image: `/gallery_media/${fileName}`,
      categories: JSON.parse((formData.get('categories') as string) || '["Bridal"]'),
      occasion: (formData.get('occasion') as string) || 'Wedding',
      style: (formData.get('style') as string) || 'Indian Traditional',
      difficulty: (formData.get('difficulty') as string) || 'Medium',
      colorResult: (formData.get('colorResult') as string) || 'Dark Maroon',
      artistNotes: (formData.get('artistNotes') as string) || '',
      likes: Math.floor(Math.random() * 1000) + 100,
      isVideo
    };

    const data = getGalleryData();
    data.unshift(newItem); // Add to beginning
    saveGalleryData(data);

    return NextResponse.json(newItem);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    
    if (Array.isArray(body)) {
      // Reordering
      saveGalleryData(body);
      return NextResponse.json({ success: true });
    } else {
      // Updating a single item
      const data = getGalleryData();
      const index = data.findIndex((i: any) => i.id === body.id);
      if (index !== -1) {
        data[index] = { ...data[index], ...body };
        saveGalleryData(data);
        return NextResponse.json(data[index]);
      }
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ error: "No ID provided" }, { status: 400 });

    let data = getGalleryData();
    const item = data.find((i: any) => i.id === id);
    if (item) {
      try {
        const fileName = item.image.split('/').pop();
        if (fileName) {
          const filePath = path.join(process.cwd(), 'public', 'gallery_media', fileName);
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }
      } catch (e) {
        console.error("Error deleting file:", e);
      }
    }
    
    data = data.filter((i: any) => i.id !== id);
    saveGalleryData(data);
    
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
