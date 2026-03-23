import bcrypt from "bcrypt";
import User from "../models/user.model.js";

export const changePassword = async (req, res) => {
  try {
    const { userId, newPassword } = req.body;

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const [updatedRows] = await User.update(
      { password: hashedPassword, mustChangePassword: false },
      { where: { id: userId } },
    );

    if (updatedRows === 0) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    res.json({ message: "Пароль успешно изменен!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteAccount = async (req, res) => {
  try {
    const { userId, password } = req.body;
    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Неверный пароль" });

    await user.destroy();
    res.json({ message: "Аккаунт успешно удален" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const changeEmail = async (req, res) => {
  try {
    const { userId, newEmail, password } = req.body;
    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Неверный пароль" });

    const emailExists = await User.findOne({ where: { email: newEmail } });
    if (emailExists)
      return res.status(400).json({ error: "Этот email уже занят" });

    user.email = newEmail;
    await user.save();
    res.json({ message: "Email успешно обновлен" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
