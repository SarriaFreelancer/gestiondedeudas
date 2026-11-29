import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const SUPERADMIN_EMAIL = "davidjuanmontano7@gmail.com";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.email !== SUPERADMIN_EMAIL) {
      return NextResponse.json(
        { error: "No autorizado. Acceso restringido al Superadministrador." },
        { status: 403 }
      );
    }

    // Traer todos los usuarios registrados
    const usuarios = await prisma.usuario.findMany({
      select: {
        id: true,
        nombre: true,
        email: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Traer resumen de deudas en el sistema
    const deudas = await prisma.deuda.findMany({
      select: {
        id: true,
        saldoPendiente: true,
        estado: true,
      },
    });

    const totalDeudasCount = deudas.length;
    const deudasActivasCount = deudas.filter(
      (d) => d.estado === "ACTIVA" || d.estado === "EN_MORA"
    ).length;
    const totalGlobalSaldo = deudas.reduce(
      (sum, d) => sum + Number(d.saldoPendiente || 0),
      0
    );

    // Mapear usuarios con datos para la tabla
    const data = usuarios.map((user) => {
      const isSuper = user.email === SUPERADMIN_EMAIL;
      return {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        createdAt: user.createdAt,
        totalDeudasCount: isSuper ? totalDeudasCount : 0,
        deudasActivasCount: isSuper ? deudasActivasCount : 0,
        totalValorDeuda: isSuper ? totalGlobalSaldo : 0,
      };
    });

    return NextResponse.json({
      totalUsuarios: usuarios.length,
      usuarios: data,
    });
  } catch (error) {
    console.error("Error en /api/admin/usuarios:", error);
    return NextResponse.json(
      { error: "Error interno al consultar usuarios." },
      { status: 500 }
    );
  }
}
