
const prisma = require("../config/prisma.ts").default;

const camposPublicos = {
  id: true,
  nome: true,
  email: true,
  role: true,
  telefone: true,
  curso: true,
};

class VoluntariosModel {
  static async findAll() {
    return prisma.voluntarios.findMany({
      select: camposPublicos,
      orderBy: {
        id: "desc",
      },
    });
  }

  static async findById(id) {
    const voluntario = await prisma.voluntarios.findUnique({
      where: {
        id: Number(id),
      },
      select: camposPublicos,
    });

    return voluntario ?? undefined;
  }

  static async findByEmail(email) {
  const voluntario = await prisma.voluntarios.findUnique({
    where: {
      email,
    },
  });

  return voluntario ?? undefined;
}

  static async create(voluntario) {
    const {
      nome,
      email,
      password,
      role,
      telefone,
      curso,
    } = voluntario;

    return prisma.voluntarios.create({
      data: {
        nome,
        email,
        password,
        role,
        telefone,
        curso,
      },
      select: camposPublicos,
    });
  }

  static async update(id, voluntario) {
    const {
      nome,
      email,
      telefone,
      curso,
    } = voluntario;

    const resultado = await prisma.voluntarios.updateMany({
      where: {
        id: Number(id),
      },
      data: {
        nome,
        email,
        telefone,
        curso,
      },
    });

    return resultado.count > 0;
  }

  static async delete(id) {
    const resultado = await prisma.voluntarios.deleteMany({
      where: {
        id: Number(id),
      },
    });

    return resultado.count > 0;
  }
}

module.exports = VoluntariosModel;
