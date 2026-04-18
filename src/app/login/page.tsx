"use client";

import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { login } from "./actions";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

const loginSchema = z.object({
  email: z.string().email({ message: "Insira um endereço de e-mail válido." }),
  password: z.string().min(6, { message: "Senha deve ter no mínimo 6 caracteres." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("password", data.password);

    try {
      await login(formData);
    } catch (error: any) {
      toast.error(error.message || "Falha na autenticação. Verifique os dados.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Brand */}
      <div className="absolute top-8 left-10 flex items-center gap-3 text-primary">
        <div className="bg-primary text-white p-2 rounded-md">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Conciliar</h1>
      </div>
      <div className="absolute top-10 right-10 text-xs font-medium tracking-widest text-muted-foreground uppercase">
        05 &middot; Tela de Acesso
      </div>

      {/* Intro text */}
      <div className="w-full max-w-3xl mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Autenticação</h2>
        <h3 className="text-4xl md:text-5xl font-serif text-foreground tracking-tight">
          Acesso corporativo com identidade institucional.
        </h3>
      </div>

      <div className="w-full max-w-3xl flex flex-col md:flex-row shadow-2xl rounded-2xl overflow-hidden border border-border animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-backwards delay-150">
        
        {/* Left Side (Branding visual) */}
        <div className="hidden md:flex md:w-1/2 bg-primary p-12 flex-col justify-center text-primary-foreground relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
          
          <div className="z-10">
            <h4 className="text-[10px] font-semibold tracking-widest uppercase text-white/50 mb-4">Análise Pós-Auditoria</h4>
            <h2 className="text-4xl font-serif text-white tracking-tight mb-4">
              Conciliação entre auditoria e execução do prestador.
            </h2>
            <div className="absolute bottom-8 left-12 text-[10px] tracking-widest text-white/40 uppercase">
              V 1.0.0 &middot; Homologação
            </div>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="w-full md:w-1/2 bg-card p-10 flex flex-col justify-center">
          <h4 className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground mb-4">Acesso Restrito</h4>
          <h2 className="text-2xl text-card-foreground font-semibold mb-1">Entre na sua conta</h2>
          <p className="text-sm text-muted-foreground mb-8">Use suas credenciais corporativas.</p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <Label className="uppercase text-[10px] tracking-widest text-muted-foreground font-semibold">E-mail</Label>
                    <FormControl>
                      <Input 
                        placeholder="contato@hospital.br" 
                        {...field} 
                        className="h-12 border-muted-foreground/30 focus-visible:ring-primary"
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <Label className="uppercase text-[10px] tracking-widest text-muted-foreground font-semibold">Senha</Label>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        {...field} 
                        className="h-12 border-muted-foreground/30 focus-visible:ring-primary"
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Entrar"}
              </Button>
            </form>
          </Form>
        </div>

      </div>
    </div>
  );
}
