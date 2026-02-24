import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import {sendRegistrationEmail} from "../services/email.services.js";

//User register controller:
export const registerController = async (req, res) => {
  const { name, email, password } = req.body;

  const isExists = await User.findOne({ email });
  if (isExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({ name, email, password });

  //create a token for registering the user:
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "1d",
  });

  //setting the token in the cookie:
  res.cookie("token", token);

  res.status(201).json({
    message: "User successfully created",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
    token,
  });

  await sendRegistrationEmail(user.email,user.name);
};

//User login controller:
export const loginController = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  const isValidPassword = await user.comparePassword(password);
  if (!isValidPassword) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "1d",
  });

  //setting the token in the cookie:
  res.cookie("token", token);

  res.status(201).json({
    message: "User successfully created",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
    token,
  });
};

// User logout controller:
export const logoutController = async (req, res) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
  if(!token){
    return res.status(400).json({message:"Unauthorized"});
  }
  res.clearCookie("token");
  res.status(200).json({ message: "User successfully logged out" });
};
