import { z } from "zod";

export const auditSchema = z.object({
  item: z.string(),
  qtdAutorizada: z.number(),
  valorUnitario: z.number(),
});

export const billingSchema = z.object({
  item: z.string(),
  qtdCobrada: z.number(),
  valorUnitario: z.number(),
});

export const evolutionSchema = z.object({
  item: z.string(),
  qtdExecutada: z.number(),
  assinaturasValidas: z.boolean(),
});

export const analysisResultSchema = z.object({
  item: z.string(),
  qtdAuditoria: z.number(),
  qtdFaturamento: z.number(),
  qtdEvolucoes: z.number(),
  status: z.enum(["Conforme", "Divergente", "Faltante", "Excedente"]),
  diferenca: z.number(),
  motivosDivergencia: z.array(z.string()).optional(),
});

export type AuditType = z.infer<typeof auditSchema>;
export type BillingType = z.infer<typeof billingSchema>;
export type EvolutionType = z.infer<typeof evolutionSchema>;
export type AnalysisResultType = z.infer<typeof analysisResultSchema>;
