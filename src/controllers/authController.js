const prisma = require('../lib/prisma'); // aqui eu importo a conexão unica do prisma, criada no arquivo prisma.js, para ser usada nas rotas do server.js, evitando criar multiplas conexões com o banco de dados.  

const bcrypt = require('bcryptjs'); //  aqui eu importo a biblioteca bcryptjs, para ser usada na função de registrar, para criar um hash da senha do usuário, e na função de login, para comparar a senha recebida com o hash armazenado no banco de dados.
const jwt = require('jsonwebtoken'); // aqui eu importo a biblioteca jsonwebtoken, para ser usada na função de login, para criar um token JWT com as informações do usuário, que será retornado para o cliente e usado para autenticação nas rotas protegidas.

async function registrar(req, res) { // aqui eu crio a função registrar, que recebe o nome, email, senha e empresaId do usuário, cria um hash da senha usando bcryptjs, e cria um novo usuário no banco de dados usando o prisma, retornando o usuário criado em formato JSON.

  const { //aqui eu desestruturo o nome, email, senha e empresaId do corpo da requisição, que são os dados necessários para criar um novo usuário no banco de dados.
    nome,
    email,
    senha,
    empresaId
  } = req.body;

  const senhaHash = await bcrypt.hash(senha, 10); //aq  ui eu uso a função hash do bcryptjs para criar um hash da senha recebida, usando um salt de 10 rounds, e armazenando o resultado na variável senhaHash.

  const usuario = await prisma.usuario.create({ //  aqui eu uso a conexão unica do prisma, importada do arquivo prisma.js, para criar um novo usuário no banco de dados, usando os dados recebidos no corpo da requisição, e o hash da senha criado anteriormente.
    data: {
      nome,
      email,
      senha: senhaHash,
      empresaId: parseInt(empresaId)
    }
  });

  return res.status(201).json(usuario); // aqui eu retorno o usuário criado em formato JSON, com o status 201 (Created) para indicar que o recurso foi criado com sucesso.

}

async function login(req, res) { //aqui eu crio a função login, que recebe o email e senha do usuário, busca o usuário no banco de dados usando o prisma, compara a senha recebida com o hash armazenado no banco de dados usando bcryptjs, e se a senha for válida, cria um token JWT com as informações do usuário usando jsonwebtoken, retornando o usuário e o token em formato JSON.

  const { email, senha } = req.body; // aqui eu desestruturo o email e senha do corpo da requisição, que são os dados necessários para autenticar o usuário.

  const usuario = await prisma.usuario.findUnique({ // aqui eu busco o usuário no banco de dados usando o prisma, com base no email fornecido
    where: {
      email
    }
  });

  if (!usuario) { // aqui eu verifico se o usuário foi encontrado no banco de dados, e se não for encontrado, retorno um erro com status 400 (Bad Request) e uma mensagem indicando que o usuário não foi encontrado.
    return res.status(400).json({
      error: 'Usuário não encontrado'
    });
  }

  const senhaValida = await bcrypt.compare( // aqui eu uso a função compare do bcryptjs para comparar a senha recebida com o hash armazenado no banco de dados, e armazeno o resultado (true ou false) na variável senhaValida.
    senha,
    usuario.senha
  );

  if (!senhaValida) { // aqui eu verifico se a senha é válida, e se não for válida, retorno um erro com status 400 (Bad Request) e uma mensagem indicando que a senha é inválida.
    return res.status(400).json({
      error: 'Senha inválida'
    });
  }

 const token = jwt.sign(
  {
    id: usuario.id,
    empresaId: usuario.empresaId
  },
  'segredo_super_saas',
  {
    expiresIn: '7d'
  }
);

  return res.json({ //aqui eu retorno o usuário e o token em formato JSON, para que o cliente possa usar o token para autenticação nas rotas protegidas.
    usuario,
    token
  });

}

module.exports = { //aqui eu exporto as funções registrar e login para que possam ser usadas em outros arquivos
  registrar,
  login
};