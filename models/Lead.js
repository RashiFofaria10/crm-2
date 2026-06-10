const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema(
{
  name: String,
  phone: String,
  email: String,
  source: String,
  status: {
    type: String,
    default: "New",
  },
},
{ timestamps: true }
);

module.exports = mongoose.model("Lead", LeadSchema);