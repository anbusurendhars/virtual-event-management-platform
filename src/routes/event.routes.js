import express from "express";
import {
  authMiddleware,
  organizerOnly,
} from "../middleware/auth.middleware.js";
import * as controller from "../controllers/event.controller.js";

const router = express.Router();

router.get("/", authMiddleware, controller.list);
router.post("/", authMiddleware, organizerOnly, controller.create);
router.put("/:id", authMiddleware, organizerOnly, controller.update);
router.delete("/:id", authMiddleware, organizerOnly, controller.remove);
router.post("/:id/register", authMiddleware, controller.register);

export default router;
