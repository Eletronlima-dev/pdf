import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Rota simples para verificar se o servidor está funcionando
  app.get('/api/health', (req, res) => {
    res.json({ 
      success: true, 
      message: 'Servidor funcionando corretamente',
      timestamp: new Date().toISOString()
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
