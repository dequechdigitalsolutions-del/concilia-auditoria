import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AnalysisResultType } from "@/lib/schemas";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalysisResultTableProps {
  results: AnalysisResultType[];
}

export function AnalysisResultTable({ results }: AnalysisResultTableProps) {
  if (!results || results.length === 0) return null;

  return (
    <div className="w-full bg-white rounded-lg shadow-sm border overflow-hidden mt-8">
      <Table>
        <TableHeader className="bg-[#F6F4EF]">
          <TableRow>
            <TableHead className="w-[300px]">ITEM / PROCEDIMENTO</TableHead>
            <TableHead className="text-center">APROVADO POR AUDITORIA</TableHead>
            <TableHead className="text-center text-[#C6915A]">EXECUTADO PELO PRESTADOR</TableHead>
            <TableHead className="text-center">DIF.</TableHead>
            <TableHead className="text-right">STATUS</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {results.map((row, index) => {
            const isMatch = row.status === "Conforme";
            
            return (
              <TableRow 
                key={index}
                className={cn(
                  "hover:bg-slate-50 transition-colors",
                  isMatch ? "bg-[#ecfdf5]/30" : "bg-[#fef2f2]/30"
                )}
              >
                <TableCell className="font-medium text-[#0E1F24]">{row.item}</TableCell>
                
                <TableCell className="text-center">
                  <span className="inline-flex items-center justify-center bg-slate-100 rounded px-2 py-1 font-semibold text-slate-700">
                    {row.qtdAuditoria}
                  </span>
                </TableCell>
                
                <TableCell className="text-center">
                  <span className={cn(
                    "inline-flex items-center justify-center rounded px-2 py-1 font-semibold",
                    isMatch ? "bg-slate-100 text-slate-700" : "bg-red-100 text-destructive"
                  )}>
                    {row.qtdFaturamento}
                  </span>
                </TableCell>

                <TableCell className={cn(
                  "text-center font-bold",
                  row.diferenca === 0 ? "text-success" : "text-destructive"
                )}>
                  {row.diferenca > 0 ? `+${row.diferenca}` : row.diferenca}
                </TableCell>

                <TableCell className="text-right">
                  <div className="flex justify-end">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide",
                        isMatch 
                          ? "bg-[#ecfdf5] text-success border border-[#ecfdf5]" 
                          : "bg-[#fef2f2] text-destructive border border-[#fef2f2]"
                      )}
                    >
                      {isMatch ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                      {row.status}
                    </span>
                  </div>
                  {!isMatch && row.motivosDivergencia && (
                    <div className="text-[10px] text-destructive mt-1 flex flex-col gap-0.5 max-w-[150px] ml-auto">
                      {row.motivosDivergencia.map((motivo, i) => (
                         <span key={i}>• {motivo}</span>
                      ))}
                    </div>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
