export default class Usuario {
  constructor({ id, nome, email, senhaHash, cpf, criadoEm }) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.senhaHash = senhaHash;
    this.cpf = cpf;
    this.criadoEm = criadoEm;
  }

  static fromRow(row) {
    return new Usuario({
      id: row.id,
      nome: row.nome,
      senhaHash: row.senha_hash,
      criadoEm: row.criado_em,
      email: row.email,
      cpf: row.cpf,
    });
  }

  toJSON() {
    const { senhaHash, ...publico } = this;
    return publico;
  }
}