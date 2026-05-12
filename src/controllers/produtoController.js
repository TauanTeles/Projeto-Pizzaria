const prisma = require('../lib/prisma');

async function criarProduto(req, res) {

  const {
    nome,
    descricao,
    preco
  } = req.body;

  console.log(req.empresaId);

  const produto = await prisma.produto.create({
    data: {
      nome,
      descricao,
      preco: parseFloat(preco),
      empresaId: req.empresaId
    }
  });

  return res.status(201).json(produto);

}

async function listarProdutos(req, res) {

  const produtos = await prisma.produto.findMany({
    where: {
      empresaId: req.empresaId
    }
  });

  return res.json(produtos);

}

module.exports = {
  criarProduto,
  listarProdutos
};