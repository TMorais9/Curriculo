const portfolioData = require("../data/portfolioData");

function getPortfolio(req, res) {
    res.status(200).json(portfolioData);
}

function getSkills(req, res) {
    res.status(200).json(portfolioData.skills);
}

function getExperience(req, res) {
    res.status(200).json(portfolioData.experience);
}

function getMaterials(req, res) {
    res.status(200).json(portfolioData.materials);
}

module.exports = {
    getPortfolio,
    getSkills,
    getExperience,
    getMaterials
};