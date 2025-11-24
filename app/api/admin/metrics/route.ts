import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    // Calcular métricas a partir do banco
    const clientsCount = await prisma.client.count();
    const projectsCount = await prisma.project.count();
    
    // Calcular receita total (soma dos valores dos projetos)
    const projectsWithValue = await prisma.project.findMany({
      where: {
        value: { not: null },
      },
      select: {
        value: true,
      },
    });
    
    const totalRevenue = projectsWithValue.reduce((sum, p) => sum + (p.value || 0), 0);
    const revenueInK = Math.round(totalRevenue / 1000);
    
    // Buscar config existente ou usar defaults
    let config = await prisma.siteConfig.findUnique({
      where: { id: 'default' },
    });

    // Se não existe, criar com valores calculados
    if (!config) {
      config = await prisma.siteConfig.create({
        data: {
          id: 'default',
          clients: clientsCount,
          clientsChange: '+0%',
          projects: projectsCount,
          projectsChange: '+0%',
          revenue: totalRevenue,
          revenueLabel: `R$ ${revenueInK}K`,
          revenueChange: '+0%',
          growth: '0%',
          growthChange: '+0%',
        },
      });
    }

    // Atualizar com valores calculados
    const metrics = {
      clients: clientsCount,
      clientsChange: config.clientsChange,
      projects: projectsCount,
      projectsChange: config.projectsChange,
      revenue: totalRevenue,
      revenueLabel: `R$ ${revenueInK}K`,
      revenueChange: config.revenueChange,
      growth: config.growth,
      growthChange: config.growthChange,
    };

    return NextResponse.json({ ok: true, data: metrics });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    return NextResponse.json({ ok: false, error: 'Failed to fetch metrics' }, { status: 500 });
  }
}

// Endpoint para atualizar manualmente as porcentagens de mudança e crescimento
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { clientsChange, projectsChange, revenueChange, growth, growthChange } = body || {};

    const config = await prisma.siteConfig.upsert({
      where: { id: 'default' },
      update: {
        clientsChange: clientsChange || undefined,
        projectsChange: projectsChange || undefined,
        revenueChange: revenueChange || undefined,
        growth: growth || undefined,
        growthChange: growthChange || undefined,
      },
      create: {
        id: 'default',
        clients: 0,
        clientsChange: clientsChange || '',
        projects: 0,
        projectsChange: projectsChange || '',
        revenue: 0,
        revenueLabel: '',
        revenueChange: revenueChange || '',
        growth: growth || '',
        growthChange: growthChange || '',
      },
    });

    return NextResponse.json({ ok: true, data: config });
  } catch (error) {
    console.error('Error updating metrics config:', error);
    return NextResponse.json({ ok: false, error: 'Failed to update metrics config' }, { status: 500 });
  }
}

export const runtime = 'nodejs';
