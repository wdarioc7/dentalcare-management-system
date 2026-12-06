
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";

import { PrismaClient } from "../generated/prisma/client";

const validStatuses = [
  "SCHEDULED",
  "CONFIRMED",
  "CHECKED_IN",
  "COMPLETED",
  "CANCELLED",
  "NO_SHOW",
] as const;

type AppointmentStatus = (typeof validStatuses)[number];

@Injectable()
export class AppointmentsService {
  constructor(private db: PrismaClient) {}

  list(from?: string, to?: string) {
    return this.db.appointment.findMany({
      where: {
        ...(from || to
          ? {
              startsAt: {
                ...(from ? { gte: new Date(from) } : {}),
                ...(to ? { lte: new Date(to) } : {}),
              },
            }
          : {}),
      },
      include: {
        patient: true,
        dentist: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
      orderBy: {
        startsAt: "asc",
      },
      take: 300,
    });
  }

  async create(d: any) {
    const start = new Date(d.startsAt);
    const end = new Date(d.endsAt);

    if (!(start < end)) {
      throw new BadRequestException(
        "La hora final debe ser posterior a la inicial",
      );
    }

    const overlap = await this.db.appointment.findFirst({
      where: {
        dentistId: d.dentistId,
        status: {
          notIn: ["CANCELLED", "NO_SHOW"],
        },
        startsAt: { lt: end },
        endsAt: { gt: start },
      },
    });

    if (overlap) {
      throw new BadRequestException(
        "El profesional ya tiene una cita en ese horario",
      );
    }

    return this.db.appointment.create({
      data: {
        ...d,
        startsAt: start,
        endsAt: end,
      },
      include: {
        patient: true,
      },
    });
  }

  async status(id: string, status: string) {
    if (!validStatuses.includes(status as AppointmentStatus)) {
      throw new BadRequestException("Estado inválido");
    }

    const appointment = await this.db.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException();
    }

    return this.db.appointment.update({
      where: { id },
      data: {
        status: status as AppointmentStatus,
      },
      include: {
        patient: true,
      },
    });
  }
}

