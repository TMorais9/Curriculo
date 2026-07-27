const express = require("express");

const {
    getPortfolio,
    getSkills,
    getExperience,
    getMaterials
} = require("../controllers/portfolioController");

const router = express.Router();

router.get("/", getPortfolio);
router.get("/skills", getSkills);
router.get("/experience", getExperience);
router.get("/materials", getMaterials);

module.exports = router;