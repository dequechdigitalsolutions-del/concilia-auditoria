"use client";

import { useState } from "react";
import { FileUploadDropzone } from "@/components/FileUploadDropzone";
import { AnalysisResultTable } from "@/components/AnalysisResultTable";
import { analyzeDocuments } from "@/app/actions/analyze";
import { logout } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { AnalysisResultType } from "@/lib/schemas";
import { Loader2, ShieldCheck, FileSearch } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const [auditFiles, setAuditFiles] = useState<File[]>([]);
  const [billingFiles, setBillingFiles] = useState<File[]>([]);
  const [evolutionFiles, setEvolutionFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResultType[] | null>(null);

  const handleAnalyze = async () => {
    if (auditFiles.length === 0 && billingFiles.length === 0 && evolutionFiles.length === 0) {
      toast.error("Adicione os documentos para iniciar a análise.");
      return;
    }

    setIsLoading(true);
    setResults(null);

    const formData = new FormData();
    auditFiles.forEach((f) => formData.append("auditFiles", f));
    billingFiles.forEach((f) => formData.append("billingFiles", f));
    evolutionFiles.forEach((f) => formData.append("evolutionFiles", f));

    try {
      const response = await analyzeDocuments(formData);
      setResults(response);
      toast.success("Análise concluída com sucesso!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro desconhecido");
    } finally {
      setIsLoading(false);
    }
  };

  const clearResults = () => {
    setResults(null);
    setAuditFiles([]);
    setBillingFiles([]);
    setEvolutionFiles([]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Header Corporativo */}
      <header className="bg-white border-b py-6 px-10 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3 text-primary">
          <div className="bg-primary text-white p-2 rounded-md">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Conciliar</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-xs font-medium tracking-widest text-muted-foreground uppercase hidden md:block">
            06 &middot; Upload de Documentos
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => logout()} 
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            Sair da conta
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-10 pt-16">
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Fluxo &middot; Envio</h2>
          <h3 className="text-4xl font-serif text-[#0E1F24] mb-2 tracking-tight">
            Três campos de upload, a dupla checagem.
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mt-4">
            Faça o envio dos três pilares fundamentais (Auditoria, Prestador e Evidências clínicas) para a análise com inteligência e processamento das regras de Home Care.
          </p>
        </div>

        {/* Dropzones */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <FileUploadDropzone
            title="Documentos da Auditoria"
            description="Relatório emitido pela equipe do hospital com orçamentos válidos"
            files={auditFiles}
            onFilesAdded={(f) => setAuditFiles([...auditFiles, ...f])}
            onRemoveFile={(i) => setAuditFiles(auditFiles.filter((_, idx) => idx !== i))}
          />
          <FileUploadDropzone
            title="Relatório de Faturamento"
            description="Documentos de cobrança do prestador listando executado"
            files={billingFiles}
            onFilesAdded={(f) => setBillingFiles([...billingFiles, ...f])}
            onRemoveFile={(i) => setBillingFiles(billingFiles.filter((_, idx) => idx !== i))}
          />
          <FileUploadDropzone
            title="Evoluções & Assinaturas"
            description="Prontuários e checagens assinados na prestação do serviço"
            files={evolutionFiles}
            onFilesAdded={(f) => setEvolutionFiles([...evolutionFiles, ...f])}
            onRemoveFile={(i) => setEvolutionFiles(evolutionFiles.filter((_, idx) => idx !== i))}
          />
        </div>

        {/* Call to Action */}
        <div className="flex items-center justify-center pt-6 pb-12 border-b">
          <Button 
            size="lg" 
            onClick={handleAnalyze} 
            disabled={isLoading}
            className="w-full md:w-auto md:min-w-[400px] h-14 text-base bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/20"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processando Documentos...
              </>
            ) : (
              <>
                <FileSearch className="mr-2 h-5 w-5" />
                Realizar Análise de Conformidade
              </>
            )}
          </Button>
        </div>

        {/* Resultados */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
            <p className="font-medium text-lg">Lendo PDFs e extraindo dados estruturados...</p>
            <p className="text-sm">Aplicando as regras do setor clínico. Isso pode levar alguns segundos.</p>
          </div>
        )}

        {results && !isLoading && (
          <div className="pt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-end mb-8">
               <div>
                 <h2 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">07 &middot; Comparativo</h2>
                 <h3 className="text-3xl font-serif text-[#0E1F24] tracking-tight">Aprovado por auditoria × Executado pelo prestador.</h3>
               </div>
               <Button onClick={clearResults} variant="outline" className="font-semibold">Nova Análise</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="shadow-sm border border-border">
                <CardContent className="pt-6">
                  <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Conformidade</p>
                  <p className="text-5xl font-light text-success mb-2">
                    {Math.round((results.filter(r => r.status === "Conforme").length / results.length) * 100)}%
                  </p>
                  <p className="text-sm text-muted-foreground">{results.filter(r => r.status === "Conforme").length} de {results.length} itens</p>
                </CardContent>
              </Card>

              <Card className="shadow-sm border border-border">
                <CardContent className="pt-6">
                  <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Itens Conformes</p>
                  <p className="text-5xl font-light text-success mb-2">{results.filter(r => r.status === "Conforme").length}</p>
                  <p className="text-sm text-muted-foreground">OK</p>
                </CardContent>
              </Card>

              <Card className="shadow-sm border border-border">
                <CardContent className="pt-6">
                  <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Divergências</p>
                  <p className="text-5xl font-light text-destructive mb-2">{results.filter(r => r.status !== "Conforme").length}</p>
                  <p className="text-sm text-muted-foreground">Requer revisão</p>
                </CardContent>
              </Card>
            </div>

            <AnalysisResultTable results={results} />
          </div>
        )}
      </main>
    </div>
  );
}
