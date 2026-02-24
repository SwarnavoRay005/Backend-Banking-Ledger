import mongoose from "mongoose";

const ledgerSchema = new mongoose.Schema({
  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account",
    required: [true, "Ledger is associated with an account"],
    index: true,
    immutable: true,
  },
  amount: {
    type: Number,
    required: [true, "Amount is required"],
    immutable: true,
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction",
    required: [true, "Ledger is associated with a transaction"],
    index: true,
    immutable: true,
  },
  //transaction type: (credit,debit)
  type: {
    type: String,
    enum: {
      values: ["credit", "debit"],
      message: "Transaction type can be either credit or debit",
    },
    required: [true, "Transaction type is required"],
    immutable: true,
  },
});

function preventLedgerModification() {
  throw new error("Ledger entries are immutable and cannot be modified");
}

// Setting up the precaution so that the ledger cannot be messed with:
ledgerSchema.pre("findOneAndUpdate", preventLedgerModification);
ledgerSchema.pre("findOneAndDelete", preventLedgerModification);
ledgerSchema.pre("findOneAndReplace", preventLedgerModification);
ledgerSchema.pre("updateMany", preventLedgerModification);
ledgerSchema.pre("deleteMany", preventLedgerModification);
ledgerSchema.pre("deleteOne", preventLedgerModification);
ledgerSchema.pre("remove", preventLedgerModification);

const ledgerModel = mongoose.model("Ledger", ledgerSchema);
export default ledgerModel;
