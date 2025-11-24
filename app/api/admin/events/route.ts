import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Configuração de cache
export const revalidate = 30;

export async function GET(req: NextRequest) {
  try {
    const events = await prisma.event.findMany({
      orderBy: { date: 'asc' },
      take: 100,
    });
    const url = new URL(req.url);
    const upcomingParam = url.searchParams.get('upcoming');
    const daysParam = url.searchParams.get('days');

    let result = events;

    if (upcomingParam && upcomingParam !== 'false') {
      const now = new Date();
      const max = daysParam ? new Date(now.getTime() + Math.max(0, parseInt(daysParam || '0')) * 24 * 60 * 60 * 1000) : null;

      result = events.filter((e: any) => {
        const dt = new Date(e.date);
        if (e.time) {
          const parts = String(e.time).split(':');
          const h = parseInt(parts[0] || '0');
          const m = parseInt(parts[1] || '0');
          dt.setHours(h, m, 0, 0);
        }
        if (dt.getTime() < now.getTime()) return false;
        if (max && dt.getTime() > max.getTime()) return false;
        return true;
      });

      result.sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
      },
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, date, time, location } = body || {};

    if (!title || !date) {
      return NextResponse.json({ ok: false, error: 'title and date are required' }, { status: 400 });
    }

    const eventDate = (() => {
      if (typeof date === 'string') {
        const [y, m, d] = date.split('-').map((v: string) => parseInt(v, 10));
        if (!isNaN(y) && !isNaN(m) && !isNaN(d)) return new Date(y, (m - 1), d, 0, 0, 0, 0);
      }
      const dt = new Date(date);
      return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), 0, 0, 0, 0);
    })();

    const event = await prisma.event.create({
      data: {
        title,
        description: description || null,
        date: eventDate,
        time: time || null,
        location: location || null,
      },
    });

    return NextResponse.json({ ok: true, data: event }, { status: 201 });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json({ ok: false, error: 'Failed to create event' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, title, description, date, time, location } = body || {};

    if (!id || !title || !date) {
      return NextResponse.json({ ok: false, error: 'id, title and date are required' }, { status: 400 });
    }

    const eventDate = (() => {
      if (typeof date === 'string') {
        const [y, m, d] = date.split('-').map((v: string) => parseInt(v, 10));
        if (!isNaN(y) && !isNaN(m) && !isNaN(d)) return new Date(y, (m - 1), d, 0, 0, 0, 0);
      }
      const dt = new Date(date);
      return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), 0, 0, 0, 0);
    })();

    const event = await prisma.event.update({
      where: { id },
      data: {
        title,
        description: description || null,
        date: eventDate,
        time: time || null,
        location: location || null,
      },
    });

    return NextResponse.json({ ok: true, data: event });
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json({ ok: false, error: 'event not found' }, { status: 404 });
    }
    console.error('Error updating event:', error);
    return NextResponse.json({ ok: false, error: 'Failed to update event' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    let id = url.searchParams.get('id');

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

    await prisma.event.delete({
      where: { id },
    });

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json({ ok: false, error: 'event not found' }, { status: 404 });
    }
    console.error('Error deleting event:', error);
    return NextResponse.json({ ok: false, error: 'Failed to delete event' }, { status: 500 });
  }
}

export const runtime = 'nodejs';
