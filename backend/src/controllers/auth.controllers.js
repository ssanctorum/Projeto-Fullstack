import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import repo from "../repositories/usuario.repository.js";

export async function login(req, res) {
  const { email, senha } = req.body ?? {};
    // 1. faltou email ou senha? → 400
  if (typeof email !== "string" || typeof senha !== "string" || !email || !senha) {
    return res.status(400).json({ erro: "Campos obrigatórios" });
  }
  // 2. busque o usuário pelo email
  const usuario = await repo.buscarPorEmail(email);
  // 3. compare: await bcrypt.compare(senha, usuario.senhaHash)
  // 4. falhou? → 401 { erro: "Credenciais inválidas" }
  if (!usuario || !(await bcrypt.compare(senha, usuario.senhaHash))) {
    return res.status(401).json({ erro: "Credenciais inválidas" });
  }
  const token = jwt.sign(
    { sub: usuario.id, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return res.json({ token });
}