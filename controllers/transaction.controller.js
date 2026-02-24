import Transaction from "../models/transaction.model.js";
import ledgerModel from "../models/ledger.model.js";
import { sendRegistrationEmail } from "../services/email.services.js";
import accountModel from "../models/account.model.js";
import mongoose from "mongoose";

export const createTransaction = async (req, res) => {
  // Validate the request:
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const fromUserAccount = await accountModel.findOne({ _id: fromAccount });
  const toUserAccount = await accountModel.findOne({ _id: toAccount });

  if (!fromUserAccount || !toUserAccount) {
    return res.status(400).json({ message: "Account not found" });
  }

  // Validate the idempotency key:
  const isTransactionAlreadyExists = await Transaction.findOne({
    idempotencyKey: idempotencyKey,
  });
  if (isTransactionAlreadyExists) {
    if (isTransactionAlreadyExists.status === "completed") {
      return res.status(200).json({ message: "Transaction already completed" });
    }
    if (isTransactionAlreadyExists.status === "pending") {
      return res.status(200).json({ message: "Transaction is still pending" });
    }
    if (isTransactionAlreadyExists.status === "failed") {
      return res.status(200).json({ message: "Transaction is failed" });
    }
    if (isTransactionAlreadyExists.status === "reversed") {
      return res
        .status(200)
        .json({ message: "Transaction was reversed. Please retry" });
    }
  }

  // Check account status: (Basically the fromAccount and the toAccount needs to be active in order for the transaction to be triggered)
  if (
    fromUserAccount.status !== "active" ||
    toUserAccount.status !== "active"
  ) {
    return res
      .status(400)
      .json({ message: "Both fromAccount and toAccount are not active" });
  }

  // Derive sender balance from ledger:
  const balance = await fromUserAccount.getBalance();

  if (balance < amount) {
    return res.status(400).json({
      message: `Insufficient balance. Current balance is ${balance}, Requested amount is ${amount}`,
    });
  }

  // Create a new transaction (pending):
  const session = await mongoose.startSession();
  session.startTransaction();

  const transaction = await Transaction.create(
    {
      fromAccount,
      toAccount,
      amount,
      idempotencyKey,
      status: "pending",
    },
    { session },
  );

  const debitLedgerEntry = await ledgerModel.create(
    {
      transaction: transaction._id,
      account: fromAccount,
      type: "debit",
      amount: amount,
    },
    { session },
  );
  const creditLedgerEntry = await ledgerModel.create(
    {
      transaction: transaction._id,
      account: toAccount,
      type: "credit",
      amount: amount,
    },
    { session },
  );

  transaction.status = "completed";
  await transaction.save({ session });

  await session.commitTransaction();
  await session.endSession();

  await sendRegistrationEmail(req.user.email, req.user.name, amount, toAccount);

  res
    .status(201)
    .json({ message: "Transaction successfully completed", transaction });
};
