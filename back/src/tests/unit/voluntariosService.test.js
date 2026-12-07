
const VoluntariosService = require("../../services/voluntariosService");
const VoluntariosModel = require("../../models/voluntariosModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

jest.mock("../../models/voluntariosModel");
jest.mock("bcryptjs");
jest.mock("jsonwebtoken");

describe("VoluntariosService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.JWT_SECRET = "segredo-teste";
  });

  describe("registerVoluntarios", () => {
    test("deve cadastrar um voluntário com sucesso", async () => {
      VoluntariosModel.findByEmail.mockResolvedValue(null);
      bcrypt.hash.mockResolvedValue("senha-criptografada");
      VoluntariosModel.create.mockResolvedValue(1);

      const resultado = await VoluntariosService.registerVoluntarios({
        nome: "João Silva",
        email: "joao@ifrs.edu.br",
        password: "123456",
        role: "admin",
      });

      expect(resultado.id).toBe(1);
      expect(VoluntariosModel.create).toHaveBeenCalledWith(
        expect.objectContaining({
          email: "joao@ifrs.edu.br",
          password: "senha-criptografada",
          role: "user",
        })
      );
    });

    test("deve rejeitar cadastro sem e-mail ou senha", async () => {
      await expect(
        VoluntariosService.registerVoluntarios({
          email: "",
          password: "",
        })
      ).rejects.toThrow("E-mail e senha são obrigatórios");
    });

    test("não deve cadastrar e-mail já existente", async () => {
      VoluntariosModel.findByEmail.mockResolvedValue({
        id: 1,
        email: "joao@ifrs.edu.br",
      });

      await expect(
        VoluntariosService.registerVoluntarios({
          email: "joao@ifrs.edu.br",
          password: "123456",
        })
      ).rejects.toThrow("Voluntário já existe");

      expect(VoluntariosModel.create).not.toHaveBeenCalled();
    });
  });

  describe("loginVoluntarios", () => {
    test("deve autenticar um voluntário com sucesso", async () => {
      VoluntariosModel.findByEmail.mockResolvedValue({
        id: 1,
        email: "joao@ifrs.edu.br",
        password: "hash",
        role: "user",
      });

      bcrypt.compare.mockResolvedValue(true);
      jwt.sign.mockReturnValue("token-teste");

      const resultado = await VoluntariosService.loginVoluntarios({
        email: "joao@ifrs.edu.br",
        password: "123456",
      });

      expect(resultado.token).toBe("token-teste");
      expect(resultado.usuario.email).toBe("joao@ifrs.edu.br");
      expect(jwt.sign).toHaveBeenCalled();
    });

    test("deve rejeitar usuário inexistente", async () => {
      VoluntariosModel.findByEmail.mockResolvedValue(null);

      await expect(
        VoluntariosService.loginVoluntarios({
          email: "inexistente@ifrs.edu.br",
          password: "123456",
        })
      ).rejects.toThrow("E-mail ou senha inválidos");
    });

    test("deve rejeitar senha incorreta", async () => {
      VoluntariosModel.findByEmail.mockResolvedValue({
        id: 1,
        email: "joao@ifrs.edu.br",
        password: "hash",
        role: "user",
      });

      bcrypt.compare.mockResolvedValue(false);

      await expect(
        VoluntariosService.loginVoluntarios({
          email: "joao@ifrs.edu.br",
          password: "senha-errada",
        })
      ).rejects.toThrow("E-mail ou senha inválidos");
    });

    test("deve rejeitar login sem e-mail ou senha", async () => {
      await expect(
        VoluntariosService.loginVoluntarios({
          email: "",
          password: "",
        })
      ).rejects.toThrow("E-mail e senha são obrigatórios");
    });
  });
});
