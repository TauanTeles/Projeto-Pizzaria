const prisma = require ('../lib/prisma');

// aqui eu importo a conexão unica do prisma, criada no arquivo prisma.js, para ser usada nas rotas do server.js, evitando criar multiplas conexões com o banco de dados.   
async function criarEmpresa(req,res){
  const { nome, telefone } = req.body;

  const empresa = await prisma.empresa.create({
    data: {
      nome,
      telefone
    }
  });

  return res.status(201).json(empresa);
} // aqui eu crio a função criarEmpresa, que recebe o nome e telefone da empresa, e cria uma nova empresa no banco de dados, retornando a empresa criada em formato JSON.

async function listarEmpresas(req,res){

        const empresas = await prisma.empresa.findMany({
            include:{
                produtos : true
            }
        }); // aqui eu crio a função listarEmpresas, que busca todas as empresas no banco de dados, incluindo os produtos relacionados a cada empresa, e retorna as empresas em formato JSON.

        return res.json(empresas);  //aqui eu retorno as empresas em formato JSON.


}

module.exports = {
  criarEmpresa,
  listarEmpresas
}; // aqui eu exporto as funções criarEmpresa e listarEmpresas, para serem usadas nas rotas do server.js.