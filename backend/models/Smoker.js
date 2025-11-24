const mongoose = require("mongoose");

const smokeLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    count: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);
const SmokeLog = mongoose.model("SmokeLog", smokeLogSchema);
module.exports = SmokeLog;
