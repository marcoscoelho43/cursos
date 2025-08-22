const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Uso: node src/courses/getCourseById.js 1
async function main() {
  const id = parseInt(process.argv[2], 10);
  if (!id) {
    console.log('Informe o ID. Ex: node src/courses/getCourseById.js 1');
    return;
  }

  const course = await prisma.course.findUnique({ where: { id } });
  console.log('🔎 Curso:', course);
}

main()
  .catch((e) => console.error('Erro ao buscar por ID:', e))
  .finally(async () => prisma.$disconnect()); 