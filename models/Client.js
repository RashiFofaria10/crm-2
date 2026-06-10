const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema(
  {
    client: String,
    phone: String,
    service: String,
    advisor: String,
    status: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Client", ClientSchema);