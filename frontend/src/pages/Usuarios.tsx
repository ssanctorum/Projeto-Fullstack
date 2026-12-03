import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { listarUsuarios } from "../services/api";
import type { Usuario } from "../types";

export default function Usuarios() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const controle = new AbortController();

    listarUsuarios(controle.signal)
      .then(setUsuarios)
      .catch((e) => {
        if (e.name === "AbortError") return;
        if (e.message.startsWith("Sessão expirada")) sair();
        else setErro(e.message);
      })
      .finally(() => setCarregando(false));

    return () => controle.abort(); // limpeza
  }, []);

  function sair() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  if (carregando) return <p>Carregando…</p>;
  if (erro) {
    return (
      <>
        <p className="msg-erro">{erro}</p>
        <button onClick={sair}>Sair</button>
      </>
    );
  }

  return (
    <main>
      <p className="marca">Portal UniAcesso</p>
      <h1>Usuários</h1>
      <button onClick={sair}>Sair</button>
      {/* TODO: lista com usuarios.map(...) */}
      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>{u.nome} ({u.email})</li>
        ))}
      </ul>
    </main>
  );
}
