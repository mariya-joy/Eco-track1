import mongoose from "mongoose";

const EcofriendlyTipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      maxlength: 80,
    },
    content: {
      type: String,
      required: true,
      maxlength: 160,
    },
    type: {
      type: String,
      required: true,
      maxlength: 20,
    },
  },
  { timestamps: true }
);

// Use existing collection name "ecotips"
//const EcofriendlyTip = mongoose.model("EcofriendlyTip", EcofriendlyTipSchema, "ecotips");
const EcofriendlyTip = mongoose.models.EcofriendlyTip || mongoose.model("EcofriendlyTip", EcofriendlyTipSchema, "ecotips");

export default EcofriendlyTip;
