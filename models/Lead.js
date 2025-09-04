import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName:  { type: String, required: true, trim: true },
    email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone:     { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    address1:  { type: String, trim: true },
    address2:  { type: String, trim: true },
    city:      { type: String, trim: true },
    state:     { type: String, trim: true },
    zip:       { type: String, trim: true },
  },
  {
    collection: "LeadManage",
    timestamps: true, // ✅ createdAt, updatedAt
  }
);

export default mongoose.model("Lead", leadSchema);
