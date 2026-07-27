const express = require("express");
const cors = require("cors");
const path = require("path");

const portfolioRoutes = require("./routes/portfolioRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(
    "/files",
    express.static(path.join(__dirname, "files"))
);

app.use("/api/portfolio", portfolioRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "API do portefólio está a funcionar."
    });
});

app.use((req, res) => {
    res.status(404).json({
        error: "Rota não encontrada."
    });
});

app.listen(PORT, () => {
    console.log(`Servidor disponível em http://localhost:${PORT}`);
});