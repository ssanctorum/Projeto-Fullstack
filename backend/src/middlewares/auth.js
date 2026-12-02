import jwt from "jsonwebtoken";

// uso: router.get("/", autenticar, ctrl.listar);
export function autenticar(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? "").split(" ");
  if (tipo !== "Bearer" || !token) return res.sendStatus(401);
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return res.sendStatus(401);
  }
}

export function somenteDono(req, res, next) {
  if (req.usuario.sub !== Number(req.params.id)) return res.sendStatus(403);
  return next();
}
