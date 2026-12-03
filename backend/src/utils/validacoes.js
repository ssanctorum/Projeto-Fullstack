const NOME = /^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}(\s+[A-Za-zÀ-ÖØ-öø-ÿ]{2,})+$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cpfValido(cpf) {
  if (!/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(cpf)) return false;
  const d = cpf.replace(/\D/g, "");
  if (/^(\d)\1{10}$/.test(d)) return false;
  const digito = (qtd) => {
    let soma = 0;
    for (let i = 0; i < qtd; i++) soma += Number(d[i]) * (qtd + 1 - i);
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };
  return digito(9) === Number(d[9]) && digito(10) === Number(d[10]);
}

const regras = {
    nome: [(v) => v.length <= 120 && v.trim().split(/\s+/).length >= 2, "Informe nome e sobrenome (até 120 caracteres)"],
  email: [(v) => v.length <= 160 && EMAIL.test(v), "E-mail inválido"],
  senha: [(v) => v.length >= 8 && /[A-Z]/.test(v) && /\d/.test(v), "Use 8+ caracteres, 1 maiúscula e 1 número"],
  cpf: [cpfValido, "CPF inválido"],
};

export function validar(dados) {
  for (const [campo, valor] of Object.entries(dados)) {
    if (valor === undefined) continue;
    const [ok, mensagem] = regras[campo];
    if (typeof valor !== "string" || !ok(valor)) return mensagem;
  }
  return "";
}
