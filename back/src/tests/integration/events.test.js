jest.mock("../../config/prisma.ts", () => ({
  __esModule: true,
  default: {
    eventos: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      updateMany: jest.fn(),
      deleteMany: jest.fn(),
    },
    voluntarios: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      updateMany: jest.fn(),
      deleteMany: jest.fn(),
    },
  },
}));

process.env.JWT_SECRET = "segredo-teste";

const request = require("supertest");
const jwt = require("jsonwebtoken");

jest.mock("../../models/eventosModel");

const EventosModel = require("../../models/eventosModel");
const app = require("../../app");

describe("Testes de integração - Eventos", () => {
  let tokenUsuario;
  let tokenAdmin;

  const eventoExemplo = {
    id: 1,
    titulo: "Ação Solidária",
    descricao: "Evento de voluntariado",
    data_evento: "2026-12-20",
    local: "IFRS",
    horario: "14:00",
    vagas: 20,
    status: "Planejado",
  };

  const novoEvento = {
    titulo: "Ação Solidária",
    descricao: "Evento de voluntariado",
    data_evento: "2026-12-20",
    local: "IFRS",
    horario: "14:00",
    vagas: 20,
    status: "Planejado",
  };

  beforeAll(() => {
    tokenUsuario = jwt.sign(
      { email: "usuario@ifrs.edu.br", role: "user" },
      process.env.JWT_SECRET
    );

    tokenAdmin = jwt.sign(
      { email: "admin@ifrs.edu.br", role: "admin" },
      process.env.JWT_SECRET
    );
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // AUTENTICAÇÃO

  test("deve rejeitar acesso sem token", async () => {
    const resposta = await request(app)
      .get("/protected/events");

    expect(resposta.status).toBe(401);
  });

  test("deve rejeitar token inválido", async () => {
    const resposta = await request(app)
      .get("/protected/events")
      .set("Authorization", "Bearer token-invalido");

    expect(resposta.status).toBe(403);
  });

  // LISTAR EVENTOS

  test("deve listar eventos com sucesso", async () => {
    EventosModel.findAll.mockResolvedValue([eventoExemplo]);

    const resposta = await request(app)
      .get("/protected/events")
      .set("Authorization", `Bearer ${tokenUsuario}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([eventoExemplo]);
    expect(EventosModel.findAll).toHaveBeenCalledTimes(1);
  });

  test("deve retornar lista vazia quando não houver eventos", async () => {
    EventosModel.findAll.mockResolvedValue([]);

    const resposta = await request(app)
      .get("/protected/events")
      .set("Authorization", `Bearer ${tokenUsuario}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([]);
  });

  test("deve retornar erro ao falhar a listagem", async () => {
    EventosModel.findAll.mockRejectedValue(
      new Error("Erro no banco")
    );

    const resposta = await request(app)
      .get("/protected/events")
      .set("Authorization", `Bearer ${tokenUsuario}`);

    expect(resposta.status).toBe(500);
    expect(resposta.body.message).toBe("Erro ao listar eventos.");
  });

  // BUSCAR EVENTO

  test("deve buscar evento por ID", async () => {
    EventosModel.findById.mockResolvedValue(eventoExemplo);

    const resposta = await request(app)
      .get("/protected/events/1")
      .set("Authorization", `Bearer ${tokenUsuario}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual(eventoExemplo);
  });

  test("deve rejeitar ID inválido", async () => {
    const resposta = await request(app)
      .get("/protected/events/abc")
      .set("Authorization", `Bearer ${tokenUsuario}`);

    expect(resposta.status).toBe(400);
    expect(resposta.body.message).toBe("ID inválido.");
  });

  test("deve retornar 404 quando evento não existir", async () => {
    EventosModel.findById.mockResolvedValue(undefined);

    const resposta = await request(app)
      .get("/protected/events/999")
      .set("Authorization", `Bearer ${tokenUsuario}`);

    expect(resposta.status).toBe(404);
    expect(resposta.body.message).toBe("Evento não encontrado.");
  });

  // CRIAR EVENTO

  test("deve impedir usuário comum de cadastrar evento", async () => {
    const resposta = await request(app)
      .post("/protected/events")
      .set("Authorization", `Bearer ${tokenUsuario}`)
      .send(novoEvento);

    expect(resposta.status).toBe(403);
    expect(EventosModel.create).not.toHaveBeenCalled();
  });

  test("deve cadastrar evento como administrador", async () => {
    EventosModel.create.mockResolvedValue(10);

    const resposta = await request(app)
      .post("/protected/events")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(novoEvento);

    expect(resposta.status).toBe(201);
    expect(resposta.body).toEqual({
      message: "Evento criado com sucesso.",
      id: 10,
    });
  });

  test("deve rejeitar cadastro com campos obrigatórios ausentes", async () => {
    const resposta = await request(app)
      .post("/protected/events")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        titulo: "Evento incompleto",
      });

    expect(resposta.status).toBe(400);
    expect(resposta.body.message).toBe(
      "Preencha todos os campos obrigatórios."
    );
  });

  test("deve rejeitar cadastro com número de vagas inválido", async () => {
    const resposta = await request(app)
      .post("/protected/events")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        ...novoEvento,
        vagas: -5,
      });

    expect(resposta.status).toBe(400);
    expect(resposta.body.message).toBe(
      "O número de vagas deve ser um inteiro não negativo."
    );
  });

  test("deve retornar erro quando o Model falhar ao cadastrar", async () => {
    EventosModel.create.mockRejectedValue(
      new Error("Erro no banco")
    );

    const resposta = await request(app)
      .post("/protected/events")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(novoEvento);

    expect(resposta.status).toBe(500);
    expect(resposta.body.message).toBe("Erro ao criar evento.");
  });

  // ALTERAR EVENTO

  test("deve alterar evento como administrador", async () => {
    EventosModel.findById.mockResolvedValue(eventoExemplo);
    EventosModel.update.mockResolvedValue(true);

    const resposta = await request(app)
      .put("/protected/events/1")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        ...novoEvento,
        titulo: "Evento atualizado",
      });

    expect(resposta.status).toBe(200);
    expect(resposta.body.message).toBe(
      "Evento atualizado com sucesso."
    );
  });

  test("deve rejeitar alteração com ID inválido", async () => {
    const resposta = await request(app)
      .put("/protected/events/abc")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(novoEvento);

    expect(resposta.status).toBe(400);
  });

  test("deve retornar 404 ao alterar evento inexistente", async () => {
    EventosModel.findById.mockResolvedValue(undefined);

    const resposta = await request(app)
      .put("/protected/events/999")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(novoEvento);

    expect(resposta.status).toBe(404);
  });

  // EXCLUIR EVENTO

  test("deve excluir evento como administrador", async () => {
    EventosModel.findById.mockResolvedValue(eventoExemplo);
    EventosModel.delete.mockResolvedValue(true);

    const resposta = await request(app)
      .delete("/protected/events/1")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body.message).toBe(
      "Evento excluído com sucesso."
    );
  });

  test("deve retornar 404 ao excluir evento inexistente", async () => {
    EventosModel.findById.mockResolvedValue(undefined);

    const resposta = await request(app)
      .delete("/protected/events/999")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(404);
  });

  test("deve impedir usuário comum de excluir evento", async () => {
    const resposta = await request(app)
      .delete("/protected/events/1")
      .set("Authorization", `Bearer ${tokenUsuario}`);

    expect(resposta.status).toBe(403);
    expect(EventosModel.delete).not.toHaveBeenCalled();
  });
});
