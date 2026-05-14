import { registerUser, loginUser } from "./auth.service.js";

export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json(user);
    
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { user, token } = await loginUser(req.body.email, req.body.password);

    res.status(200).json({ user, token });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};