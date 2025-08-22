const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Uso: npm run delete:course -- <id>
async function main() {
  const id = parseInt(process.argv[2], 10);

  if (Number.isNaN(id) || id <= 0) {
    console.error('❌ Informe um ID válido. Ex.: npm run delete:course -- 2');
    process.exit(1);
  }

  const deleted = await prisma.curso.delete({
    where: { id }
  });

  console.log('🗑️ Curso deletado:', deleted);
}

main()
  .catch((e) => {
    // Registro não encontrado
    if (e.code === 'P2025') {
      console.error('⚠️ Nenhum curso com esse ID foi encontrado.');
    } else {
      console.error('Erro ao deletar:', e);
    }
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 
