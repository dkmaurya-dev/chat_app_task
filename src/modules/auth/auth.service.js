import jwt from "jsonwebtoken";
import User from "../users/user.model.js";
export const generateToken = (id) => {
//   const payload = {
//     id: user._id,
//     name: user.name,
//     email: user.email,
//     exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
//   };
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

export const registerUser = async (userData) => {
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    const err = new Error("User already exists");
    err.statusCode = 400;
    throw err;
  }
    const newUser = await User.create({username: userData.username, email: userData.email, password: userData.password});

  return {_id:newUser._id, username:newUser.username, email:newUser.email, token:generateToken(newUser._id)};
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }
  const isPasswordCorrect = await user.comparePassword(password);
  if (!isPasswordCorrect) {
    throw new Error("Incorrect password");
  }
  const token = generateToken(user);
  return { user, token };
};              