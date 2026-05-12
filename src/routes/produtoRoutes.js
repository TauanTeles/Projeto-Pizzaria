const express = require('express');

const authMiddleware = require('../middlewares/authMiddleware');

const {
  criarProduto,
  listarProdutos
} = require('../controllers/produtoController');

const router = express.Router();

router.post(
  '/',
  authMiddleware,
  criarProduto
);

router.get(
  '/',
  authMiddleware,
  listarProdutos
);

module.exports = router;