/**
 * /api/metricas — la pestaña Métricas (2026-12-01). La cuenta vive en
 * `services/metricas.ts`; esto valida y responde.
 *
 * GET /api/metricas?mes=AAAA-MM       todo lo de la pestaña en JSON (por defecto, el mes de hoy en Madrid).
 * PUT /api/metricas/objetivos          {metrica, valor, mes?} cambia un objetivo.
 *
 * Cambiar objetivos: el mismo criterio que aprobar correos de la newsletter
 * (`puedeAprobar`, por la identidad del login central) o el token de máquina
 * `API_TOKEN`, para que una rutina pueda hacerlo. Lo que mande el navegador en el
 * cuerpo no da permiso.
 */
import express, { Router, Request, Response } from 'express';
import { construirMetricas, guardarObjetivo, validarObjetivo, esMes, partesMadrid, type FilaObjetivo } from '../services/metricas';
import { puedeAprobar } from '../services/newsletter';
import { identidadDe, esMaquina, type Identidad } from '../middleware/basicAuth';

export interface DepsMetricas {
  construirMetricas: typeof construirMetricas;
  guardarObjetivo: (o: { metrica: string; mes: string; valor: number | null }, quien: string) => Promise<FilaObjetivo>;
  puedeAprobar: (id: Identidad | null) => boolean;
  identidadDe: (req: Request) => Identidad | null;
  esMaquina: (req: Request) => boolean;
}

export const serviciosReales: DepsMetricas = { construirMetricas, guardarObjetivo, puedeAprobar, identidadDe, esMaquina };

export function crearRouter(deps: DepsMetricas = serviciosReales): Router {
  const router = Router();
  router.use(express.json({ limit: '10kb' }));

  const puedeEditar = (req: Request) => deps.esMaquina(req) || deps.puedeAprobar(deps.identidadDe(req));

  router.get('/', async (req: Request, res: Response) => {
    try {
      const pedido = req.query.mes;
      if (pedido != null && !esMes(pedido)) return res.status(400).json({ error: 'El mes va como AAAA-MM' });
      const mes = (pedido as string) || partesMadrid(new Date()).mes;
      res.json(await deps.construirMetricas(mes, { puedoEditar: puedeEditar(req) }));
    } catch (err: any) {
      console.error('[metricas]', err);
      res.status(500).json({ error: err.message });
    }
  });

  router.put('/objetivos', async (req: Request, res: Response) => {
    try {
      if (!puedeEditar(req)) return res.status(403).json({ error: 'Los objetivos los cambia Iker (o una rutina con API_TOKEN)' });
      const o = validarObjetivo(req.body);
      if (typeof o === 'string') return res.status(400).json({ error: o });
      const yo = deps.identidadDe(req);
      const quien = yo ? yo.email : 'API_TOKEN';
      res.json(await deps.guardarObjetivo(o, quien));
    } catch (err: any) {
      console.error('[metricas/objetivos]', err);
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}

export default crearRouter();
