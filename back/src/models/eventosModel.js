
const prisma = require("../config/prisma.ts").default;

const statusPrisma = {
  "Planejado": "Planejado",
  "Em andamento": "Em_andamento",
  "Concluído": "Concluido",
  "Cancelado": "Cancelado",
};

const statusOriginal = {
  "Planejado": "Planejado",
  "Em_andamento": "Em andamento",
  "Concluido": "Concluído",
  "Cancelado": "Cancelado",
};

function formatarEvento(evento) {
  if (!evento) return undefined;

  return {
    ...evento,
    data_evento: evento.data_evento.toISOString().slice(0, 10),
    horario: evento.horario.toISOString().slice(11, 19),
    status: statusOriginal[evento.status] ?? evento.status,
  };
}

function prepararDados(evento) {
  const {
    titulo,
    descricao,
    data_evento,
    local,
    horario,
    vagas,
    status,
  } = evento;

  const hora = horario.length === 5
    ? `${horario}:00`
    : horario;

  return {
    titulo,
    descricao,
    data_evento: new Date(`${data_evento}T00:00:00.000Z`),
    local,
    horario: new Date(`1970-01-01T${hora}Z`),
    vagas: Number(vagas),
    status: statusPrisma[status] ?? status,
  };
}

class EventosModel {
  static async findAll() {
    const eventos = await prisma.eventos.findMany({
      orderBy: {
        id: "desc",
      },
    });

    return eventos.map(formatarEvento);
  }

  static async findById(id) {
    const evento = await prisma.eventos.findUnique({
      where: {
        id: Number(id),
      },
    });

    return formatarEvento(evento);
  }

  static async create(evento) {
    const resultado = await prisma.eventos.create({
      data: prepararDados(evento),
    });

    return resultado.id;
  }

  static async update(id, evento) {
    const resultado = await prisma.eventos.updateMany({
      where: {
        id: Number(id),
      },
      data: prepararDados(evento),
    });

    return resultado.count > 0;
  }

  static async delete(id) {
    const resultado = await prisma.eventos.deleteMany({
      where: {
        id: Number(id),
      },
    });

    return resultado.count > 0;
  }
}

module.exports = EventosModel;
