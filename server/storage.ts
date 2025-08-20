import { orcamentos, type Orcamento, type InsertOrcamento } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Orçamentos
  createOrcamento(orcamento: InsertOrcamento): Promise<Orcamento>;
  getAllOrcamentos(): Promise<Orcamento[]>;
  getOrcamento(id: number): Promise<Orcamento | undefined>;
  updateOrcamento(id: number, updates: Partial<Orcamento>): Promise<Orcamento>;
}

export class DatabaseStorage implements IStorage {
  // Implementações de orçamentos
  async createOrcamento(orcamentoData: InsertOrcamento): Promise<Orcamento> {
    const [orcamento] = await db
      .insert(orcamentos)
      .values({
        ...orcamentoData,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();
    return orcamento;
  }

  async getAllOrcamentos(): Promise<Orcamento[]> {
    return await db
      .select()
      .from(orcamentos)
      .orderBy(desc(orcamentos.createdAt));
  }

  async getOrcamento(id: number): Promise<Orcamento | undefined> {
    const [orcamento] = await db
      .select()
      .from(orcamentos)
      .where(eq(orcamentos.id, id));
    return orcamento || undefined;
  }

  async updateOrcamento(id: number, updates: Partial<Orcamento>): Promise<Orcamento> {
    const [orcamento] = await db
      .update(orcamentos)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(orcamentos.id, id))
      .returning();
    return orcamento;
  }
}

export const storage = new DatabaseStorage();