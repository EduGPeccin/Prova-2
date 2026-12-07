
const logger = require("../config/logger");
const { randomUUID } = require("node:crypto");

function loggerMiddleware(req, res, next) {
    const inicio = Date.now();
    const requestId = randomUUID();

    req.requestId = requestId;

    res.setHeader("X-Request-ID", requestId);

    res.on("finish", () => {
        const duracao = Date.now() - inicio;

        const dados = {
            requestId,
            metodo: req.method,
            rota: req.path,
            status: res.statusCode,
            duracaoMs: duracao
        };

        if (res.statusCode >= 500) {
            logger.error("Erro na requisição HTTP", dados);
        } else if (res.statusCode >= 400) {
            logger.warn("Requisição HTTP malsucedida", dados);
        } else {
            logger.info("Requisição HTTP concluída", dados);
        }
    });

    next();
}

module.exports = loggerMiddleware;
