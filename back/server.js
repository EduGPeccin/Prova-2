require("dotenv").config();

const app = require("./src/app");
const logger = require("./src/config/logger");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info("Servidor iniciado", {
    port: PORT,
    environment: process.env.NODE_ENV || "development",
  });
});