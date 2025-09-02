import { NextRequest, NextResponse } from 'next/server';
import { generatePDFThumbnail } from '@/lib/pdf-utils';
import path from 'path';
import fs from 'fs';

export async function GET(
  request: NextRequest,
  { params }: { params: { filename: string } }
) {
  try {
    const { filename } = params;
    
    // Validate filename
    if (!filename || !filename.endsWith('.pdf')) {
      return NextResponse.json(
        { error: 'Invalid PDF filename' },
        { status: 400 }
      );
    }

    // Construct file path
    const filePath = path.join(process.cwd(), 'public', filename);
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: 'PDF file not found' },
        { status: 404 }
      );
    }

    // Generate thumbnail
    const fileUrl = `${request.nextUrl.origin}/${filename}`;
    
    try {
      const thumbnailDataUrl = await generatePDFThumbnail(fileUrl, {
        width: 200,
        height: 280,
        scale: 0.5,
        quality: 0.8
      });

      // Extract base64 data from data URL
      const base64Data = thumbnailDataUrl.split(',')[1];
      const buffer = Buffer.from(base64Data, 'base64');

      // Return image response
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': 'image/jpeg',
          'Cache-Control': 'public, max-age=86400', // Cache for 24 hours
        },
      });
    } catch (thumbnailError) {
      console.error('Thumbnail generation error:', thumbnailError);
      
      // Return a default placeholder image
      const placeholderSvg = `
        <svg width="200" height="280" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#f3f4f6"/>
          <rect x="20" y="20" width="160" height="240" fill="white" stroke="#d1d5db" stroke-width="2"/>
          <text x="100" y="140" text-anchor="middle" fill="#6b7280" font-family="Arial, sans-serif" font-size="14">PDF</text>
          <text x="100" y="160" text-anchor="middle" fill="#9ca3af" font-family="Arial, sans-serif" font-size="12">Thumbnail</text>
          <text x="100" y="180" text-anchor="middle" fill="#9ca3af" font-family="Arial, sans-serif" font-size="12">Not Available</text>
        </svg>
      `;
      
      return new NextResponse(placeholderSvg, {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}