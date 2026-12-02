import bcrypt from "bcrypt";
import repo from "../repositories/usuario.repository.js";
import { validar } from "../utils/validacoes.js";

export async function listar(req, res) {
  const usuarios = await repo.listar();
  return res.status(200).json(usuarios);
}

export async function buscarPorId(req, res) {
  const usuario = await repo.buscarPorId(Number(req.params.id));
  if (!usuario) {
    return res.status(404).json({ erro: "Não encontrado" });
  }
  return res.json(usuario);
}

// TODO: criar, atualizar, remover — siga o mesmo padrão
export async function criar(req, res) {
  const { nome, email, senha, cpf } = req.body ?? {};
  if (!nome || !email || !senha || !cpf) {
    return res.status(400).json({ erro: "Campos obrigatórios" });
  }
  const erro = validar({ nome, email, senha, cpf });
  if (erro) return res.status(400).json({ erro });
  if (await repo.buscarPorEmail(email)) {
    return res.status(409).json({ erro: "E-mail já cadastrado" });
  }
  const senhaHash = await bcrypt.hash(senha, 10);
  try {
    const usuario = await repo.criar({ nome, email, senhaHash,
      cpf: cpf.replace(/\D/g, "") });
    return res.status(201).json(usuario);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ erro: "E-mail ou CPF já cadastrado" });
    }
    throw err;
  }
}

export async function atualizar(req, res) {
  const { nome, email, cpf } = req.body ?? {};
  const erro = validar({ nome, email, cpf });
  if (erro) return res.status(400).json({ erro });
  try {
    const usuario = await repo.atualizar(Number(req.params.id),
      { nome, email, cpf: cpf?.replace(/\D/g, "") });
    if (!usuario) {
      return res.status(404).json({ erro: "Não encontrado" });
    }
    return res.status(200).json(usuario);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ erro: "E-mail ou CPF já cadastrado" });
    }
    throw err;
  }
}

export async function remover(req, res) {
  const ok = await repo.remover(Number(req.params.id));
  if (!ok) {
    return res.status(404).json({ erro: "Não encontrado" });
  }
  return res.sendStatus(204);
}
