
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const VoluntariosModel = require("../models/VoluntariosModel.js");

class VoluntariosService {
  static async registerVoluntarios(voluntarios) {
    const { email, password } = voluntarios;

    if (!email || !password) {
      throw new Error("E-mail e senha são obrigatórios");
    }

    const existing = await VoluntariosModel.findByEmail(email);

    if (existing) {
      throw new Error("Voluntário já existe");
    }

    const hashed = await bcrypt.hash(password, 10);

    const voluntario = await VoluntariosModel.create({
      ...voluntarios,
      password: hashed,
      role: "user",
    });

    return {
      message: "Voluntário registrado com sucesso",
      id: voluntario.id,
    };
  }

  static async loginVoluntarios({ email, password }) {
    if (!email || !password) {
      throw new Error("E-mail e senha são obrigatórios");
    }

    const voluntarios = await VoluntariosModel.findByEmail(email);

    if (!voluntarios) {
      throw new Error("E-mail ou senha inválidos");
    }

    const valid = await bcrypt.compare(
      password,
      voluntarios.password
    );

    if (!valid) {
      throw new Error("E-mail ou senha inválidos");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET não configurado");
    }

    const token = jwt.sign(
      {
        email: voluntarios.email,
        role: voluntarios.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return {
      token,
      usuario: {
        id: voluntarios.id,
        email: voluntarios.email,
        role: voluntarios.role,
      },
    };
  }
}

module.exports = VoluntariosService;
