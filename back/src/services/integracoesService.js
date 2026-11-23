const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const integracoesModel = require("../models/integracoesModel");

/**
 * Serviço responsável pelas regras de negócio dos usuários.
 */
class integracoesService {
  /**
   * Registra um novo usuário.
   * @param {Object} integracoes - Dados do usuário.
   * @param {string} integracoes.email - E-mail do usuário.
   * @param {string} integracoes.password - Senha em texto puro.
   * @param {string} [integracoes.role] - Perfil do usuário.
   * @returns {Promise<Object>} Mensagem e ID do usuário criado.
   */
  static async registerintegracoes(integracoes) {
    const { email, password } = integracoes;

    if (!email || !password) {
      throw new Error("E-mail e senha são obrigatórios");
    }

    const existing = await integracoesModel.findByEmail(email);

    if (existing) {
      throw new Error("Integração já existe");
    }

    const hashed = await bcrypt.hash(password, 10);

    // Não permite que o usuário escolha ser administrador.
    const id = await integracoesModel.create({
      ...integracoes,
      password: hashed,
      role: "user",
    });

    return {
      message: "Integração registrada com sucesso",
      id,
    };
  }

  /**
   * Autentica um usuário e gera um token JWT.
   * @param {Object} credentials - Credenciais de acesso.
   * @param {string} credentials.email - E-mail cadastrado.
   * @param {string} credentials.password - Senha informada.
   * @returns {Promise<Object>} Token e dados básicos do usuário.
   */
  static async loginintegracoes({ email, password }) {
    if (!email || !password) {
      throw new Error("E-mail e senha são obrigatórios");
    }

    const integracoes = await integracoesModel.findByEmail(email);

    if (!integracoes) {
      throw new Error("E-mail ou senha inválidos");
    }

    const valid = await bcrypt.compare(password, integracoes.password);

    if (!valid) {
      throw new Error("E-mail ou senha inválidos");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET não configurado");
    }

    const token = jwt.sign(
      {
        email: integracoes.email,
        role: integracoes.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    return {
      token,
      usuario: {
        id: integracoes.id,
        email: integracoes.email,
        role: integracoes.role,
      },
    };
  }
}

module.exports = integracoesService;
