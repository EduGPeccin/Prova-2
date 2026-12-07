
import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "../src/config/prisma";

async function main() {
    const senha = process.env.SEED_ADMIN_PASSWORD;

    if (!senha) {
        throw new Error("Configure SEED_ADMIN_PASSWORD no .env");
    }

    const password = await bcrypt.hash(senha, 10);

    await prisma.voluntarios.upsert({
        where: {
            email: "admin@ifrs.edu.br",
        },
        update: {},
        create: {
            nome: "Administrador",
            email: "admin@ifrs.edu.br",
            password,
            role: "admin",
            telefone: null,
            curso: null,
        },
    });

    const evento = await prisma.eventos.findFirst({
        where: {
            titulo: "Campanha de Voluntariado",
        },
    });

    if (!evento) {
        await prisma.eventos.create({
            data: {
                titulo: "Campanha de Voluntariado",
                descricao: "Evento inicial cadastrado pelo Seed.",
                local: "Campus IFRS",
                data_evento: new Date("2026-12-20T00:00:00Z"),
                horario: new Date("1970-01-01T14:00:00Z"),
                vagas: 30,
                status: "Planejado",
            },
        });
    }

    console.log("Seed executado com sucesso!");
}

main()
    .catch((error) => {
        console.error("Erro ao executar o Seed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
