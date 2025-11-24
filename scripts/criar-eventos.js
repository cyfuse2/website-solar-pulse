const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createEvents() {
  try {
    const eventos = [
      {
        title: 'Visita Técnica - Residencial',
        description: 'Avaliação para instalação de painéis solares em residência',
        date: new Date('2025-11-20'),
        time: '09:00',
        location: 'Rua das Flores, 123 - São Paulo, SP'
      },
      {
        title: 'Instalação - Sistema Comercial',
        description: 'Instalação de 50 painéis fotovoltaicos',
        date: new Date('2025-11-25'),
        time: '08:00',
        location: 'Av. Paulista, 1000 - São Paulo, SP'
      },
      {
        title: 'Manutenção Preventiva',
        description: 'Revisão do sistema instalado há 2 anos',
        date: new Date('2025-12-01'),
        time: '14:00',
        location: 'Rua dos Pinheiros, 500 - São Paulo, SP'
      },
      {
        title: 'Reunião - Projeto Rural',
        description: 'Apresentação de proposta para fazenda de grande porte',
        date: new Date('2025-12-05'),
        time: '10:00',
        location: 'Fazenda São João - Campinas, SP'
      }
    ];

    for (const evento of eventos) {
      await prisma.event.create({ data: evento });
      console.log(`✅ Criado: ${evento.title}`);
    }

    console.log('\n✨ 4 eventos criados com sucesso!');
  } catch (error) {
    console.error('❌ Erro:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

createEvents();
