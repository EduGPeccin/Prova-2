// Importa o serviço de usuário que contém a lógica de negócio para registro e login
const VoluntariosService = require("../services/voluntariosService");
// Classe responsável por lidar com as requisições de autenticação (registro e login)
class AuthController {
  // Método estático que trata o cadastro de um novo usuário
  static async register(req, res) {
    try {
      // Chama o serviço para registrar o usuário, passando os dados da requisição
      const result = await VoluntariosService.registerVoluntarios(req.body);
      // Retorna status 201 (Criado) com os dados retornados pelo serviço
      return res.status(201).json(result);
    } catch (error) {
      // Em caso de erro (ex: usuário já existe), retorna status 409 (Conflito) com a mensagem do erro
      return res.status(409).json({ message: error.message });
    }
  }
  // Método estático que trata o login do usuário
  static async login(req, res) {
    try {
      const result = await VoluntariosService.loginVoluntarios(req.body);
      return res.status(200).json(result);
    } catch (error) {
      const status =
        error.message === "E-mail ou senha inválidos"
          ? 401
          : error.message === "E-mail e senha são obrigatórios"
            ? 400
            : 500;

      return res.status(status).json({ message: error.message });
    }
  }
}
// Exporta o controlador para ser utilizado nas rotas de autenticação
module.exports = AuthController;
