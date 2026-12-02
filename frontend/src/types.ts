export interface Usuario {
  id?: number; // ? = opcional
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
