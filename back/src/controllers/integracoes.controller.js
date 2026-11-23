const integracoesModel = require("../models/integracaoModel");

/**
 * Controller responsável por receber e responder às requisições HTTP
 * relacionadas aos integracaos.
 *
 * @class integracoesController
 */
class integracoesController {
  /**
   * Lista todos os integracaos.
   *
   * @async
   * @static
   * @param {Object} req - O objeto da requisição HTTP.
   * @param {Object} res - O objeto da resposta HTTP.
   * @returns {Promise<void>}
   */
  static async listar(req, res) {
    try {
      const integracoes = await integracoesModel.findAll();

      return res.status(200).json(integracoes);
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao listar integracaos.",
        error: error.message,
      });
    }
  }

  /**
   * Busca um integracao pelo ID.
   *
   * @async
   * @static
   * @param {Object} req - O objeto da requisição HTTP.
   * @param {Object} res - O objeto da resposta HTTP.
   * @returns {Promise<void>}
   */
  static async buscarPorId(req, res) {
    try {
      const { id } = req.params;

      if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
          message: "ID inválido.",
        });
      }

      const voluntario = await integracoesModel.findById(Number(id));

      if (!voluntario) {
        return res.status(404).json({
          message: "integracao não encontrado.",
        });
      }

      return res.status(200).json(voluntario);
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao buscar integracao.",
        error: error.message,
      });
    }
  }

  /**
   * Altera os dados de um integracao.
   *
   * @async
   * @static
   * @param {Object} req - O objeto da requisição HTTP.
   * @param {Object} res - O objeto da resposta HTTP.
   * @returns {Promise<void>}
   */
  static async alterar(req, res) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "ID inválido.",
        });
      }

      const { nome, email, telefone, curso } = req.body;

      if (!nome || !email || !telefone || !curso) {
        return res.status(400).json({
          message: "Preencha todos os campos obrigatórios.",
        });
      }

      const voluntario = await integracoesModel.findById(id);

      if (!voluntario) {
        return res.status(404).json({
          message: "integracao não encontrado.",
        });
      }

      const emailExistente = await integracoesModel.findByEmail(email);

      if (emailExistente && Number(emailExistente.id) !== id) {
        return res.status(409).json({
          message: "Este e-mail já está cadastrado.",
        });
      }

      await integracoesModel.update(id, {
        nome,
        email,
        telefone,
        curso,
      });

      return res.status(200).json({
        message: "integracao atualizado com sucesso.",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao atualizar integracao.",
        error: error.message,
      });
    }
  }

  /**
   * Exclui um integracao.
   *
   * @async
   * @static
   * @param {Object} req - O objeto da requisição HTTP.
   * @param {Object} res - O objeto da resposta HTTP.
   * @returns {Promise<void>}
   */
  static async excluir(req, res) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "ID inválido.",
        });
      }

      const voluntario = await integracoesModel.findById(id);

      if (!voluntario) {
        return res.status(404).json({
          message: "integracao não encontrado.",
        });
      }

      await integracoesModel.delete(id);

      return res.status(200).json({
        message: "integracao excluído com sucesso.",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao excluir integracao.",
        error: error.message,
      });
    }
  }
}

module.exports = integracoesController;
