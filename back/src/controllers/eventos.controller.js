
const EventosModel = require("../models/eventosModel");
const logger = require("../config/logger");

class EventosController {
  static async listar(req, res) {
    try {
      const eventos = await EventosModel.findAll();

      logger.info("Eventos listados com sucesso", {
        requestId: req.requestId,
        controller: "EventosController",
        operacao: "listar",
        quantidade: eventos.length,
      });

      return res.status(200).json(eventos);
    } catch (error) {
      logger.error("Erro ao listar eventos", {
        requestId: req.requestId,
        controller: "EventosController",
        operacao: "listar",
        erro: error.message,
        stack: error.stack,
      });

      return res.status(500).json({
        message: "Erro ao listar eventos.",
      });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "ID inválido.",
        });
      }

      const evento = await EventosModel.findById(id);

      if (!evento) {
        logger.warn("Evento não encontrado", {
          requestId: req.requestId,
          operacao: "buscarPorId",
          eventoId: id,
        });

        return res.status(404).json({
          message: "Evento não encontrado.",
        });
      }

      logger.info("Evento encontrado com sucesso", {
        requestId: req.requestId,
        operacao: "buscarPorId",
        eventoId: id,
      });

      return res.status(200).json(evento);
    } catch (error) {
      logger.error("Erro ao buscar evento", {
        requestId: req.requestId,
        controller: "EventosController",
        operacao: "buscarPorId",
        erro: error.message,
        stack: error.stack,
      });

      return res.status(500).json({
        message: "Erro ao buscar evento.",
      });
    }
  }

  static async criar(req, res) {
    try {
      const {
        titulo,
        descricao,
        data_evento,
        local,
        horario,
        vagas,
        status,
      } = req.body;

      if (
        !titulo ||
        !descricao ||
        !data_evento ||
        !local ||
        !horario ||
        vagas === undefined ||
        vagas === null ||
        !status
      ) {
        return res.status(400).json({
          message: "Preencha todos os campos obrigatórios.",
        });
      }

      if (!Number.isInteger(Number(vagas)) || Number(vagas) < 0) {
        return res.status(400).json({
          message: "O número de vagas deve ser um inteiro não negativo.",
        });
      }

      const id = await EventosModel.create({
        titulo,
        descricao,
        data_evento,
        local,
        horario,
        vagas: Number(vagas),
        status,
      });

      logger.info("Evento criado com sucesso", {
        requestId: req.requestId,
        operacao: "criar",
        eventoId: id,
      });

      return res.status(201).json({
        message: "Evento criado com sucesso.",
        id,
      });
    } catch (error) {
      logger.error("Erro ao criar evento", {
        requestId: req.requestId,
        controller: "EventosController",
        operacao: "criar",
        erro: error.message,
        stack: error.stack,
      });

      return res.status(500).json({
        message: "Erro ao criar evento.",
      });
    }
  }

  static async alterar(req, res) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "ID inválido.",
        });
      }

      const {
        titulo,
        descricao,
        data_evento,
        local,
        horario,
        vagas,
        status,
      } = req.body;

      if (
        !titulo ||
        !descricao ||
        !data_evento ||
        !local ||
        !horario ||
        vagas === undefined ||
        vagas === null ||
        !status
      ) {
        return res.status(400).json({
          message: "Preencha todos os campos obrigatórios.",
        });
      }

      if (!Number.isInteger(Number(vagas)) || Number(vagas) < 0) {
        return res.status(400).json({
          message: "O número de vagas deve ser um inteiro não negativo.",
        });
      }

      const eventoExistente = await EventosModel.findById(id);

      if (!eventoExistente) {
        logger.warn("Evento não encontrado para atualização", {
          requestId: req.requestId,
          operacao: "alterar",
          eventoId: id,
        });

        return res.status(404).json({
          message: "Evento não encontrado.",
        });
      }

      await EventosModel.update(id, {
        titulo,
        descricao,
        data_evento,
        local,
        horario,
        vagas: Number(vagas),
        status,
      });

      logger.info("Evento atualizado com sucesso", {
        requestId: req.requestId,
        operacao: "alterar",
        eventoId: id,
      });

      return res.status(200).json({
        message: "Evento atualizado com sucesso.",
      });
    } catch (error) {
      logger.error("Erro ao atualizar evento", {
        requestId: req.requestId,
        controller: "EventosController",
        operacao: "alterar",
        erro: error.message,
        stack: error.stack,
      });

      return res.status(500).json({
        message: "Erro ao atualizar evento.",
      });
    }
  }

  static async excluir(req, res) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "ID inválido.",
        });
      }

      const evento = await EventosModel.findById(id);

      if (!evento) {
        logger.warn("Evento não encontrado para exclusão", {
          requestId: req.requestId,
          operacao: "excluir",
          eventoId: id,
        });

        return res.status(404).json({
          message: "Evento não encontrado.",
        });
      }

      await EventosModel.delete(id);

      logger.info("Evento excluído com sucesso", {
        requestId: req.requestId,
        operacao: "excluir",
        eventoId: id,
      });

      return res.status(200).json({
        message: "Evento excluído com sucesso.",
      });
    } catch (error) {
      logger.error("Erro ao excluir evento", {
        requestId: req.requestId,
        controller: "EventosController",
        operacao: "excluir",
        erro: error.message,
        stack: error.stack,
      });

      return res.status(500).json({
        message: "Erro ao excluir evento.",
      });
    }
  }
}

module.exports = EventosController;
