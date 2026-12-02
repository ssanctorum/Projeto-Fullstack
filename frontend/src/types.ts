export interface Usuario {
  id?: number;
  nome: string;
  email: string;
  cpf: string;
}

export interface NovoUsuario {
  nome: string;
  email: string;
  senha: string;
  cpf: string;
}
