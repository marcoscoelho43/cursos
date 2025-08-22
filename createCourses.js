const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Uso:
// npm run create:course -- "Título do curso" "Descrição do curso" 20
async function main() {
  const [title, description, durationStr] = process.argv.slice(2);

  if (!title || !description || !durationStr) {
    console.log('Uso: npm run create:course -- "Título" "Descrição" <duração>');
    process.exit(1);
  }

  const duration = parseInt(durationStr, 10);
  if (Number.isNaN(duration) || duration <= 0) {
    console.log('Erro: duração deve ser um número inteiro positivo.');
    process.exit(1);
  }

  const created = await prisma.course.create({
    data: { title, description, duration }
  });

  console.log('✅ Criado:', created);
}

main()
  .catch((e) => console.error('Erro ao criar:', e))
  .finally(async () => prisma.$disconnect()); 

