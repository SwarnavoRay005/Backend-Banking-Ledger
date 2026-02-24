import mongoose from "mongoose";

const transactionModel = new mongoose.Schema(
  {
    fromAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: [true, "From account is required"],
      index: true,
    },
    toAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: [true, "To account is required"],
      index: true,
    },
    status: {
      type: String,
      enum: {
        values: ["pending", "completed", "failed", "reversed"],
        message: "status can be either pending,completed,failed or reversed",
      },
      default: "pending",
    },
    amount: {
      type: Number,
      required: [true, "Amount is required for triggering transaction"],
    },
    idempotencyKey: {
      type: String,
      required: [
        true,
        "Idempotency key is required for triggering transaction",
      ],
      unique: true,
      index: true,
    },
  },
  { timestamps: true },
);

const Transaction = mongoose.model("Transaction", transactionModel);
export default Transaction;
