import express from "express";
import Lead from "../models/Lead.js";

const router = express.Router();

/**
 * ➕ Create Lead
 */
router.post("/", async (req, res) => {
  try {
    const newLead = new Lead(req.body);
    const savedLead = await newLead.save();
    return res.status(201).json(savedLead); // ✅ पूरा lead object भेजो
  } catch (err) {
    console.error("❌ Error creating lead:", err.message);
    return res.status(400).json({ message: err.message });
  }
});

/**
 * 📥 Get All Leads
 */
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 }); // ✅ latest पहले
    return res.json(leads);
  } catch (err) {
    console.error("❌ Error fetching leads:", err.message);
    return res.status(500).json({ message: err.message });
  }
});

/**
 * ✏️ Update Lead
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    return res.json(updatedLead);
  } catch (err) {
    console.error("❌ Error updating lead:", err.message);
    return res.status(400).json({ message: err.message });
  }
});

/**
 * ❌ Delete Lead
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedLead = await Lead.findByIdAndDelete(req.params.id);

    if (!deletedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    return res.json({ message: "Lead deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting lead:", err.message);
    return res.status(500).json({ message: err.message });
  }
});

export default router;
