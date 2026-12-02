import type { NovoUsuario, Usuario } from "../types";

const API = import.meta.env.VITE_API_URL;

// fetch só rejeita em erro de rede: aqui viram uma mensagem amigável
async function chamar(url: string, init: RequestInit) {
  try {
    return await fetch(url, init);
  } catch (e) {
    if ((e as Error).name === "AbortError") throw e;
    throw new Error("Não foi possível conectar ao servidor. Tente novamente.");
  }
}

export async function login(email: string, senha: string) {
  const res = await chamar(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
    signal: AbortSignal.timeout(8000),
  });
  const dados = await res.json();
  if (!res.ok) throw new Error(dados.erro ?? "Erro ao entrar");
  return dados as { token: string };
}

export async function cadastrar(dados: NovoUsuario) {
  const res = await chamar(`${API}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
    signal: AbortSignal.timeout(8000),
  });
  const corpo = await res.json();
  if (!res.ok) throw new Error(corpo.erro ?? "Erro ao cadastrar");
  return corpo as Usuario;
}

export async function listarUsuarios(signal?: AbortSignal) {
  const token = localStorage.getItem("token");
  const res = await chamar(`${API}/usuarios`, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  });
  if (!res.ok) {
    throw new Error(
      res.status === 401
        ? "Sessão expirada. Entre novamente."
        : "Erro ao carregar usuários"
    );
  }
  return (await res.json()) as Usuario[];
}
