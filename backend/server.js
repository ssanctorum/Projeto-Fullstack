// backend/server.js
import express from "express";
import cors from "cors";
import usuarioRoutes from "./src/routes/usuario.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import pool from "./src/database/connection.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

// (passo 2: middlewares entram aqui)
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// (passo 3: rotas entram aqui)
app.get("/aluno", (req, res) => {
  res.status(200).json({
    nome: "Warlley Kaio dos Santos Firmino",
    curso: "Análise e Desenvolvimento de Sistemas",
    matricula: "2525050059",
  });
});

app.get("/aluno/:matricula", (req, res) => {
  const { matricula } = req.params;
  // devolva { matricula } em JSON
  res.json({ matricula });
});

app.use("/usuarios", usuarioRoutes);
app.use("/auth", authRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  res.status(status).json({ erro: status === 500 ? "Erro interno" : "Requisição inválida" });
});

await pool.query("SELECT 1");
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});