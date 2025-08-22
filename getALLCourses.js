 const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({ orderBy: { id: 'asc' } });
  console.log('📚 Todos os cursos:', courses);
}

main()
  .catch((e) => console.error('Erro ao listar cursos:', e))
  .finally(async () => prisma.$disconnect()); 