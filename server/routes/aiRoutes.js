const express = require("express");

const {
generateSummary,
generateSkills,
generateCoverLetter,
} = require("../controllers/aiController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/summary", protect, generateSummary);

router.post("/skills", protect, generateSkills);

router.post("/cover-letter", protect, generateCoverLetter);

module.exports = router;