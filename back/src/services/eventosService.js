const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const eventosModel = require("../models/eventosModel");

/**
 * Serviço responsável pelas regras de negócio dos usuários.
 */
class eventosService {
  /**
   * Registra um novo usuário.
   * @param {Object} eventos - Dados do usuário.
   * @param {string} eventos.email - E-mail do usuário.
   * @param {string} eventos.password - Senha em texto puro.
   * @param {string} [eventos.role] - Perfil do usuário.
   * @returns {Promise<Object>} Mensagem e ID do usuário criado.
   */
  static async registereventos(eventos) {
    const { email, password } = eventos;

    if (!email || !password) {
      throw new Error("E-mail e senha são obrigatórios");
    }

    const existing = await eventosModel.findByEmail(email);

    if (existing) {
      throw new Error("Evento já existe");
    }

    const hashed = await bcrypt.hash(password, 10);

    // Não permite que o usuário escolha ser administrador.
    const id = await eventosModel.create({
      ...eventos,
      password: hashed,
      role: "user",
    });

    return {
      message: "Evento registrado com sucesso",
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
  static async logineventos({ email, password }) {
    if (!email || !password) {
      throw new Error("E-mail e senha são obrigatórios");
    }

    const eventos = await eventosModel.findByEmail(email);

    if (!eventos) {
      throw new Error("E-mail ou senha inválidos");
    }

    const valid = await bcrypt.compare(password, eventos.password);

    if (!valid) {
      throw new Error("E-mail ou senha inválidos");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET não configurado");
    }

    const token = jwt.sign(
      {
        email: eventos.email,
        role: eventos.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    return {
      token,
      usuario: {
        id: eventos.id,
        email: eventos.email,
        role: eventos.role,
      },
    };
  }
}

module.exports = eventosService;
