const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;

// aqui eu crio uma conexão unica com o prisma, e exporto ela para ser usada em outros arquivos, como o server.js, evitando criar multiplas conexões com o banco de dados.