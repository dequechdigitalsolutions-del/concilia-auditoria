"use client";

import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card } from "@/components/ui/card";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadDropzoneProps {
  title: string;
  description: string;
  onFilesAdded: (files: File[]) => void;
  acceptedFiles?: string;
  maxFiles?: number;
  files: File[];
  onRemoveFile?: (index: number) => void;
}

export function FileUploadDropzone({
  title,
  description,
  onFilesAdded,
  acceptedFiles = ".pdf",
  maxFiles = 10,
  files,
  onRemoveFile,
}: FileUploadDropzoneProps) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      onFilesAdded(accepted);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles,
  });

  return (
    <Card className="flex flex-col gap-4 p-6 shadow-sm border-dashed border-2 hover:border-primary/50 transition-colors bg-[#F6F4EF]/50">
      <div className="flex flex-col gap-1 mb-2">
        <h3 className="font-semibold text-lg text-[#0E1F24] flex items-center gap-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors",
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:bg-black/5"
        )}
      >
        <input {...getInputProps()} />
        <UploadCloud className="w-10 h-10 text-primary mb-4" />
        <p className="text-sm font-medium text-center">Arraste ou procure no computador</p>
        <p className="text-xs text-muted-foreground text-center mt-1">PDF &middot; {maxFiles} arquivos máx</p>
      </div>

      {files.length > 0 && (
        <ul className="flex flex-col gap-2 mt-4">
          {files.map((file, i) => (
            <li
              key={i}
              className="flex items-center justify-between p-3 text-sm border rounded bg-white shadow-sm"
            >
              <span className="truncate max-w-[200px]">{file.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(0)} kB
                </span>
                {onRemoveFile && (
                  <button
                    type="button"
                    onClick={() => onRemoveFile(i)}
                    className="text-destructive hover:underline text-xs"
                  >
                    Excluir
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
