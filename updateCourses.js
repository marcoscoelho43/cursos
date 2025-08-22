 const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Uso:
// npm run update:course -- 2 "Novo título" "Nova descrição" 30
async function main() {
  const [idStr, title, description, durationStr] = process.argv.slice(2);

  if (!idStr || !title || !description || !durationStr) {
    console.log('Uso: npm run update:course -- <id> "Título" "Descrição" <duração>');
    process.exit(1);
  }

  const id = parseInt(idStr, 10);
  const duration = parseInt(durationStr, 10);

  if (Number.isNaN(id) || id <= 0) {
    console.log('Erro: id deve ser um inteiro positivo.');
    process.exit(1);
  }
  if (Number.isNaN(duration) || duration <= 0) {
    console.log('Erro: duração deve ser um inteiro positivo.');
    process.exit(1);
  }

  const updated = await prisma.course.update({
    where: { id },
    data: { title, description, duration }
  });

  console.log('✏️ Atualizado:', updated);
}

main()
  .catch((e) => console.error('Erro ao atualizar:', e))
  .finally(async () => prisma.$disconnect()); 
