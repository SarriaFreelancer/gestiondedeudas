import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDeudasConDetalle } from "@/services/financeService";
import { crearDeudaSchema, getZodErrorMessage } from "@/lib/validations";
import { EstadoDeuda, EstadoCuota } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const deudas = await getDeudasConDetalle();
    return NextResponse.json(deudas);
  } catch (error: any) {
    console.error("Error al obtener deudas:", error);
    return NextResponse.json({ error: error.message || "Error al consultar deudas" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = crearDeudaSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: getZodErrorMessage(result.error) }, { status: 400 });
    }

    const data = result.data;

    const nuevaDeuda = await prisma.$transaction(async (tx) => {
      const hoy = new Date();
      const diaPago = data.diaVencimiento || 5;

      // Calcular fecha base de inicio de la primera cuota
      let fechaBaseInicio: Date;
      if (data.fechaPrimerPago) {
        const [y, m, d] = data.fechaPrimerPago.split("-").map(Number);
        fechaBaseInicio = new Date(y, m - 1, d || diaPago);
      } else {
        fechaBaseInicio = new Date(hoy.getFullYear(), hoy.getMonth(), diaPago);
      }

      let cuotasPagadas = data.cuotasPagadasIniciales || 0;
      let cuotasEnMora = data.cuotasEnMoraIniciales || 0;

      // Si el usuario especificó una fecha de primer pago en el pasado y no indicó mora manual,
      // calculamos automáticamente cuántas cuotas ya vencieron hasta el día de hoy
      if (data.fechaPrimerPago && !data.cuotasEnMoraIniciales && !data.cuotasPagadasIniciales) {
        const hoySinHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
        let vencidasCalculadas = 0;

        for (let i = 0; i < (data.tieneCuotas ? data.cuotasTotales : 0); i++) {
          const fVenc = new Date(
            fechaBaseInicio.getFullYear(),
            fechaBaseInicio.getMonth() + i,
            diaPago
          );
          if (fVenc < hoySinHora) {
            vencidasCalculadas++;
          }
        }
        cuotasEnMora = vencidasCalculadas;
      }

      const cuotasTotales = data.tieneCuotas ? data.cuotasTotales : 0;
      const cuotasPendientes = Math.max(0, cuotasTotales - cuotasPagadas);
      const valorCuota = data.tieneCuotas ? Number(data.valorCuotaMensual) : 0;
      const valorVencidoMora = cuotasEnMora * valorCuota;

      // Determinar estado de la deuda
      let estadoDeuda: EstadoDeuda = EstadoDeuda.ACTIVA;
      if (cuotasEnMora > 0) {
        estadoDeuda = EstadoDeuda.EN_MORA;
      } else if (cuotasPagadas > 0 && cuotasPendientes === 0) {
        estadoDeuda = EstadoDeuda.PAGADA;
      } else if (cuotasPagadas > 0) {
        estadoDeuda = EstadoDeuda.AL_DIA;
      }

      const deuda = await tx.deuda.create({
        data: {
          entidad: data.entidad.toUpperCase(),
          referencia: data.referencia || null,
          montoInicial: data.montoInicial,
          saldoInicial: data.montoInicial,
          saldoPendiente: data.montoInicial,
          valorCuotaMensual: valorCuota,
          cuotasTotales,
          cuotasPagadasIniciales: cuotasPagadas,
          cuotasPendientes,
          valorVencidoMora,
          cuotasEnMora,
          fechaInicio: fechaBaseInicio,
          diaVencimiento: diaPago,
          estado: estadoDeuda,
          tieneCuotas: data.tieneCuotas,
          observaciones: data.observaciones || null,
        },
      });

      // Generar cuotas si tiene plan de cuotas
      if (data.tieneCuotas && cuotasTotales > 0) {
        const cuotas = [];
        for (let i = 1; i <= cuotasTotales; i++) {
          const fechaVenc = new Date(
            fechaBaseInicio.getFullYear(),
            fechaBaseInicio.getMonth() + i - 1,
            diaPago
          );

          let estadoCuota: EstadoCuota = EstadoCuota.PENDIENTE;
          let esMora = false;
          let fechaPago: Date | null = null;

          if (i <= cuotasPagadas) {
            estadoCuota = EstadoCuota.PAGADA;
            fechaPago = new Date(fechaVenc.getFullYear(), fechaVenc.getMonth(), Math.max(1, diaPago - 1));
          } else if (i <= cuotasPagadas + cuotasEnMora) {
            estadoCuota = EstadoCuota.VENCIDA;
            esMora = true;
          }

          cuotas.push({
            deudaId: deuda.id,
            numeroCuota: i,
            valor: valorCuota,
            fechaVencimiento: fechaVenc,
            fechaPago,
            estado: estadoCuota,
            esMora,
          });
        }
        await tx.cuota.createMany({ data: cuotas });
      }

      return deuda;
    });

    return NextResponse.json({ success: true, deuda: nuevaDeuda }, { status: 201 });
  } catch (error: any) {
    console.error("Error al crear deuda:", error);
    return NextResponse.json({ error: error.message || "Error al crear la deuda" }, { status: 500 });
  }
}
