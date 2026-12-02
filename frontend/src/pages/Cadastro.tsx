import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import {
  cpfValido,
  mascaraCpf,
  somenteDigitos,
  validarEmail,
  validarNome,
  validarSenhaForte,
} from "../utils/validacoes";
// antes
// import { cadastrarMock as cadastrar } from "../services/mock";
// depois
import { cadastrar } from "../services/api";

type Campo = "nome" | "email" | "senha" | "cpf";
const vazio = { nome: "", email: "", senha: "", cpf: "" };
const regras: Record<Campo, (v: string) => string> = {
  nome: validarNome,
  email: validarEmail,
  senha: validarSenhaForte,
  cpf: (v) => (cpfValido(v) ? "" : "CPF inválido"),
};

export default function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState(vazio);
  const [erros, setErros] =
    useState<Partial<Record<Campo, string>>>({});
  const [enviando, setEnviando] = useState(false);
  const [erroGeral, setErroGeral] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const name = e.target.name as Campo;
    const value = name === "cpf" ? mascaraCpf(e.target.value)
      : e.target.value;
    setForm((f) => ({ ...f, [name]: value }));
    setErros((er) => ({ ...er, [name]: regras[name](value) }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const novos = Object.fromEntries(
      (Object.keys(regras) as Campo[]).map((c) => [c, regras[c](form[c])])
    );
    setErros(novos);
    if (Object.values(novos).some(Boolean)) return;

    setEnviando(true);
    setErroGeral("");
    try {
      await cadastrar({ ...form, cpf: somenteDigitos(form.cpf) });
      navigate("/login", {
        state: { msg: "Cadastro realizado com sucesso! Faça login." },
      });
    } catch (err) {
      setErroGeral((err as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main>
      <p className="marca">Portal UniAcesso</p>
      <h1>Criar conta</h1>
      <form onSubmit={handleSubmit} noValidate>
        <CampoTexto label="Nome completo" name="nome" value={form.nome}
          onChange={handleChange} erro={erros.nome} />
        <CampoTexto label="E-mail" name="email" value={form.email}
          onChange={handleChange} erro={erros.email} />
        <CampoTexto label="CPF" name="cpf" value={form.cpf}
          inputMode="numeric"
          onChange={handleChange} erro={erros.cpf} />
        <CampoTexto label="Senha" name="senha" type="password"
          value={form.senha}
          onChange={handleChange} erro={erros.senha} />
        {erroGeral && <p className="msg-erro">{erroGeral}</p>}
        <button disabled={enviando}>
          {enviando ? "Cadastrando…" : "Cadastrar"}
        </button>
      </form>
      <p>Já tem conta? <Link to="/login">Entrar</Link></p>
    </main>
  );
}
