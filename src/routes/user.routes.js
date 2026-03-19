import express from "express";
import * as userController from "../controllers/user.controller.js";
import {
  isAdmin,
  checkMustChangePassword,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/change-password", userController.changePassword);
router.post("/delete-account", userController.deleteAccount);
router.post("/change-email", userController.changeEmail);

router.get("/admin", isAdmin, (req, res) => {
  res.json({ message: "Добро пожаловать в панель управления, Админ!" });
});

router.get("/profile", checkMustChangePassword, (req, res) => {
  res.json({ message: "Ваш секретный профиль" });
});

export default router;
