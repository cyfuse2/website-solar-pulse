import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import fs from 'fs/promises'
import path from 'path'

const prisma = new PrismaClient()

async function readJsonFile(filename: string) {
  try {
    const filePath = path.join(process.cwd(), 'data', filename)
    const content = await fs.readFile(filePath, 'utf-8')
    return JSON.parse(content)
  } catch (e) {
    console.log(`Could not read ${filename}, skipping...`)
    return null
  }
}

async function main() {
  console.log('🌱 Seeding database...')

  // Criar usuários de exemplo
  console.log('Creating users...')
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  await prisma.user.upsert({
    where: { email: 'admin@solarpulse.com.br' },
    update: {},
    create: {
      email: 'admin@solarpulse.com.br',
      name: 'Administrador',
      password: hashedPassword,
      role: 'admin',
    },
  })

  await prisma.user.upsert({
    where: { email: 'gerente@solarpulse.com.br' },
    update: {},
    create: {
      email: 'gerente@solarpulse.com.br',
      name: 'Gerente',
      password: hashedPassword,
      role: 'manager',
    },
  })

  // Importar páginas do data/pages.json
  const pagesData = await readJsonFile('pages.json')
  if (pagesData && Array.isArray(pagesData)) {
    console.log(`Importing ${pagesData.length} pages...`)
    for (const page of pagesData) {
      await prisma.page.upsert({
        where: { slug: page.slug },
        update: {
          title: page.title,
          content: page.content || '',
        },
        create: {
          title: page.title,
          slug: page.slug,
          content: page.content || '',
        },
      })
    }
  }

  // Importar projetos do data/projects.json
  const projectsData = await readJsonFile('projects.json')
  if (projectsData && Array.isArray(projectsData)) {
    console.log(`Importing ${projectsData.length} projects...`)
    for (const proj of projectsData) {
      // Criar ou encontrar cliente
      const client = await prisma.client.upsert({
        where: { id: `client-${proj.client}` },
        update: {},
        create: {
          id: `client-${proj.client}`,
          name: proj.client,
          email: null,
          phone: null,
        },
      })

      await prisma.project.create({
        data: {
          clientId: client.id,
          title: proj.client,
          type: proj.type,
          status: proj.status,
          description: null,
          value: null,
          startDate: proj.date ? new Date(proj.date) : null,
        },
      })
    }
  }

  // Importar eventos do data/events.json
  const eventsData = await readJsonFile('events.json')
  if (eventsData && Array.isArray(eventsData)) {
    console.log(`Importing ${eventsData.length} events...`)
    for (const evt of eventsData) {
      await prisma.event.create({
        data: {
          title: evt.title,
          description: null,
          date: evt.date ? new Date(evt.date) : new Date(),
          time: evt.time || null,
          location: null,
        },
      })
    }
  }

  // Importar configuração do site
  const siteConfigData = await readJsonFile('site-config.json')
  if (siteConfigData && siteConfigData.metrics) {
    console.log('Importing site config...')
    const m = siteConfigData.metrics
    await prisma.siteConfig.upsert({
      where: { id: 'default' },
      update: {
        clients: m.clients || 0,
        clientsChange: m.clientsChange || '',
        projects: m.projects || 0,
        projectsChange: m.projectsChange || '',
        revenue: m.revenue || 0,
        revenueLabel: m.revenueLabel || '',
        revenueChange: m.revenueChange || '',
        growth: m.growth || '',
        growthChange: m.growthChange || '',
      },
      create: {
        id: 'default',
        clients: m.clients || 0,
        clientsChange: m.clientsChange || '',
        projects: m.projects || 0,
        projectsChange: m.projectsChange || '',
        revenue: m.revenue || 0,
        revenueLabel: m.revenueLabel || '',
        revenueChange: m.revenueChange || '',
        growth: m.growth || '',
        growthChange: m.growthChange || '',
      },
    })
  }

  console.log('✅ Seeding complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
