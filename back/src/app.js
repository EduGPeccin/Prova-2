
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const loggerMiddleware = require("./middlewares/logger.middleware");

const authRoutes = require("./routes/auth.routes");
const publicRoutes = require("./routes/public.routes");
const protectedRoutes = require("./routes/protected.routes");

const app = express();

app.use(loggerMiddleware);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Habilita o CORS
app.use(cors());

// Permite receber requisições JSON
app.use(express.json());

// Rotas da API
app.use("/auth", authRoutes);
app.use("/public", publicRoutes);
app.use("/protected", protectedRoutes);

module.exports = app;
