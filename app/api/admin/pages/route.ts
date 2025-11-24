import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const pages = await prisma.page.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ ok: true, data: pages });
  } catch (error) {
    console.error('Error fetching pages:', error);
    return NextResponse.json({ ok: false, error: 'Failed to fetch pages' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, slug, content } = body || {};

    if (!title || !slug) {
      return NextResponse.json({ ok: false, error: 'title and slug are required' }, { status: 400 });
    }

    // Check if slug already exists
    const existing = await prisma.page.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ ok: false, error: 'slug already exists' }, { status: 400 });
    }

    const page = await prisma.page.create({
      data: {
        title,
        slug,
        content: content || '',
      },
    });

    return NextResponse.json({ ok: true, data: page }, { status: 201 });
  } catch (error) {
    console.error('Error creating page:', error);
    return NextResponse.json({ ok: false, error: 'Failed to create page' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, title, slug, content } = body || {};

    if (!id || !title || !slug) {
      return NextResponse.json({ ok: false, error: 'id, title and slug are required' }, { status: 400 });
    }

    // Check if slug is taken by another page
    const existing = await prisma.page.findUnique({ where: { slug } });
    if (existing && existing.id !== id) {
      return NextResponse.json({ ok: false, error: 'slug already exists' }, { status: 400 });
    }

    const page = await prisma.page.update({
      where: { id },
      data: {
        title,
        slug,
        content: content || '',
      },
    });

    return NextResponse.json({ ok: true, data: page });
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json({ ok: false, error: 'page not found' }, { status: 404 });
    }
    console.error('Error updating page:', error);
    return NextResponse.json({ ok: false, error: 'Failed to update page' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    let id = url.searchParams.get('id');

    // Try body if not in query
    if (!id) {
      try {
        const body = await req.json();
        id = body?.id;
      } catch (e) {
        // ignore
      }
    }

    if (!id) {
      return NextResponse.json({ ok: false, error: 'id is required' }, { status: 400 });
    }

    await prisma.page.delete({
      where: { id },
    });

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json({ ok: false, error: 'page not found' }, { status: 404 });
    }
    console.error('Error deleting page:', error);
    return NextResponse.json({ ok: false, error: 'Failed to delete page' }, { status: 500 });
  }
}

export const runtime = 'nodejs';
