import { Navigate } from "react-router";

// componente guarda-costas
export function RotaProtegida({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}
