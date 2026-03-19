import User from "../models/user.model.js";

export const checkMustChangePassword = async (req, res, next) => {
  const { userId } = req.body;
  const user = await User.findByPk(userId);

  if (user?.mustChangePassword) {
    return res.status(403).json({
      error:
        "Вы должны сначала сменить пароль! Используйте /api/user/change-password",
    });
  }
  next();
};

export const isAdmin = async (req, res, next) => {
  const { userId } = req.body;
  const user = await User.findByPk(userId);

  if (user?.role !== "admin") {
    return res
      .status(403)
      .json({ error: "Доступ запрещен. Только для администраторов." });
  }
  next();
};
