import { Router } from "express";
import * as ctrl from "../controllers/usuario.controllers.js";
import { autenticar, somenteDono } from "../middlewares/auth.js";

const router = Router();
router.get("/", autenticar, ctrl.listar);
router.get("/:id", autenticar, ctrl.buscarPorId);
// TODO: post, put, delete
router.post("/", ctrl.criar);
router.put("/:id", autenticar, somenteDono, ctrl.atualizar);
router.delete("/:id", autenticar, somenteDono, ctrl.remover);
export default router;
