import pool from "../database/connection.js";
import Usuario from "../models/usuario.model.js";

export default {
  // TODO: listar, buscarPorId, atualizar, remover
  async listar() {
    const [rows] = await pool.execute("SELECT * FROM usuarios");
    return rows.map(Usuario.fromRow);
  },

  async buscarPorId(id) {
    const [rows] = await pool.execute("SELECT * FROM usuarios WHERE id = ?", [id]);
    return rows[0] ? Usuario.fromRow(rows[0]) : null;
  },

  async buscarPorEmail(email) {
    const [rows] = await pool.execute(
      "SELECT * FROM usuarios WHERE email = ?", [email]);
    return rows[0] ? Usuario.fromRow(rows[0]) : null;
  },

  async criar({ nome, email, senhaHash, cpf }) {
    const [r] = await pool.execute(
      `INSERT INTO usuarios (nome, email, senha_hash, cpf)
       VALUES (?, ?, ?, ?)`, [nome, email, senhaHash, cpf]);
    return this.buscarPorId(r.insertId);
  },

  async atualizar(id, dados) {
    const atual = await this.buscarPorId(id);
    if (!atual) return null;
    const novo = { nome: atual.nome, email: atual.email, cpf: atual.cpf };
    for (const campo of Object.keys(novo)) {
      if (dados[campo] !== undefined) novo[campo] = dados[campo];
    }
    await pool.execute(
      "UPDATE usuarios SET nome = ?, email = ?, cpf = ? WHERE id = ?",
      [novo.nome, novo.email, novo.cpf, id]);
    return this.buscarPorId(id);
  },

  async remover(id) {
    const [r] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [id]);
    return r.affectedRows > 0;
  },
};
