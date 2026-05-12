// vamos criar as rotas para os pedidos, seguindo a mesma estrutura das rotas de produtos, clientes e categorias, usando o express.Router() para criar as rotas e exportando elas para serem usadas no server.js

const express = require('express');

const authMiddleware = require('../middlewares/authMiddleware'); // aqui eu importo o middleware de autenticação, para proteger as rotas de pedidos, garantindo que apenas usuários autenticados possam acessar essas rotas.

const {
    criarPedido,
    listarPedidos,
    atualizarStatus
} = require ('../controllers/pedidoController'); // aqui eu importo as funções criarPedido e listarPedidos do arquivo pedidoController.js, para serem usadas nas rotas de pedidos.

const router = express.Router(); // aqui eu crio um roteador do express, para definir as rotas de pedidos.
// CRIAR PEDIDO
router.post(
    '/',
    authMiddleware,
    criarPedido // aqui eu defino a rota para criar um novo pedido, usando o método post, protegendo a rota com o middleware de autenticação, e chamando a função criarPedido do pedidoController.js para processar a requisição.
);

// LISTAR PEDIDOS
router.get(
    '/',
    authMiddleware,
    listarPedidos
); // aqui eu defino as rotas de pedidos, usando o método post para criar um novo pedido e o método get para listar os pedidos, protegendo as rotas com o middleware de autenticação.

router.patch(
  '/:id/status',
  authMiddleware,
  atualizarStatus
); // aqui eu defino a rota para atualizar o status de um pedido, usando o método patch, protegendo a rota com o middleware de autenticação, e chamando a função atualizarStatus do pedidoController.js para processar a requisição.
module.exports = router; // aqui eu exporto o roteador de pedidos, para ser usado no server.js, onde as rotas serão registradas na aplicação express.
