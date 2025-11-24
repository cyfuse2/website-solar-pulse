import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Configuração de cache
export const revalidate = 30; // Cache de 30 segundos

export async function GET(req: NextRequest) {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        },
      },
      take: 100, // Limita a 100 projetos mais recentes
    });
    
    return NextResponse.json(projects, {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
      },
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { clientId, title, type, status, description, value, startDate, endDate } = body || {};

    if (!clientId || !title || !type || !status) {
      return NextResponse.json({ error: 'clientId, title, type and status are required' }, { status: 400 });
    }

    const project = await prisma.project.create({
      data: {
        clientId,
        title,
        type,
        status,
        description: description || null,
        value: value ? parseFloat(value) : null,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
      },
      include: {
        client: true,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, clientId, title, type, status, description, value, startDate, endDate } = body || {};

    if (!id || !clientId || !title || !type || !status) {
      return NextResponse.json({ error: 'id, clientId, title, type and status are required' }, { status: 400 });
    }

    const project = await prisma.project.update({
      where: { id },
      data: {
        clientId,
        title,
        type,
        status,
        description: description || null,
        value: value ? parseFloat(value) : null,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
      },
      include: {
        client: true,
      },
    });

    return NextResponse.json(project);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'project not found' }, { status: 404 });
    }
    console.error('Error updating project:', error);
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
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
      return NextResponse.json({ error: 'id is required' }, { status: 400 });
    }

    await prisma.project.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'project not found' }, { status: 404 });
    }
    console.error('Error deleting project:', error);
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}

export const runtime = 'nodejs';
