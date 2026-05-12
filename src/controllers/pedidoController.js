const prisma = require('../lib/prisma');


// CRIAR PEDIDO
async function criarPedido(req, res) {

  const {
    clienteNome,
    itens
  } = req.body;

  const empresaId = req.empresaId;

  let total = 0;

  const itensFormatados = [];

  for (const item of itens) {

    const produto = await prisma.produto.findUnique({
      where: {
        id: item.produtoId
      }
    });

    if (!produto) {

      return res.status(404).json({
        error: 'Produto não encontrado'
      });

    }

    const subtotal =
      produto.preco * item.quantidade;

    total += subtotal;

    itensFormatados.push({
      produtoId: produto.id,
      quantidade: item.quantidade,
      preco: produto.preco
    });

  }

  const pedido = await prisma.pedido.create({

    data: {

      clienteNome,

      total,

      empresaId,

      itens: {
        create: itensFormatados
      }

    },

    include: {
      itens: true
    }

  });

  return res.status(201).json(pedido);

}


// LISTAR PEDIDOS
async function listarPedidos(req, res) {

  const empresaId = req.empresaId;

  const pedidos =
    await prisma.pedido.findMany({

      where: {
        empresaId
      },

      include: {

        itens: {
          include: {
            produto: true
          }
        }

      }

    });

  return res.json(pedidos);

}


// ATUALIZAR STATUS
async function atualizarStatus(req, res) {

  const { id } = req.params;

  const { status } = req.body;

  const statusValidos = [
  'PENDENTE',
  'EM_PREPARO',
  'SAIU_ENTREGA',
  'ENTREGUE',
  'CANCELADO'
];

if (!statusValidos.includes(status)) {

  return res.status(400).json({
    error: 'Status inválido'
  });

}

  const empresaId = req.empresaId;

  const pedido = await prisma.pedido.findFirst({

    where: {
      id: Number(id),
      empresaId
    }

  });

  if (!pedido) {

    return res.status(404).json({
      error: 'Pedido não encontrado'
    });

  }

  const pedidoAtualizado =
    await prisma.pedido.update({

      where: {
        id: Number(id)
      },

      data: {
        status
      }

    });

  return res.json(pedidoAtualizado);

}


module.exports = {
  criarPedido,
  listarPedidos,
  atualizarStatus
};