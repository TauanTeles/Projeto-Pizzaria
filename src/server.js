const express = require('express');
const cors = require('cors');

const empresaRoutes = require('./routes/empresaRoutes');
const produtoRoutes = require('./routes/produtoRoutes');
const authRoutes = require('./routes/authRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();

app.use(cors());
app.use(express.json());


// ROTA TESTE
app.get('/', (req, res) => {
  return res.json({
    message: 'Pizza SaaS API funcionando 🚀'
  });
});


// ROTAS
app.use('/empresas', empresaRoutes);

app.use('/produtos', produtoRoutes);

app.use('/auth', authRoutes);

app.use('/pedidos', pedidoRoutes);

app.use('/dashboard', dashboardRoutes);

// SERVIDOR
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});