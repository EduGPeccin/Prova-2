
const express = require("express");
const {
  authenticateToken,
  authorizeRole,
} = require("../middlewares/auth.middleware");

const ProtectedController = require("../controllers/protected.controller");
const VoluntariosController = require("../controllers/voluntarios.controller");
const EventosController = require("../controllers/eventos.controller");
const IntegracoesController = require("../controllers/integracoes.controller");

const router = express.Router();

// Painel para usuários autenticados
router.get(
  "/dashboard",
  authenticateToken,
  ProtectedController.dashboard
);

// Área exclusiva para administradores
router.get(
  "/admin",
  authenticateToken,
  authorizeRole("admin"),
  ProtectedController.adminOnly
);

// ==============================
// ROTAS DE VOLUNTÁRIOS
// ==============================

// Listar voluntários
router.get(
  "/voluntarios",
  authenticateToken,
  VoluntariosController.listar
);

// Buscar voluntário por ID
router.get(
  "/voluntarios/:id",
  authenticateToken,
  VoluntariosController.buscarPorId
);

// Alterar voluntário
router.put(
  "/voluntarios/:id",
  authenticateToken,
  authorizeRole("admin"),
  VoluntariosController.alterar
);

// Excluir voluntário
router.delete(
  "/voluntarios/:id",
  authenticateToken,
  authorizeRole("admin"),
  VoluntariosController.excluir
);

// ==============================
// ROTAS DE EVENTOS
// ==============================

// Listar eventos
router.get(
  "/events",
  authenticateToken,
  EventosController.listar
);

// Buscar evento por ID
router.get(
  "/events/:id",
  authenticateToken,
  EventosController.buscarPorId
);

// Criar evento (somente administrador)
router.post(
  "/events",
  authenticateToken,
  authorizeRole("admin"),
  EventosController.criar
);

// Alterar evento (somente administrador)
router.put(
  "/events/:id",
  authenticateToken,
  authorizeRole("admin"),
  EventosController.alterar
);

// Excluir evento (somente administrador)
router.delete(
  "/events/:id",
  authenticateToken,
  authorizeRole("admin"),
  EventosController.excluir
);

// ==============================
// ROTAS DE INTEGRAÇÕES
// ==============================

// Listar Integrações
router.get(
  "/integracoes",
  authenticateToken,
  IntegracoesController.listar
);

// Buscar Integrações por ID
router.get(
  "/integracoes/:id",
  authenticateToken,
  IntegracoesController.buscarPorId
);

// Criar Integrações (somente administrador)
router.post(
  "/integracoes",
  authenticateToken,
  authorizeRole("admin"),
  IntegracoesController.criar
);

// Alterar Integrações (somente administrador)
router.put(
  "/integracoes/:id",
  authenticateToken,
  authorizeRole("admin"),
  IntegracoesController.alterar
);

// Excluir Integrações (somente administrador)
router.delete(
  "/integracoes/:id",
  authenticateToken,
  authorizeRole("admin"),
  IntegracoesController.excluir
);
module.exports = router;
