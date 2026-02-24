import accountModel from "../models/account.model.js";

export const createAccountController = async (req, res) => {
  const user = req.user;

  const account = await accountModel.create({ user: user._id });

  res.status(201).json({ message: "Account successfully created", account });
};

export const getAccountbalance = async (req, res) => {
  const { accountID } = req.params;
  const account = await accountModel.findById({
    _id: accountID,
    user: req.user,
  });
  if (!account) {
    return res.status(404).json({ message: "Account not found" });
  }
  const balance = await account.getBalance();
  res.status(200).json({ message: "Account balance", balance });
};
