"use server";

import * as Sentry from "@sentry/nextjs";
import { AnalysisResultType } from "@/lib/schemas";

export async function analyzeDocuments(formData: FormData): Promise<AnalysisResultType[]> {
  try {
    // Simular tempo de processamento do OCR / LLM (2.5s)
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Acessar os arquivos do FormData (Apenas para fins ilustrativos do código)
    // const auditFiles = formData.getAll("auditFiles");
    // const billingFiles = formData.getAll("billingFiles");
    // const evolutionFiles = formData.getAll("evolutionFiles");

    // Simulando regras de validação (Sentry alertará caso falhe arbitrariamente num caso teste)
    const testErrorTrigger = formData.get("testError");
    if (testErrorTrigger === "true") {
      throw new Error("Falha na extração de PDF corrompido");
    }

    // Mock do resultado baseado na imagem de Design (Aprovado x Executado)
    const mockResults: AnalysisResultType[] = [
      {
        item: "Fisioterapia",
        qtdAuditoria: 10,
        qtdFaturamento: 10,
        qtdEvolucoes: 10,
        status: "Conforme",
        diferenca: 0,
      },
      {
        item: "Fonoaudiologia",
        qtdAuditoria: 8,
        qtdFaturamento: 8,
        qtdEvolucoes: 8,
        status: "Conforme",
        diferenca: 0,
      },
      {
        item: "Enfermagem (visitas)",
        qtdAuditoria: 24,
        qtdFaturamento: 22,
        qtdEvolucoes: 22,
        status: "Faltante",
        diferenca: -2,
        motivosDivergencia: ["Faturamento abaixo do autorizado"],
      },
      {
        item: "Técnico de enfermagem",
        qtdAuditoria: 30,
        qtdFaturamento: 30,
        qtdEvolucoes: 30,
        status: "Conforme",
        diferenca: 0,
      },
      {
        item: "Visitas médicas",
        qtdAuditoria: 4,
        qtdFaturamento: 5,
        qtdEvolucoes: 5,
        status: "Excedente",
        diferenca: 1,
        motivosDivergencia: ["Excedeu limite autorizado (4)"],
      },
      {
        item: "Curativos e gazes (Pacotes)",
        qtdAuditoria: 10,
        qtdFaturamento: 10,
        qtdEvolucoes: 7,
        status: "Divergente",
        diferenca: 0,
        motivosDivergencia: ["Evoluções (7) não correspondem ao faturado (10)"],
      }
    ];

    return mockResults;

  } catch (error) {
    // Integração com Sentry configurada/pronta
    Sentry.captureException(error);
    console.error("Erro na análise de documentos:", error);
    throw new Error("Falha ao analisar os documentos. A equipe foi notificada.");
  }
}
