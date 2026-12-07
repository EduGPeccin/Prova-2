import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./src/generated/prisma/client";

const adapter = new PrismaMariaDb({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "",
    database: "voluntariado",
    connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

async function main() {
    await prisma.$connect();

    console.log("Conexão com o Prisma realizada com sucesso!");

    const voluntarios = await prisma.voluntarios.findMany({
        select: {
            id: true,
            nome: true,
            email: true,
            role: true,
        },
    });

    console.log("Voluntários:");
    console.table(voluntarios);

    const eventos = await prisma.eventos.findMany();

    console.log("Eventos:");
    console.table(eventos);
}

main()
    .catch((error) => {
        console.error("Erro ao executar o Prisma:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });