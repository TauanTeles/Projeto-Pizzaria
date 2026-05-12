const express = require('express');

const {
  criarEmpresa,
  listarEmpresas
} = require('../controllers/empresaController');

const router = express.Router();

router.post('/', criarEmpresa);
router.get('/', listarEmpresas);

module.exports = router;