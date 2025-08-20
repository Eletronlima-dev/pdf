import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Orçamentos table (simplificada, sem referência a usuários)
export const orcamentos = pgTable("orcamentos", {
  id: serial("id").primaryKey(),
  titulo: text("titulo").notNull(),
  descricao: text("descricao"),
  nomeCompleto: text("nome_completo").notNull(),
  telefone: text("telefone"),
  email: text("email").notNull(),
  endereco: text("endereco"),
  tipoServico: text("tipo_servico").notNull(),
  detalhesServico: text("detalhes_servico"),
  materiais: jsonb("materiais"), // Array de materiais com quantidade
  valorTotal: text("valor_total"), // Em formato de string para valores monetários
  status: text("status").notNull().default("solicitado"), // solicitado, em_analise, aprovado, rejeitado
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Orçamento schema para criação
export const insertOrcamentoSchema = createInsertSchema(orcamentos).pick({
  titulo: true,
  descricao: true,
  nomeCompleto: true,
  telefone: true,
  email: true,
  endereco: true,
  tipoServico: true,
  detalhesServico: true,
  materiais: true,
  valorTotal: true,
}).extend({
  titulo: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
  nomeCompleto: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  telefone: z.string().optional(),
  email: z.string().email("Email inválido"),
  endereco: z.string().optional(),
  tipoServico: z.string().min(1, "Tipo de serviço é obrigatório"),
});

export type InsertOrcamento = z.infer<typeof insertOrcamentoSchema>;
export type Orcamento = typeof orcamentos.$inferSelect;
