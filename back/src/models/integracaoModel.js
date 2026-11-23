const db = require("../config/database");

/**
 * Model responsável pelo acesso à tabela `integracoes` no MySQL.
 *
 * Centraliza as operações de consulta, criação, atualização e exclusão
 * de registros de voluntários.
 *
 * @class IntegracaoModel
 */
class IntegracaoModel {
  /**
   * Lista todos os voluntários cadastrados.
   *
   * @async
   * @static
   * @returns {Promise<Array<Object>>} Lista de voluntários.
   */
  static async findAll() {
    const [rows] = await db.query(
      `SELECT id, id_voluntario, id_evento
       FROM integracoes
       ORDER BY id DESC`,
    );

    return rows;
  }

  /**
   * Busca um voluntário pelo ID.
   *
   * @async
   * @static
   * @param {number} id - O ID do voluntário a ser buscado.
   * @returns {Promise<Object|null>} O voluntário encontrado ou null se não encontrado.
   */
  static async findById(id) {
    const [rows] = await db.query(
      `SELECT id, id_voluntario, id_evento
       FROM integracoes
       WHERE id = ?`,
      [id],
    );

    return rows[0];
  }


  static async create(integracao) {
    const { id_voluntario, id_evento } = integracao;

    const [result] = await db.query(
      `INSERT INTO integracoes (id_voluntario, id_evento)
     VALUES (?, ?)`,
      [id_voluntario, id_evento],
    );

    return {
      id: result.insertId,
      id_voluntario, 
      id_evento
    };
  }
  /**
   * Altera os dados de um voluntário.
   *
   * @async
   * @static
   * @param {number} id - O ID do voluntário a ser atualizado.
   * @param {Object} integracao - Os novos dados do voluntário.
   * @returns {Promise<boolean>} true se o voluntário foi atualizado, false caso contrário.
   */
  static async update(id, integracao) {
    const { id_voluntario, id_evento } = integracao;

    const [result] = await db.query(
      `UPDATE integracoes
       SET id_voluntario = ?, id_evento = ?
       WHERE id = ?`,
      [id_voluntario, id_evento, id],
    );

    return result.affectedRows > 0;
  }

  /**
   * Exclui um voluntário pelo ID.
   *
   * @async
   * @static
   * @param {number} id - O ID do voluntário a ser excluído.
   * @returns {Promise<boolean>} true se o voluntário foi excluído, false caso contrário.
   */
  static async delete(id) {
    const [result] = await db.query("DELETE FROM integracoes WHERE id = ?", [
      id,
    ]);

    return result.affectedRows > 0;
  }
}

module.exports = integracoesModel;
