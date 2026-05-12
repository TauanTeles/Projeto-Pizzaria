const prisma = require('../lib/prisma');

async function obterDashboard(req, res) {

  const empresaId = req.empresaId;

  // TOTAL PEDIDOS
  const totalPedidos =
    await prisma.pedido.count({
      where: {
        empresaId
      }
    });

  // TOTAL PRODUTOS
  const totalProdutos =
    await prisma.produto.count({
      where: {
        empresaId
      }
    });

  // PEDIDOS PENDENTES
  const pedidosPendentes =
    await prisma.pedido.count({

      where: {
        empresaId,
        status: 'PENDENTE'
      }

    });

  // PEDIDOS ENTREGUES
  const pedidosEntregues =
    await prisma.pedido.count({

      where: {
        empresaId,
        status: 'ENTREGUE'
      }

    });

  // FATURAMENTO
  const pedidos =
    await prisma.pedido.findMany({

      where: {
        empresaId
      }

    });

  const faturamento =
    pedidos.reduce((total, pedido) => {
      return total + pedido.total;
    }, 0);

  return res.json({

    totalPedidos,

    totalProdutos,

    pedidosPendentes,

    pedidosEntregues,

    faturamento

  });

}

module.exports = {
  obterDashboard
};